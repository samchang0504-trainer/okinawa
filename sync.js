// Firebase 同步：把行程存在 Firestore 的 trips/{同步碼}，多台裝置即時同步。
// 沒設定 FIREBASE_CONFIG 或沒有同步碼時，網頁照常只存在本機。
const SDK = 'https://www.gstatic.com/firebasejs/13.5.0/';
const CODE_KEY = 'okinawa-trip-code';
const App = window.App;
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// ---- 同步碼：從分享連結 #trip=xxx 讀入後存在本機，並從網址列移除 ----
const m = location.hash.match(/trip=([A-Za-z0-9]{20,})/);
if (m) {
  localStorage.setItem(CODE_KEY, m[1]);
  history.replaceState(null, '', location.pathname + location.search);
}
let code = localStorage.getItem(CODE_KEY);

const STATUS = {
  off: '💾 只存在本機',
  nocode: '💾 只存在本機（尚未加入共用行程）',
  connecting: '⏳ 連線中…',
  ok: '☁️ 已同步',
  saving: '☁️ 同步中…',
  offline: '📴 離線中，連線後自動同步',
  error: '⚠️ 同步失敗',
};
function setStatus(s, detail) {
  document.querySelectorAll('.sync-status').forEach(el => {
    el.textContent = STATUS[s] + (detail ? `：${detail}` : '');
    el.dataset.s = s;
  });
}

let fs, ref, ready = false, lastSynced = new Map();

// ---- 資料格式轉換：days 在雲端存成 {d0..d4}，讓不同天可以各自更新、減少互相覆蓋 ----
const clean = v => JSON.parse(JSON.stringify(v ?? null));
function toRemote(st) {
  const r = clean(st);
  r.days = Object.fromEntries((st.days || []).map((d, i) => ['d' + i, clean(d)]));
  return r;
}
function fromRemote(r) {
  const st = clean(r);
  delete st.updatedAt;
  st.days = Object.keys(r.days || {}).sort((a, b) => a.slice(1) - b.slice(1)).map(k => r.days[k]);
  return st;
}
// 攤平成「欄位路徑 → JSON」，用來比對哪些欄位變了
function flat(remote) {
  const out = new Map();
  for (const [k, v] of Object.entries(remote)) {
    if (k === 'updatedAt') continue;
    if ((k === 'days' || k === 'prefs' || k === 'expenses' || k === 'prep') && v && typeof v === 'object' && !Array.isArray(v)) {
      for (const [k2, v2] of Object.entries(v)) if (v2 != null) out.set(k + '\u0000' + k2, JSON.stringify(v2));
    } else out.set(k, JSON.stringify(v));
  }
  return out;
}

async function start() {
  renderPanel();
  if (!window.FIREBASE_CONFIG) return setStatus('off');
  if (!code) return setStatus('nocode');
  window.Sync = { push, backup: () => backup(true) };
  setStatus('connecting');
  try {
    const { initializeApp } = await import(SDK + 'firebase-app.js');
    fs = await import(SDK + 'firebase-firestore.js');
    const app = initializeApp(window.FIREBASE_CONFIG);
    let db;
    try { db = fs.initializeFirestore(app, { localCache: fs.persistentLocalCache() }); }
    catch { db = fs.getFirestore(app); }
    if (window.FIREBASE_EMULATOR) fs.connectFirestoreEmulator(db, ...window.FIREBASE_EMULATOR); // 本機測試用
    ref = fs.doc(db, 'trips', code);
    fs.onSnapshot(ref, { includeMetadataChanges: true }, onSnap, err => setStatus('error', errText(err)));
  } catch (err) {
    setStatus('error', errText(err));
  }
}
function errText(err) {
  if (err?.code === 'permission-denied') return '沒有權限（請確認 Firestore 規則已發布）';
  if (err?.code === 'unavailable') return '連不到伺服器';
  return err?.message || String(err);
}

async function onSnap(snap) {
  if (!snap.exists()) {
    if (snap.metadata.fromCache) return;   // 等伺服器確認真的不存在，避免誤蓋
    // 第一次建立：用這台裝置目前的資料當共用行程的起點
    const remote = toRemote(App.state);
    await fs.setDoc(ref, { ...remote, updatedAt: fs.serverTimestamp() });
    lastSynced = flat(remote); ready = true;
    backup(true);
    return setStatus('ok');
  }
  if (snap.metadata.hasPendingWrites) return setStatus('saving');
  const remote = snap.data();
  lastSynced = flat(remote);
  const first = !ready; ready = true;
  const data = App.merge(fromRemote(remote));
  if (JSON.stringify(data) !== JSON.stringify(App.state)) {
    App.applyRemote(data);
    if (!first) App.toast('☁️ 行程已更新');
  }
  // merge 補上的新景點或行程更新包，要寫回共用行程
  push();   // 沒有差異時 push 不會送出任何東西
  setStatus(snap.metadata.fromCache && !navigator.onLine ? 'offline' : 'ok');
}

// ---- 本機修改 → 只上傳有變動的欄位 ----
function push() {
  if (!ref || !ready) return;   // 還沒連上時的修改，連上後以雲端內容為準
  const local = flat(toRemote(App.state)), args = [];
  const fp = key => new fs.FieldPath(...key.split('\u0000'));
  for (const [k, v] of local) if (lastSynced.get(k) !== v) args.push(fp(k), JSON.parse(v));
  for (const k of lastSynced.keys()) if (!local.has(k)) args.push(fp(k), fs.deleteField());
  if (!args.length) return;
  lastSynced = local;
  setStatus(navigator.onLine ? 'saving' : 'offline');
  fs.updateDoc(ref, ...args, 'updatedAt', fs.serverTimestamp())
    .then(() => backup())
    .catch(err => setStatus('error', errText(err)));
}

// ---- 自動備份：最多每 30 分鐘一份；匯入、重置、還原前一定先備份 ----
async function backup(force) {
  if (!ref) return;
  const k = 'okinawa-last-backup-' + code, last = +localStorage.getItem(k) || 0;
  if (!force && Date.now() - last < 30 * 60e3) return;
  localStorage.setItem(k, Date.now());
  try {
    await fs.addDoc(fs.collection(ref, 'history'), { at: fs.serverTimestamp(), data: JSON.stringify(App.state) });
  } catch (err) { console.warn('備份失敗', err); }
}
async function listBackups() {
  const box = $('#backup-list');
  box.innerHTML = '<div class="muted">讀取中…</div>';
  try {
    const q = fs.query(fs.collection(ref, 'history'), fs.orderBy('at', 'desc'), fs.limit(20));
    const docs = (await fs.getDocs(q)).docs;
    box.innerHTML = docs.map(d => {
      const t = d.data().at?.toDate?.();
      return `<div class="check"><span class="grow">${t ? t.toLocaleString('zh-TW', { hour12: false }) : '剛剛'}</span>
        <button class="btn sm ghost" data-restore="${d.id}">還原這個版本</button></div>`;
    }).join('') || '<div class="muted">還沒有備份</div>';
    box.onclick = async e => {
      const b = e.target.closest('[data-restore]'); if (!b) return;
      if (!confirm('還原後，所有人的行程都會變成這個版本（目前的內容會先自動備份）。確定？')) return;
      const d = docs.find(x => x.id === b.dataset.restore);
      await backup(true);
      const data = App.merge(JSON.parse(d.data().data));
      App.applyRemote(data);
      const remote = toRemote(data);
      await fs.setDoc(ref, { ...remote, updatedAt: fs.serverTimestamp() });
      lastSynced = flat(remote);
      App.toast('已還原');
    };
  } catch (err) { box.innerHTML = `<div class="muted">讀取失敗：${esc(errText(err))}</div>`; }
}

// ---- 「資訊」頁的同步設定區塊 ----
function newCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789';
  return Array.from(crypto.getRandomValues(new Uint8Array(24)), n => chars[n % chars.length]).join('');
}
const shareLink = () => location.origin + location.pathname + '#trip=' + code;
function renderPanel() {
  const box = $('#sync-panel'); if (!box) return;
  if (!window.FIREBASE_CONFIG) {
    box.innerHTML = `<p class="muted">尚未設定 Firebase，修改只存在這台裝置。要和同行的人共用，可以用下面的「匯出／匯入」傳檔案。</p>`;
    return;
  }
  if (!code) {
    box.innerHTML = `
      <p class="muted">加入共用行程後，所有人的修改會即時同步。</p>
      <label>有人傳分享連結給你？貼上連結或同步碼：</label>
      <div class="row"><input id="join-input" style="flex:1" placeholder="https://…#trip=…"><button class="btn" id="join-btn">加入</button></div>
      <p class="muted" style="margin-top:14px">或是由你建立（會用這台裝置目前的行程當起點）：</p>
      <button class="btn ghost" id="create-btn">建立新的共用行程</button>`;
    $('#join-btn').onclick = () => {
      const v = $('#join-input').value.trim(), c = (v.match(/trip=([A-Za-z0-9]{20,})/) || v.match(/^([A-Za-z0-9]{20,})$/) || [])[1];
      if (!c) return alert('連結或同步碼不正確');
      if (!confirm('加入後，這台裝置的行程會換成共用行程的內容。確定？')) return;
      localStorage.setItem(CODE_KEY, c); location.reload();
    };
    $('#create-btn').onclick = () => {
      if (!confirm('用這台裝置目前的行程建立共用行程？')) return;
      localStorage.setItem(CODE_KEY, newCode()); location.reload();
    };
    return;
  }
  box.innerHTML = `
    <p>狀態：<b class="sync-status"></b></p>
    <p class="muted">把分享連結傳給同行的人，打開就會自動加入同步。有連結的人都能看和修改，請不要公開張貼。</p>
    <div class="row">
      <button class="btn" id="share-btn">📋 複製分享連結</button>
      <button class="btn ghost" id="backup-btn">🕘 查看備份</button>
      <button class="btn danger" id="leave-btn">離開共用</button>
    </div>
    <div id="backup-list" style="margin-top:10px"></div>`;
  $('#share-btn').onclick = async () => {
    try { await navigator.clipboard.writeText(shareLink()); App.toast('已複製分享連結'); }
    catch { prompt('複製這個連結：', shareLink()); }
  };
  $('#backup-btn').onclick = () => ref ? listBackups() : alert('尚未連線');
  $('#leave-btn').onclick = () => {
    if (!confirm('離開後，這台裝置只會存在本機，不再同步（共用行程本身不會被刪除）。確定？')) return;
    localStorage.removeItem(CODE_KEY); location.reload();
  };
}

addEventListener('online', () => ready && setStatus('ok'));
addEventListener('offline', () => ref && setStatus('offline'));
start();

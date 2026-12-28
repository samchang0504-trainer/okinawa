# 交接文件（Handover）

最後更新：2026-12-13（加入 Firebase 同步）

## 專案概要
沖繩私人旅遊網頁，2027/1/6（三）～1/10（日），五天四夜。

- **網址**：https://samchang0504-trainer.github.io/okinawa/
- **Repo**：`samchang0504-trainer/okinawa`（已改為 public，給 GitHub Pages 用）
- **Pages 來源分支**：`claude/affectionate-hopper-0ohn09`，根目錄 `/`
  - 推上這個分支約 1～2 分鐘後網站自動更新。`main` 只有初始 commit，沒有網站內容。
- **防搜尋**：`<meta name="robots" content="noindex">`＋`robots.txt`。

## 檔案
| 檔案 | 說明 |
|---|---|
| `index.html` | 整個網頁（CSS＋JS 都在裡面），沒有外部依賴 |
| `data.js` | 預設資料 `DEFAULT_DATA`：五天行程、36 個景點、偏好、住宿、待辦 |
| `robots.txt` | 擋搜尋引擎 |
| `sync.js` | Firebase 同步（ES module，SDK 從 gstatic CDN 載入，版本 13.5.0） |
| `firebase-config.js` | `window.FIREBASE_CONFIG`（Firebase 專案 `okinawa-74e21`，已啟用） |
| `firestore.rules` | Firestore 安全規則，要貼到 Firebase Console |
| `docker-compose.yml`、`deploy/nginx.conf` | 之前考慮放 homelab 時加的，目前沒有使用，可以刪 |

## 視覺風格
和風極簡、高反差：和紙米白 `--paper #f3efe6`、墨黑 `--ink #111`、朱紅 `--shu #c8102e`。標題用 Noto Serif TC（Google Fonts），內文用系統無襯線字。直角、細黑線分隔，標題區為黑底＋紅色圓形＋「琉球」印章。CSS 變數都在 `index.html` 的 `<style>` 最上面，舊的變數名稱（`--sea` 等）已對應到新色系。

## 網頁功能
- **頂部標題**：顯示去程、回程航班和住宿。住宿名稱會連到 Google Map（有填 `hotels[].map` 就用那個網址，否則用名稱搜尋），沒填顯示「待定」。資料來自「準備」頁的欄位。
- **頂部固定列**：分頁（行程／景點／準備／資訊），下面是日期按鈕 1/6～1/10，點了跳到該天。捲動時亮起目前看到的那天，旅途中打開會自動跳到今天。
- **行程**：每天可新增、編輯、刪除項目，項目依時間排序，每天的主題可改。
  - 吃飯項目有訂位狀態 `resv`：`yes` ✅ 已訂位／`no` ⏳ 未訂位／`none` 不用訂位。`no` 或還沒選時，整格加桃紅色外框（`.item.unbooked`）。
  - 項目類型（表情貼）：`shop` 🛍️ 購物、`food` 🍽️ 吃飯、`sight` 🌄 景點、`stay` 🛌 住宿、`move` 🚙 交通。
- **行前準備**（準備分頁最上面）：`state.prep = {id: {icon, name, hint, done, detail, link, o}}`（`link` 是網址欄，會變成連結），`o` 是排序。同步時每項各自更新（`sync.js` 的 `flat()` 也把 `prep` 攤平）。預設 9 項由更新包 `2026-12-28-prep-list` 加入，同時把舊的預設待辦（機票、住宿、租車…）從待辦清單移除，打過勾的會帶到對應項目。新增時開頭打表情貼會當作圖示，沒打就用 📌。
- **記帳**（取代原本的景點分頁，`<section id="money">`）：
  - `state.expenses` 是 `{id: {day, amount, desc, type, who, at}}` 的物件，同步時每筆花費各自更新（`sync.js` 的 `flat()` 把 `expenses` 跟 `days`、`prefs` 一樣攤平），多人同時記帳不會互相覆蓋。
  - 每筆還有 `ecat`（類型：food 🍽️／shop 🛍️／sight 🌄／stay 🛌／move 🚙／other 📦）和 `payer`（付款人，下拉選單：成員＋「各付各的」；舊資料裡不在選單的名字會補進選單；連續新增時保留上一次的付款人；改成員名字時付款人會跟著改）。
  - 每筆有 `cur`（`JPY`／`TWD`，舊資料沒有就當 JPY）。統計一律用 `toJPY(e)` 換算成日幣（台幣 ÷ `state.rate`），每筆在列表上以原幣別顯示。
  - `settled: true`＝已分好帳（表單勾選，或列表上的 ✅ 按鈕切換），這筆仍算進總花費和每人花費，但不列入結算。
  - `day: -1` 是「行前準備」（非當日花費，例如機票、保險、eSIM），顯示在每天區塊的最上面；出發前新增花費預設選它。一樣算進總額、每人、結算。
  - **結算** `settlement(list)`：付款人（`payer`）要和成員名字完全一樣才算進去；付款人含「各付／自付／自己付」的不列入轉帳；其他（沒填或不是成員）列在警告裡。每人差額 = 已付 − 應付，再用貪婪法配對出最少筆的「誰付給誰」。金額以日幣顯示，附台幣換算。
  - `type: 'all'` 是總額，除以成員人數（預設 4 人）平分；`type: 'personal'` 是個人，`who` 裡每個人各加 `amount`。
  - `state.members`：毛、東、媽媽、哥哥（更新包 `2026-12-28-members` 設定，可在記帳頁的「設定」改）、`state.rate`（日圓→台幣匯率，預設 0.21，只用來換算參考）。
  - 內部計算一律換算成日幣；畫面以台幣為主（`twd()`，用 `state.rate` 換算）、日幣為輔（`yen()`）。輸入時仍可選日幣或台幣。頁面會顯示總花費、每人合計、每天的小計與每人小計。日期列在記帳頁會跳到該天的花費。
  - 景點資料（`state.spots`、`prefs`）還留在資料裡，只是不再顯示。
- **航班時間**：去程有 `outDepart`（台灣起飛）、`arriveTime`（抵達那霸）；回程有 `departTime`（那霸起飛）、`backArrive`（抵達台灣）。標題顯示「起飛 → 抵達」。訂位代號分成 `flightNoteOut`（去程）、`flightNoteBack`（回程），舊的 `flightNote` 由更新包搬到去程。只有 `arriveTime`、`departTime` 會連動行程。
- **航班時間連動**：「準備」頁有 `arriveTime`（1/6 抵達）和 `departTime`（1/10 起飛）。改了之後會跳出確認，第一天或第五天的所有項目整天平移；標題裡的舊時間、備註裡「HH:MM 前」的時限也會一起改。按取消只更新時間，不動行程。標題的航班欄位會顯示這兩個時間。
- **準備**：航班、4 晚住宿（名稱、Google Map 連結、地址）、租車、待辦清單、備註。
- **資訊**：一月的天氣和季節活動、區域介紹、匯出／匯入／重置。

## 網址連結
- `linkify(text)` 會把網址變成按鈕：Google Map 網址顯示「📍 Google Map」（朱紅），其他網址顯示「🔗 開啟連結」。用在行程名稱／備註、每天主題、景點、待辦、標題的航班。
- 行程項目有 `addr`（地址或 Google Map 網址）和 `link`（官網、訂位頁）兩個欄位，由 `itemLinks(it)` 顯示成按鈕。地址是網址時顯示「📍 Google Map」，是文字時顯示「📍 地址文字」並連到 Google Map 搜尋。`note` 只當備註。
- 輸入框（航班、租車、備註等 `data-bind` 欄位）裡有網址時，下方會顯示連結按鈕（`.link-preview`）。
- 住宿：`hotelInfo(h)` 會從「Google Map 連結」、名稱、備註任一欄抓網址，沒有網址就用名稱搜尋。標題的同名飯店只顯示一次。
- 長字串一律 `overflow-wrap: anywhere`，`html, body { overflow-x: clip }`（不能用 hidden，會讓 sticky 失效）。

## 資料儲存（重要）
- 本機一律存在 localStorage（key：`okinawa-trip-2027`）。
- **Firebase 同步**（`sync.js`）：
  - 資料放在 Firestore 的 `trips/{同步碼}`。同步碼是 24 字元亂數，**不放在 repo**，透過分享連結 `…/okinawa/#trip=同步碼` 傳給別人。打開後同步碼會存進 localStorage（`okinawa-trip-code`），並從網址列移除。
  - 規則只允許 get／create／update 長度 ≥ 20 的文件 ID，不能 list、不能 delete。
  - 雲端格式：`days` 存成 `{d0..d4}`。上傳時只送有變動的欄位（每一天、每個 `prefs.<景點id>` 分開），兩個人同時改不同天不會互相蓋掉。
  - 備份放在 `trips/{code}/history`，最多每 30 分鐘一份；匯入、重置、還原前會強制先備份。可在「資訊 → 同步 → 查看備份」還原。
  - `FIREBASE_CONFIG` 是 `null` 或沒有同步碼時，只存在本機（`window.Sync` 不存在）。
  - `window.FIREBASE_EMULATOR = [host, port]` 是本機測試用的開關。
- `merge()` 會把新版 `data.js` 裡新增的景點補進舊資料，也會補上預設行程項目的類型。使用者自己設過的類型（`catSet: true`）不會被蓋掉。
- **改共用行程的方法：行程更新包**（`data.js` 最下面的 `PATCHES`）。每個更新包有 `id` 和 `apply(state)`，`merge()` 會套用還沒套用過的更新包，並把 id 記在 `state.patches`。`sync.js` 收到雲端資料、merge 完後會呼叫 `push()`，把差異寫回 Firestore，所以**不需要同步碼也能改共用行程**。
  - `apply` 要只動相關的項目（用 id 找、`Object.assign`），保留使用者改過的欄位（例如 `resv`）。
  - 已上線的更新包不要再修改，要改就新增一個新的 id。
  - 直接改 `DEFAULT_DATA.days` 對已經存在的行程沒有效果。

## 使用者偏好（已排進行程）
- **想去**：美國村、PARCO CITY、Ashibinaa Outlet（豐見城，已確認）、首里城。
- **不想去**：所有水族館，以及萬座毛等自然景觀。
- 自駕五天，全程住那霸同一間飯店。
- 同行有約 50 歲的長輩：有幾天景點排緊、有幾天逛街排鬆，或上午景點、下午逛商場。
- 溝通用繁體中文。

## 目前行程（套用更新包 ryukyumura-kouri、flight-times 之後）
| 日期 | 內容 |
|---|---|
| 1/6（三） | 12:25 降落 → 13:30 接駁取車 → 14:30 瀨長島 → 17:00 入住 → 18:30 國際通晚餐 |
| 1/7（四） | 首里城＋金城町石疊道（可選）→ PARCO CITY |
| 1/8（五） | 琉球村 → 名護午餐 → 古宇利大橋南端觀景台 → 美國村（夕陽、晚餐） |
| 1/9（六） | 中城城跡＋中村家住宅（可選）→ AEON 來客夢 |
| 1/10（日） | 09:15 Check-out → 10:00 Ashibinaa → 12:00 午餐 → 12:50 加油還車 → 14:20 前到機場 → 16:50 起飛 |

航班時間是使用者給的暫定時間（去程 12:25 降落、回程 16:50 起飛），航班編號還沒有，標題的航班欄位仍是「待定」。

## 待辦／未決事項
1. **航班、住宿還沒訂**。使用者會把資料傳過來，到時寫進 `data.js`（`flightOut`、`flightBack`、`hotels[].name/map/note`），並調整第一天和最後一天的行程時間。
2. ~~確認 Outlet~~：已確認是 Ashibinaa Outlet。
3. **Firebase 同步：已啟用並運作中（專案 okinawa-74e21）**。使用者已建立共用行程，狀態顯示「已同步」。同步碼只在使用者手上，不在 repo；要幫忙改行程內容需請使用者提供分享連結。
   - 使用者要做：建立 Firebase 專案 → 建立 Firestore（正式版模式）→ 把 `firestore.rules` 貼到「規則」並發布 → 新增網頁應用程式 → 把 `firebaseConfig` 傳過來。
   - 拿到之後：填進 `firebase-config.js` 並推上去。再請使用者到網頁「資訊 → 同步 → 建立新的共用行程」，然後把「複製分享連結」傳給同行的人。
   - 已用 Firestore 模擬器搭配兩個瀏覽器測試：建立、加入、即時同步、同時改不同天、取消偏好、備份還原、規則擋短同步碼，全部通過。
   - 使用者已決定不用 homelab。
4. 可以刪掉沒用到的 `docker-compose.yml`、`deploy/`（使用者還沒決定）。

## 環境限制（Claude Code 雲端環境）
- 透過 proxy **不能**修改 repo 設定（visibility、Pages），要請使用者自己到 GitHub Settings 操作。
- 連不到 `*.github.io`，沒辦法直接打開網站確認，只能用 Actions 的 `pages build and deployment` 執行紀錄確認部署成功：
  `gh api "repos/samchang0504-trainer/okinawa/actions/runs?per_page=3"`
- 本機測試：`sync.js` 是 ES module，要用 http 伺服器測試（`python3 -m http.server`），用 `file://` 開會載入失敗。測同步用 `npx firebase emulators:start --only firestore`（需要 Java），再用 Playwright 把 gstatic 的 SDK 請求導到 npm 套件 `firebase@13.5.0` 裡的 `firebase-app.js`／`firebase-firestore.js`。注意 `<dialog>` 的 close 事件是非同步的，按儲存後要等一下才能讀 localStorage。

// 預設資料：行程（尚未排定）、熱門景點、住宿、待辦
// 網頁上的修改會存在瀏覽器裡；這個檔案是「預設內容」。
const DEFAULT_DATA = {
  days: [
    { label: '1/6（三）', theme: '抵達・瀨長島・國際通（輕鬆）', items: [
      { id: 'd1a', cat: 'move', time: '12:00', title: '抵達那霸機場・取租車', note: '時間依實際航班調整。租車公司接駁車到營業所取車，記得帶台灣駕照＋日文譯本＋護照。' },
      { id: 'd1b', cat: 'shop', time: '14:00', title: '瀨長島 Umikaji Terrace', note: '機場開車約 15 分。白色地中海風商店街，吃午餐／點心、逛小店，看飛機起降。' },
      { id: 'd1c', cat: 'stay', time: '16:30', title: '那霸飯店 Check-in', note: '瀨長島 → 那霸市區約 20 分。休息一下。' },
      { id: 'd1d', cat: 'food', time: '18:00', title: '國際通・晚餐', note: '從飯店步行或開車（國際通周邊停車場收費）。第一晚吃燒肉／沖繩料理，順逛伴手禮。' },
    ] },
    { label: '1/7（四）', theme: '首里城（景點）＋新都心購物', items: [
      { id: 'd2a', cat: 'sight', time: '09:00', title: '首里城', note: '那霸市區開車約 20 分，停首里城公園停車場。2026/11 重建完成的新正殿，早上人較少。約 2 小時，有坡道，長輩慢慢走。' },
      { id: 'd2b', cat: 'sight', time: '11:30', title: '首里金城町石疊道（可選）', note: '首里城旁的古老石板坡道，拍照 20～30 分。坡陡，長輩不想走可略過。' },
      { id: 'd2c', cat: 'food', time: '12:30', title: '午餐：首里周邊沖繩麵', note: '' },
      { id: 'd2d', cat: 'shop', time: '14:00', title: '那霸新都心 San-A Main Place／T Galleria 免稅店', note: '首里 → 新都心約 15 分，室內商場好停車，可退稅。逛累可回飯店休息。' },
      { id: 'd2e', cat: 'food', time: '18:00', title: '晚餐：新都心或回國際通', note: '' },
    ] },
    { label: '1/8（五）', theme: '中部・PARCO CITY＋美國村（逛街日）', items: [
      { id: 'd3a', cat: 'move', time: '10:00', title: '那霸出發', note: '睡飽再出門。' },
      { id: 'd3b', cat: 'shop', time: '10:30', title: 'SAN-A 浦添西海岸 PARCO CITY', note: '那霸開車約 20 分，大型海景購物中心，品牌多，美食街選擇多，午餐在這裡吃。' },
      { id: 'd3c', cat: 'shop', time: '15:00', title: '北谷美國村', note: 'PARCO → 美國村約 20～25 分。美式街區、摩天輪、海邊步道，傍晚看夕陽（1 月日落約 17:50）。' },
      { id: 'd3d', cat: 'food', time: '18:00', title: '晚餐：美國村', note: '吃牛排／漢堡等美式料理，之後開回那霸約 40 分。' },
    ] },
    { label: '1/9（六）', theme: '中城城跡（景點）＋AEON 來客夢', items: [
      { id: 'd4a', cat: 'sight', time: '09:00', title: '中城城跡', note: '那霸開車約 40 分。世界遺產古城，石牆保存最完整，參觀約 1～1.5 小時，比首里城人少。' },
      { id: 'd4b', cat: 'sight', time: '11:30', title: '中村家住宅（可選）', note: '中城城跡旁，約 300 年歷史的傳統琉球民宅，30 分即可。' },
      { id: 'd4c', cat: 'shop', time: '12:30', title: 'AEON MALL 沖繩來客夢', note: '中城 → 來客夢約 20 分。沖繩最大商場，午餐在美食街，下午慢慢逛，可退稅。' },
      { id: 'd4d', cat: 'food', time: '17:30', title: '回那霸・晚餐', note: '週六傍晚往那霸可能塞車，約 40～60 分。可在國際通／牧志市場吃最後一晚。' },
    ] },
    { label: '1/10（日）', theme: 'Outlet 採買・返程', items: [
      { id: 'd5a', cat: 'stay', time: '09:00', title: '飯店 Check-out', note: '' },
      { id: 'd5b', cat: 'shop', time: '10:00', title: 'Ashibinaa Outlet（豐見城）', note: '那霸開車約 20 分，10:00 開門。最後採買，退稅櫃台在服務中心。' },
      { id: 'd5c', cat: 'move', time: '12:30', title: '加油・還車', note: 'Outlet → 租車營業所約 15 分，還車後搭接駁車到機場。' },
      { id: 'd5d', cat: 'move', time: '13:30', title: '那霸機場', note: '建議起飛前 2～2.5 小時到機場。實際時間依回程航班調整：若是早班機，Outlet 改到 1/9 晚上或取消。' },
    ] },
  ],
  hotels: [
    { night: '1/6 晚', name: '', note: '' },
    { night: '1/7 晚', name: '', note: '' },
    { night: '1/8 晚', name: '', note: '' },
    { night: '1/9 晚', name: '', note: '' },
  ],
  todos: [
    { text: '訂機票（1/6 去、1/10 回）', done: false },
    { text: '訂住宿（4 晚）', done: false },
    { text: '決定是否租車，預約租車', done: false },
    { text: '辦駕照日文譯本（若租車）', done: false },
    { text: '確認護照效期', done: false },
    { text: '買旅平險／網卡或 eSIM', done: false },
    { text: 'Visit Japan Web 填寫入境資料', done: false },
    { text: '預購美麗海水族館等門票', done: false },
  ],
  prefs: { shuri: 'want', american: 'want', parco: 'want', ashibinaa: 'want', churaumi: 'skip', expopark: 'skip', manzamo: 'skip', zanpa: 'skip', maeda: 'skip', kouri: 'skip', hedo: 'skip', busena: 'skip' },
  flightOut: '', flightBack: '', flightNote: '', car: '', memo: '',
  spots: [
    // ---- 北部 ----
    { id: 'churaumi', area: 'n', name: '美麗海水族館', desc: '沖繩最具代表性的景點，巨大「黑潮之海」水槽裡有鯨鯊與鬼蝠魟。', tip: '位於海洋博公園內，建議預留半天；下午 4 點後入館有優惠票。' },
    { id: 'expopark', area: 'n', name: '海洋博公園（翡翠海灘、熱帶夢幻中心）', desc: '水族館所在的大型公園，海豚劇場免費觀賞，還有翡翠海灘與植物園。', tip: '可與水族館同天安排。' },
    { id: 'kouri-view', area: 'n', name: '古宇利大橋南端觀景台', desc: '屋我地島側的橋頭觀景台，可以拍到整座古宇利大橋和海景，有停車場、廁所和小賣店，下車走幾步就到。', tip: '在今歸仁村屋我地島，那霸開車約 1.5 小時；停留 20～30 分。冬天風大，帶外套。' },
    { id: 'kouri', area: 'n', name: '古宇利島・古宇利大橋', desc: '開車跨越約 2 公里的海上大橋，島上有心形岩（Tinu 海灘）與蝦蝦餅、海景咖啡廳。', tip: '冬天東北風大，心形岩退潮時去比較好走。' },
    { id: 'bise', area: 'n', name: '備瀨福木林道', desc: '兩旁是百年福木的寧靜聚落小路，可租腳踏車或搭水牛車，走到底就是海。', tip: '離水族館很近，順遊 1 小時。' },
    { id: 'junglia', area: 'n', name: 'JUNGLIA 叢林亞樂園', desc: '2025 年 7 月開幕的大型主題樂園，位於名護山原森林，有恐龍探險、熱氣球、SPA 等。', tip: '需一整天，門票偏貴，建議先上官網購票。' },
    { id: 'nakijin', area: 'n', name: '今歸仁城跡', desc: '世界遺產，蜿蜒的石牆城跡；1 月中下旬起有寒緋櫻。', tip: '櫻花在 1/6～1/10 可能還沒盛開。' },
    { id: 'yaedake', area: 'n', name: '八重岳櫻之森公園', desc: '日本最早開的櫻花名所之一，山路兩旁種滿寒緋櫻。', tip: '櫻花祭通常 1 月中旬起，這趟屬於「碰運氣」。' },
    { id: 'pineapple', area: 'n', name: '名護鳳梨園', desc: '搭鳳梨造型車遊園，可試吃鳳梨與買伴手禮，適合親子。', tip: '約 1 小時。' },
    { id: 'orion', area: 'n', name: 'Orion 啤酒工廠（Orion Happy Park）', desc: '參觀沖繩在地啤酒廠，導覽後可試飲。', tip: '需預約；開車的人只能喝無酒精飲料。' },
    { id: 'busena', area: 'n', name: '部瀨名海中公園・海中展望塔', desc: '走下海中展望塔看魚群，或搭玻璃船；冬天不下水也能看海底。', tip: '在名護，可順路安排。' },
    { id: 'hedo', area: 'n', name: '邊戶岬・大石林山・山原森林', desc: '沖繩本島最北端的斷崖海景與奇岩步道，自然景觀壯闊。', tip: '從那霸單程約 2.5 小時，適合住北部時安排。' },

    { id: 'parco', area: 'c', name: 'SAN-A 浦添西海岸 PARCO CITY', desc: '浦添的大型海景購物中心，品牌、美食街、超市都有，離那霸約 20 分。', tip: '可退稅；免費停車。' },
    { id: 'mainplace', area: 's', name: '那霸新都心 San-A Main Place・T Galleria', desc: '那霸市區的購物商場與 DFS 免稅店，好停車。', tip: '適合下午輕鬆逛。' },
    { id: 'nakamura', area: 'c', name: '中村家住宅', desc: '約 300 年歷史的傳統琉球民宅，國家重要文化財。', tip: '在中城城跡旁，30 分鐘。' },
    { id: 'tsuboya', area: 's', name: '壺屋陶器街', desc: '國際通旁的石板小路，沖繩傳統陶器「壺屋燒」店家林立。', tip: '可與國際通一起逛。' },

    // ---- 中部 ----
    { id: 'manzamo', area: 'c', name: '萬座毛', desc: '象鼻造型的珊瑚礁斷崖，坐擁東海景色，是恩納村的招牌景點。', tip: '看夕陽很漂亮；停車收費。' },
    { id: 'american', area: 'c', name: '北谷美國村', desc: '充滿美式風情的購物娛樂區，有摩天輪、餐廳、海景散步道，晚上看夕陽。', tip: '適合傍晚到晚上逛。' },
    { id: 'zanpa', area: 'c', name: '殘波岬', desc: '高達 30 公尺的斷崖與白色燈塔，可登上燈塔眺望。', tip: '可與萬座毛、真榮田岬同天。' },
    { id: 'maeda', area: 'c', name: '真榮田岬・青之洞窟', desc: '著名的「青之洞窟」浮潛／潛水地點。', tip: '冬天需穿防寒衣，浪大會取消，可只在岸上看海景。' },
    { id: 'kaichu', area: 'c', name: '海中道路・濱比嘉島・伊計島', desc: '長約 5 公里的海上道路，串連多個小島，兜風景色開闊，有神話聖地。', tip: '半天兜風路線。' },
    { id: 'rycom', area: 'c', name: '永旺夢樂城沖繩來客夢（AEON Rycom）', desc: '沖繩最大的購物中心，有大型水族箱與美食街，下雨天備案。', tip: '可退稅。' },
    { id: 'nakagusuku', area: 'c', name: '中城城跡', desc: '世界遺產，保存最完整的古城石牆，可俯瞰太平洋與東海。', tip: '人比較少，喜歡歷史的推薦。' },
    { id: 'zakimi', area: 'c', name: '座喜味城跡', desc: '世界遺產，優美的弧形石牆與拱門。', tip: '在讀谷村，順路殘波岬。' },
    { id: 'ryukyumura', area: 'c', name: '琉球村', desc: '重現傳統琉球村落，可看太鼓表演、穿琉裝、做手作體驗。', tip: '在恩納村，那霸開車約 1 小時。逛完約 1.5～2 小時，以平路為主，長輩友善。' },

    // ---- 南部 ----
    { id: 'shuri', area: 's', name: '首里城', desc: '琉球王國的王城，世界遺產。2019 年焚毀的正殿已於 2026/11/23 重建完成重新開放。', tip: '新正殿剛開放，可能人多，建議早上去。' },
    { id: 'kokusai', area: 's', name: '國際通', desc: '那霸最熱鬧的街道，約 1.6 公里，伴手禮、餐廳、居酒屋林立。', tip: '週日中午～傍晚部分路段為行人徒步區。' },
    { id: 'makishi', area: 's', name: '第一牧志公設市場', desc: '在一樓買海鮮，拿到二樓請店家代煮，體驗沖繩在地食材。', tip: '在國際通旁。' },
    { id: 'naminoue', area: 's', name: '波上宮', desc: '建在海邊斷崖上的神社，旁邊就是那霸市區唯一的海灘。', tip: '新年期間會有初詣人潮。' },
    { id: 'senaga', area: 's', name: '瀨長島 Umikaji Terrace', desc: '離機場 15 分鐘的白色地中海風商店街，可看飛機起降與夕陽。', tip: '抵達日或回程日最順。' },
    { id: 'ashibinaa', area: 's', name: 'Ashibinaa Outlet', desc: '離機場約 20 分鐘的 Outlet，品牌選擇多。', tip: '適合回程日最後採買。' },
    { id: 'okinawaworld', area: 's', name: '沖繩世界・玉泉洞', desc: '全長約 5 公里（開放約 890 公尺）的鐘乳石洞，還有傳統太鼓 Eisa 表演。', tip: '室內為主，下雨也 OK。' },
    { id: 'sefa', area: 's', name: '齋場御嶽', desc: '琉球最高等級的聖地，世界遺產，巨岩間的三角縫隙非常震撼。', tip: '需在附近的南城市地域物產館購票。' },
    { id: 'nirai', area: 's', name: '新原海灘・Nirai Kanai 橋', desc: '南部東海岸的絕景大彎道公路與玻璃船。', tip: '可與齋場御嶽同一路線。' },
    { id: 'peace', area: 's', name: '和平祈念公園・姬百合之塔', desc: '沖繩戰役的紀念地，了解沖繩歷史。', tip: '氣氛較莊嚴。' },

    // ---- 離島 ----
    { id: 'whale', area: 'i', name: '賞鯨船（那霸港出發）', desc: '1～3 月是座頭鯨季，看到鯨魚的機率很高，多數業者看不到可免費再搭。', tip: '容易暈船的人先吃暈船藥；約 3～4 小時，須預約。' },
    { id: 'kerama', area: 'i', name: '慶良間群島（渡嘉敷島／座間味島）', desc: '世界級的「慶良間藍」海水，可搭船一日遊；冬天可結合賞鯨。', tip: '高速船約 35～50 分鐘，冬天風浪大可能停航。' },
  ],
};

// 行程更新包：每個只會套用一次（記錄在 state.patches），會同步到共用行程。
// 只動相關的項目，其他人改過的內容（訂位狀態、備註等）都保留。
const PATCHES = [
  {
    id: '2026-12-13-ryukyumura-kouri',
    apply(st) {
      const [d2, d3] = [st.days[1], st.days[2]];
      const find = (d, id) => d.items.find(i => i.id === id);
      const upsert = (d, it) => { const cur = find(d, it.id); cur ? Object.assign(cur, it) : d.items.push(it); };
      // 1/7 下午：新都心 → PARCO CITY
      const parcoNote = '首里 → PARCO 約 25 分。沖繩最大的海景購物中心之一，品牌多、美食街選擇多，可退稅、免費停車。逛累可回飯店休息。';
      const d2d = find(d2, 'd2d');
      if (d2d) Object.assign(d2d, { title: 'SAN-A 浦添西海岸 PARCO CITY', note: parcoNote, cat: 'shop' });
      else d2.items.push({ id: 'd2p', cat: 'shop', catSet: true, time: '14:00', title: 'SAN-A 浦添西海岸 PARCO CITY', note: parcoNote });
      if (/新都心/.test(d2.theme || '')) d2.theme = '首里城（景點）＋PARCO CITY 購物';
      const d2e = find(d2, 'd2e');
      if (d2e && /新都心/.test(d2e.title)) d2e.title = '晚餐：PARCO 周邊或回國際通';
      // 1/8：琉球村 → 古宇利大橋南端觀景台 → 美國村
      d3.items = d3.items.filter(i => i.id !== 'd3b');
      d3.theme = '琉球村＋古宇利大橋＋美國村';
      upsert(d3, { id: 'd3a', cat: 'move', time: '09:00', title: '那霸出發', note: '往恩納村約 1 小時（走沖繩自動車道較快）。' });
      upsert(d3, { id: 'd3r', cat: 'sight', time: '10:00', title: '琉球村', note: '重現傳統琉球村落，看太鼓表演、穿琉裝、手作體驗。約 1.5～2 小時，以平路為主。' });
      upsert(d3, { id: 'd3l', cat: 'food', time: '12:00', title: '午餐：名護周邊', note: '琉球村 → 名護約 40 分。' });
      upsert(d3, { id: 'd3k', cat: 'sight', time: '13:30', title: '古宇利大橋南端觀景台', note: '名護 → 屋我地島約 30 分。拍整座大橋和海景，停留 20～30 分，有停車場和廁所。冬天風大，帶外套。' });
      const d3c = find(d3, 'd3c');
      if (d3c) Object.assign(d3c, { time: '15:30', note: '古宇利 → 美國村約 1 小時 10 分。美式街區、摩天輪、海邊步道，傍晚看夕陽（1 月日落約 17:50）。' });
      st.prefs['ryukyumura'] = 'want';
      st.prefs['kouri-view'] = 'want';
    },
  },
  {
    id: '2026-12-13-flight-times',
    apply(st) {
      const [d1, d5] = [st.days[0], st.days[4]];
      const find = (d, id) => d.items.find(i => i.id === id);
      const upsert = (d, it) => { const cur = find(d, it.id); cur ? Object.assign(cur, it) : d.items.push(it); };
      // 1/6：12:25 降落，入境＋領行李＋租車接駁約 1.5 小時
      upsert(d1, { id: 'd1a', cat: 'move', time: '12:25', title: '抵達那霸機場（12:25 降落）', note: '入境審查、領行李約 40～60 分。先在機場吃點東西或買飲料墊胃，午餐會比較晚。' });
      upsert(d1, { id: 'd1r', cat: 'move', time: '13:30', title: '搭接駁車・取租車', note: '到國內線航廈 1 樓租車櫃台集合，搭接駁車到營業所約 10～15 分。一月旺季辦手續可能要 30～45 分。帶台灣駕照＋日文譯本＋護照＋訂車確認。' });
      upsert(d1, { id: 'd1b', cat: 'shop', time: '14:30', title: '瀨長島 Umikaji Terrace', note: '租車營業所大多在豐見城一帶，開過去約 10～15 分。在這裡吃午餐、逛小店、看飛機起降。' });
      upsert(d1, { id: 'd1c', cat: 'stay', time: '17:00', title: '那霸飯店 Check-in', note: '瀨長島 → 那霸市區約 20 分。先休息一下。' });
      const d1d = find(d1, 'd1d');
      if (d1d && d1d.time === '18:00') d1d.time = '18:30';
      // 1/10：16:50 起飛，14:20 前到機場（起飛前 2.5 小時）
      upsert(d5, { id: 'd5a', cat: 'stay', time: '09:15', title: '飯店 Check-out', note: '行李直接放車上。' });
      upsert(d5, { id: 'd5b', cat: 'shop', time: '10:00', title: 'Ashibinaa Outlet（豐見城）', note: '那霸開車約 20 分，10:00 開門。最後採買，退稅在服務中心辦，記得帶護照。' });
      upsert(d5, { id: 'd5l', cat: 'food', time: '12:00', title: '午餐：Outlet 內', note: '12:45 前吃完出發。' });
      upsert(d5, { id: 'd5c', cat: 'move', time: '12:50', title: '加油・還車', note: '還車要加滿油，記得留加油收據。Outlet → 加油 → 營業所約 20～30 分，13:20 前到營業所。' });
      upsert(d5, { id: 'd5d', cat: 'move', time: '13:50', title: '搭接駁車到機場', note: '接駁車約 10～15 分，14:20 前到機場（起飛前 2.5 小時），辦報到、托運行李。' });
      upsert(d5, { id: 'd5f', cat: 'move', time: '16:50', title: '起飛回台灣', note: '' });
    },
  },
  {
    id: '2026-12-13-flight-anchor',
    apply(st) {
      st.arriveTime ||= '12:25';
      st.departTime ||= '16:50';
    },
  },
  {
    id: '2026-12-28-members',
    apply(st) {
      const names = ['毛', '東', '媽媽', '哥哥'];
      (st.members || []).forEach((old, i) => Object.values(st.expenses || {}).forEach(x => { if (x.payer === old) x.payer = names[i]; }));
      st.members = names;
    },
  },
  {
    id: '2026-12-28-flight-note-split',
    apply(st) {
      // 原本只有一格訂位代號，先放到去程
      if (st.flightNote && !st.flightNoteOut) st.flightNoteOut = st.flightNote;
    },
  },
  {
    id: '2026-12-28-prep-list',
    apply(st) {
      st.prep ||= {};
      const items = [
        ['ticket', '✈️', '機票', '航空公司、訂位代號、票價'],
        ['hotel', '🏨', '住宿', '飯店、訂單編號、付款方式'],
        ['car', '🚗', '租車', '租車公司、預約編號、取還車地點'],
        ['license', '🪪', '駕照日文譯本', '監理站辦理，開車的人都要帶'],
        ['passport', '🛂', '護照效期', '確認每個人的護照效期'],
        ['insurance', '🛡️', '旅平險／不便險', '保險公司、保單號碼、費用'],
        ['esim', '📶', 'eSIM／網卡', '方案、天數、費用、安裝方式'],
        ['vjw', '📝', 'Visit Japan Web', '入境、海關資料，出發前填好截 QR Code'],
        ['cash', '💴', '換日幣', '金額、在哪裡換'],
      ];
      items.forEach(([k, icon, name, hint], i) => { if (!st.prep[k]) st.prep[k] = { icon, name, hint, done: false, detail: '', o: i }; });
      // 這些預設待辦已經移到「行前準備」：打過勾的帶過去，再從待辦清單拿掉（自己新增的不會動）
      const moved = { '訂機票（1/6 去、1/10 回）': ['ticket'], '訂住宿（4 晚）': ['hotel'], '決定是否租車，預約租車': ['car'], '辦駕照日文譯本（若租車）': ['license'], '確認護照效期': ['passport'], '買旅平險／網卡或 eSIM': ['insurance', 'esim'], 'Visit Japan Web 填寫入境資料': ['vjw'], '預購美麗海水族館等門票': [] };
      st.todos = (st.todos || []).filter(t => {
        if (!(t.text in moved)) return true;
        if (t.done) moved[t.text].forEach(k => { st.prep[k].done = true; });
        return false;
      });
    },
  },
];

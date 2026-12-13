// 預設資料：行程（尚未排定）、熱門景點、住宿、待辦
// 網頁上的修改會存在瀏覽器裡；這個檔案是「預設內容」。
const DEFAULT_DATA = {
  days: [
    { label: '1/6（三）', theme: '抵達沖繩', items: [] },
    { label: '1/7（四）', theme: '', items: [] },
    { label: '1/8（五）', theme: '', items: [] },
    { label: '1/9（六）', theme: '', items: [] },
    { label: '1/10（日）', theme: '返程', items: [] },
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
  prefs: {},
  flightOut: '', flightBack: '', flightNote: '', car: '', memo: '',
  spots: [
    // ---- 北部 ----
    { id: 'churaumi', area: 'n', name: '美麗海水族館', desc: '沖繩最具代表性的景點，巨大「黑潮之海」水槽裡有鯨鯊與鬼蝠魟。', tip: '位於海洋博公園內，建議預留半天；下午 4 點後入館有優惠票。' },
    { id: 'expopark', area: 'n', name: '海洋博公園（翡翠海灘、熱帶夢幻中心）', desc: '水族館所在的大型公園，海豚劇場免費觀賞，還有翡翠海灘與植物園。', tip: '可與水族館同天安排。' },
    { id: 'kouri', area: 'n', name: '古宇利島・古宇利大橋', desc: '開車跨越約 2 公里的海上大橋，島上有心形岩（Tinu 海灘）與蝦蝦餅、海景咖啡廳。', tip: '冬天東北風大，心形岩退潮時去比較好走。' },
    { id: 'bise', area: 'n', name: '備瀨福木林道', desc: '兩旁是百年福木的寧靜聚落小路，可租腳踏車或搭水牛車，走到底就是海。', tip: '離水族館很近，順遊 1 小時。' },
    { id: 'junglia', area: 'n', name: 'JUNGLIA 叢林亞樂園', desc: '2025 年 7 月開幕的大型主題樂園，位於名護山原森林，有恐龍探險、熱氣球、SPA 等。', tip: '需一整天，門票偏貴，建議先上官網購票。' },
    { id: 'nakijin', area: 'n', name: '今歸仁城跡', desc: '世界遺產，蜿蜒的石牆城跡；1 月中下旬起有寒緋櫻。', tip: '櫻花在 1/6～1/10 可能還沒盛開。' },
    { id: 'yaedake', area: 'n', name: '八重岳櫻之森公園', desc: '日本最早開的櫻花名所之一，山路兩旁種滿寒緋櫻。', tip: '櫻花祭通常 1 月中旬起，這趟屬於「碰運氣」。' },
    { id: 'pineapple', area: 'n', name: '名護鳳梨園', desc: '搭鳳梨造型車遊園，可試吃鳳梨與買伴手禮，適合親子。', tip: '約 1 小時。' },
    { id: 'orion', area: 'n', name: 'Orion 啤酒工廠（Orion Happy Park）', desc: '參觀沖繩在地啤酒廠，導覽後可試飲。', tip: '需預約；開車的人只能喝無酒精飲料。' },
    { id: 'busena', area: 'n', name: '部瀨名海中公園・海中展望塔', desc: '走下海中展望塔看魚群，或搭玻璃船；冬天不下水也能看海底。', tip: '在名護，可順路安排。' },
    { id: 'hedo', area: 'n', name: '邊戶岬・大石林山・山原森林', desc: '沖繩本島最北端的斷崖海景與奇岩步道，自然景觀壯闊。', tip: '從那霸單程約 2.5 小時，適合住北部時安排。' },

    // ---- 中部 ----
    { id: 'manzamo', area: 'c', name: '萬座毛', desc: '象鼻造型的珊瑚礁斷崖，坐擁東海景色，是恩納村的招牌景點。', tip: '看夕陽很漂亮；停車收費。' },
    { id: 'american', area: 'c', name: '北谷美國村', desc: '充滿美式風情的購物娛樂區，有摩天輪、餐廳、海景散步道，晚上看夕陽。', tip: '適合傍晚到晚上逛。' },
    { id: 'zanpa', area: 'c', name: '殘波岬', desc: '高達 30 公尺的斷崖與白色燈塔，可登上燈塔眺望。', tip: '可與萬座毛、真榮田岬同天。' },
    { id: 'maeda', area: 'c', name: '真榮田岬・青之洞窟', desc: '著名的「青之洞窟」浮潛／潛水地點。', tip: '冬天需穿防寒衣，浪大會取消，可只在岸上看海景。' },
    { id: 'kaichu', area: 'c', name: '海中道路・濱比嘉島・伊計島', desc: '長約 5 公里的海上道路，串連多個小島，兜風景色開闊，有神話聖地。', tip: '半天兜風路線。' },
    { id: 'rycom', area: 'c', name: '永旺夢樂城沖繩來客夢（AEON Rycom）', desc: '沖繩最大的購物中心，有大型水族箱與美食街，下雨天備案。', tip: '可退稅。' },
    { id: 'nakagusuku', area: 'c', name: '中城城跡', desc: '世界遺產，保存最完整的古城石牆，可俯瞰太平洋與東海。', tip: '人比較少，喜歡歷史的推薦。' },
    { id: 'zakimi', area: 'c', name: '座喜味城跡', desc: '世界遺產，優美的弧形石牆與拱門。', tip: '在讀谷村，順路殘波岬。' },
    { id: 'ryukyumura', area: 'c', name: '琉球村', desc: '重現傳統琉球村落，可看太鼓表演、穿琉裝、做手作體驗。', tip: '在恩納村。' },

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

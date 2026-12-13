# 交接文件（Handover）

最後更新：2026-12-13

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
| `docker-compose.yml`、`deploy/nginx.conf` | 之前考慮放 homelab 時加的，目前沒有使用，可以刪 |

## 網頁功能
- **頂部標題**：顯示去程、回程航班和住宿。住宿名稱會連到 Google Map（有填 `hotels[].map` 就用那個網址，否則用名稱搜尋），沒填顯示「待定」。資料來自「準備」頁的欄位。
- **頂部固定列**：分頁（行程／景點／準備／資訊），下面是日期按鈕 1/6～1/10，點了跳到該天。捲動時亮起目前看到的那天，旅途中打開會自動跳到今天。
- **行程**：每天可新增、編輯、刪除項目，項目依時間排序，每天的主題可改。
  - 項目類型（表情貼）：`shop` 🛍️ 購物、`food` 🍽️ 吃飯、`sight` 🌄 景點、`stay` 🛌 住宿、`move` 🚙 交通。
- **景點**：依區域篩選，可標 ❤️ 想去／✕ 不想去，可加到行程，可新增自訂景點。
- **準備**：航班、4 晚住宿（名稱、Google Map 連結、地址）、租車、待辦清單、備註。
- **資訊**：一月的天氣和季節活動、區域介紹、匯出／匯入／重置。

## 資料儲存（重要）
- 網頁上的編輯只存在**各自裝置的 localStorage**（key：`okinawa-trip-2027`），**不會同步**。
- `merge()` 會把新版 `data.js` 裡新增的景點補進舊資料，也會補上預設行程項目的類型。使用者自己設過的類型（`catSet: true`）不會被蓋掉。
- **注意**：已經存過資料的裝置，不會自動拿到 `data.js` 裡更新的行程內容（只會補新景點和類型）。如果改了預設行程，要請使用者按「重置為預設」，或改用新的 key。
- 要讓所有人都看到的資料（航班、飯店、行程變更），目前的作法是寫進 `data.js`。

## 使用者偏好（已排進行程）
- **想去**：美國村、PARCO CITY、Outlet（使用者說「系町的 outlet」，推測是豐見城的 Ashibinaa，**尚未確認**）、首里城。
- **不想去**：所有水族館，以及萬座毛等自然景觀。
- 自駕五天，全程住那霸同一間飯店。
- 同行有約 50 歲的長輩：有幾天景點排緊、有幾天逛街排鬆，或上午景點、下午逛商場。
- 溝通用繁體中文。

## 目前行程
| 日期 | 內容 |
|---|---|
| 1/6（三） | 抵達、取車 → 瀨長島 → 入住 → 國際通晚餐 |
| 1/7（四） | 首里城＋金城町石疊道（可選）→ 新都心 San-A Main Place／T Galleria |
| 1/8（五） | PARCO CITY → 美國村（夕陽、晚餐） |
| 1/9（六） | 中城城跡＋中村家住宅（可選）→ AEON 來客夢 |
| 1/10（日） | Check-out → Ashibinaa Outlet → 還車 → 機場 |

第一天和最後一天的時間是假設的（中午抵達、下午起飛），訂好航班後要調整。

## 待辦／未決事項
1. **航班、住宿還沒訂**。使用者會把資料傳過來，到時寫進 `data.js`（`flightOut`、`flightBack`、`hotels[].name/map/note`），並調整第一天和最後一天的行程時間。
2. **確認 Outlet**：「系町的 outlet」是不是 Ashibinaa。
3. **同步功能（討論中，尚未動工）**：使用者希望 ❤️／✕ 和行程能在多個裝置、多人之間同步。兩個方案：
   - **A. Firebase**：免費、不用顧機器。需要使用者建立 Firebase 專案並提供設定碼。
   - **B. Homelab**：樹莓派（型號和能不能開機都未確認）或 Mac，搭配 Tailscale Funnel 拿到公開 https 網址（同行的人不用 VPN），再跑一個小型 JSON 同步服務（Docker），加通行碼。網頁連不到時先存在本機。
     - 風險：旅行期間機器要一直開著，出問題時人在國外沒辦法處理。
   - 已經問使用者：(1) 樹莓派型號、能不能開機；(2) 最後選 homelab 還是 Firebase。**等使用者回覆**。
4. 可以刪掉沒用到的 `docker-compose.yml`、`deploy/`（使用者還沒決定）。

## 環境限制（Claude Code 雲端環境）
- 透過 proxy **不能**修改 repo 設定（visibility、Pages），要請使用者自己到 GitHub Settings 操作。
- 連不到 `*.github.io`，沒辦法直接打開網站確認，只能用 Actions 的 `pages build and deployment` 執行紀錄確認部署成功：
  `gh api "repos/samchang0504-trainer/okinawa/actions/runs?per_page=3"`
- 本機測試：用 Playwright 開 `file:///…/index.html`。注意 `<dialog>` 的 close 事件是非同步的，按儲存後要等一下才能讀 localStorage。

# 沖繩之旅 2027/1/6–1/10

私人旅遊網頁（不公開，請勿外流網址）。

- `index.html`：網頁本體（行程、景點、準備事項、資訊）
- `data.js`：預設資料（景點清單、行程、待辦）

網頁上的編輯會存在各自裝置的瀏覽器裡，可用「資訊 → 匯出／匯入」分享給同行的人。

## 架在 homelab（Docker）

```bash
git clone https://github.com/samchang0504-trainer/okinawa.git
cd okinawa && git checkout claude/affectionate-hopper-0ohn09
docker compose up -d        # 開 http://<homelab-ip>:8080
```

更新行程：`git pull`，不用重啟（直接讀檔）。

# 睡眠記錄 SPA + Google Sheets

## 1. 前端 (GitHub Pages)

檔案：`index.html`

1. 將 `const GAS_API_URL = "你的GAS網址";` 改成你部署後的 GAS Web App URL。
2. 把整個專案 push 到 GitHub 並設定 GitHub Pages 使用 `main` 分支的 `/` 根目錄。

## 2. Google Apps Script 部署

1. 開啟你的 Google 試算表。
2. 選擇「擴充功能」>「App Script」。
3. 建立新專案，將 `Code.gs` 內容替換成 `gas-web-app.gs` 的程式碼。
4. 儲存後，選擇「部署」>「新增部署」。
5. 類型選「網路應用程式」。
   - 執行身分：`我自己`
   - 誰有存取權：`任何人` 或 `任何人（包含匿名使用者）`
6. 部署後複製「Web 應用程式 URL」。
7. 將 URL 貼到 `index.html` 的 `GAS_API_URL` 變數。

## 3. GAS API 格式

### GET
- 取得所有睡眠紀錄
- 回傳 JSON 陣列

### POST
- 傳送 JSON：`{ startIso, endIso, durationHours }`

## 4. 建議測試流程

1. 部署 GAS Web App 並取得 URL。
2. 在 `index.html` 中貼上 URL。
3. 使用簡易靜態伺服器開啟專案：

```bash
cd /workspaces/sleeping-schedual-making
python3 -m http.server 8000
```

4. 開啟 `http://localhost:8000/index.html`。
5. 點擊「開始睡眠」，再「結束」，確認資料寫入試算表。
6. 切換到「睡眠數據統計」，確認圖表與紀錄顯示。

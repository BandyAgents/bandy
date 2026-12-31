[简体中文](./README.md) · **繁體中文** · [English](./README.en.md) · [日本語](./README.ja.md) · [한국어](./README.ko.md) · [Deutsch](./README.de.md) · [Español](./README.es.md) · [Français](./README.fr.md) · [Português (Brasil)](./README.pt-BR.md) · [Русский](./README.ru.md)

# 多 Agent 時代，一個 Bandy 就夠了

**完全在本機執行，免登入、永久免費，直接沿用自己的 AI 訂閱，不收任何抽成**

**[▶ 觀看產品示範（1 分 46 秒，繁體中文字幕）](https://www.bandyagents.com/demo/zh-TW.html)**<br>
[官網](https://www.bandyagents.com/?lang=zh-TW) · [下載公測版](#開始使用) · [使用交流](https://github.com/BandyAgents/bandy/discussions) · [回報問題](https://github.com/BandyAgents/bandy/issues/new/choose)

班底 Bandy 讓你在同一個專案群組裡使用 Codex、Claude Code、Antigravity 等 20 多款 AI 程式設計助手。你可以請一位助手寫程式、另一位審查，也能讓它們各寫一版，再挑出最合適的方案。

[查看支援的 20 多款程式設計助手](https://www.bandyagents.com/?lang=zh-TW#agents)

<br>

## 功能簡介

### 01 匯入專案

<img align="right" src="./assets/chapter-import.png" width="120" alt="為每個本機專案建立獨立群組" />

**一鍵為所有本機專案建立群組**

Bandy 會從本機的對話紀錄中找出可匯入的專案，並預設全選。按一下「匯入所選專案」，就能為每個專案建立獨立的群組。

每個群組都能自行選擇助手，也能為不同任務開啟新對話。新專案則可以直接選取本機資料夾。

### 02 審修閉環

<img align="right" src="./assets/chapter-review.png" width="120" alt="Antigravity 負責審查，Codex 負責修正，完成後再交回複審" />

**改好後，自動送回複審**

一筆 100 元的訂單，套用優惠券後竟然要付 110 元。讓 Antigravity 以唯讀模式審查程式碼，交給 Codex 修正。兩位助手共用**同一份獨立的 Git 工作樹**。

Antigravity 發現折扣率只設了上限。Codex 把下限設為 0，並補上迴歸測試。8 項測試全數通過後，Bandy 自動請 Antigravity 複審。你確認最後的差異再合併，應付金額就回到 100 元。

### 03 並行賽馬

<img align="right" src="./assets/chapter-parallel.png" width="120" alt="兩位助手分別實作同一項需求" />

**同一個需求，兩種做法**

想比較不同的寫法？在同一則訊息裡同時標註 `@Codex` 和 `@Antigravity`。Bandy 會為每位助手建立**獨立的 Git 工作樹**，讓它們同時修改同一個檔案，互不影響。

兩個版本都通過了各自的測試。把同一筆訂單的折扣率設為 −10%，一版收 100 元，另一版卻收 110 元。按「檢視 Diff」找出差異，再按「採納此方案」合併選定的版本。

### 04 行內批註

<img align="right" src="./assets/chapter-inline.png" width="120" alt="在程式碼旁批註，將逾時設定從 30000 毫秒改為 10000 毫秒" />

**把批註和行號一起送回修改**

在要改的那行程式碼旁寫下「把預設逾時從 30 秒改為 10 秒，再補一項優惠券剛好到期時的測試」。Bandy 會把批註、檔名、行號和前後幾行的程式碼差異一起傳給 Codex。

確認修改後，就能採納方案並清理暫存的工作樹。如果想撤銷變更，可以先預覽哪些檔案能還原、哪些本機修改會受到保護。

### 05 審批與交接

<img align="right" src="./assets/chapter-handoff.png" width="120" alt="「待我處理」彙整等待核准的方案與交接建議" />

**跨專案的待辦事項，集中確認**

請 Codex 先提出狀態頁的改善方案，你就能切回結帳專案繼續看程式碼。在 Mac 按 `⌘I`，或在 Windows 按 `Ctrl+I`，即可跳到等待你核准的方案。

「待我處理」也會列出交接建議。你確認後，Antigravity 就能以唯讀模式複核結帳程式碼，檢查折扣率為負數和優惠券到期時的處理方式。

<br>

## 開始使用

**[v0.3.0-beta.1](https://github.com/BandyAgents/bandy/releases/tag/v0.3.0-beta.1) · 公測版（Wave 5），僅供測試。** 將錯誤畫面的截圖或設計稿貼到專案群組，傳給支援讀圖的助手。每則訊息最多 5 張，傳送前可以預覽，傳送後可以點開大圖。這一版也改善了長篇回覆和審修流程，介面支援 10 種語言。Apple 晶片版和 Intel 版皆已使用 Developer ID 簽署並通過 Apple 公證。Windows EXE 尚未簽署，可能觸發 SmartScreen 警告。請在獨立環境中測試。若系統攔截、雜湊值不符或來源不明，請停止安裝。

| 平台 | 下載安裝檔 | 驗證範圍 |
| --- | --- | --- |
| macOS 13+ · Apple 晶片 | [Bandy-0.3.0-beta.1-mac-arm64.dmg](https://github.com/BandyAgents/bandy/releases/download/v0.3.0-beta.1/Bandy-0.3.0-beta.1-mac-arm64.dmg) | 已簽署並通過 Apple 公證。已在 Apple 晶片 Mac 上實測啟動、版本、Wave 5 和本機圖片訊息 |
| macOS 13+ · Intel | [Bandy-0.3.0-beta.1-mac-x64.dmg](https://github.com/BandyAgents/bandy/releases/download/v0.3.0-beta.1/Bandy-0.3.0-beta.1-mac-x64.dmg) | 已簽署並通過 Apple 公證。已驗證架構、套件內容、公證票證和 Gatekeeper，未在 Intel Mac 上執行 |
| Windows · x64 | [Bandy-Setup-0.3.0-beta.1-x64.exe](https://github.com/BandyAgents/bandy/releases/download/v0.3.0-beta.1/Bandy-Setup-0.3.0-beta.1-x64.exe) | 尚未簽署。已解壓縮檢查 x64 程式和原生模組，未在 Windows 上安裝或執行 |

安裝前，請比對檔案的 SHA-256 與 [SHA256SUMS.txt](https://github.com/BandyAgents/bandy/releases/download/v0.3.0-beta.1/SHA256SUMS.txt) 中的同名項目。[查看驗證方式](https://www.bandyagents.com/?lang=zh-TW#checksums) · [查看 v0.3.0-beta.1 更新說明](./release-notes/v0.3.0-beta.1.md)

安裝後，先在常用的程式設計工具中完成授權，再開啟 Bandy，點選「新增專案群組」。上面以 Codex 和 Antigravity 為例，也可以換成你慣用的組合。可在 **設定 → 語言** 選擇 10 種介面語言，也可以跟隨系統。

<br>

## 七個問答了解 Bandy

Bandy 在本機執行。使用雲端模型時，AI 工具仍需連網，費用依原服務供應商的規定計算。

### 1. 班底 Bandy 是什麼？

Bandy 是一款桌面應用程式，讓多位 AI 助手在同一個專案群組裡分工撰寫、審查和修改程式碼。支援 Codex、Claude Code、Antigravity 等 20 多款工具。

### 2. 既有專案需要重新設定嗎？

通常不用。先在常用的 AI 工具裡完成授權，開啟 Bandy 後，從本機對話紀錄勾選專案，就能一次建立多個群組。找不到專案時，也可以直接選取資料夾。

### 3. 跟同時開好幾個終端機相比，可以省下哪些步驟？

不用在終端機之間來回複製審查意見。啟動「審修閉環」後，Antigravity 先審查 Codex 寫的程式碼，等 Codex 改好，Bandy 就會自動請 Antigravity 複審。你也可以讓它們各寫一版，再決定要合併哪一版。

### 4. AI 把程式改壞了，能還原嗎？

有 Git 檢查點的任務可以還原。先開啟還原預覽，逐一確認哪些檔案能還原、哪些本機修改會受到保護，再決定是否執行。

你也可以先要求唯讀審查或提出計畫。支援逐步核准的工具預設使用**高自治**，也可以選擇嚴格審閱、平衡模式或全自動。其他工具預設使用平衡模式，由工具本身的設定決定核准方式。

### 5. 在哪裡查看多個專案的核准請求？

開啟「待我處理」，就能一起查看各專案的核准請求和交接建議。按 `⌘I`（Mac）或 `Ctrl+I`（Windows）即可跳到等待核准的項目。

### 6. 使用 Bandy 需要註冊或另外付費嗎？

Bandy 免註冊、免登入，永久免費，也不收抽成。你可以沿用現有的 AI 訂閱或 API 金鑰。第三方工具可能需要另外登入，用量限制和費用依各服務供應商的規定計算。

### 7. 程式碼和金鑰會離開我的電腦嗎？

使用雲端模型時，AI 工具可能會將提示詞、附加的圖片和相關程式碼傳送給服務供應商。如果透過 API 金鑰連線，工具會使用金鑰向你指定的服務驗證身分。

Bandy 在本機管理專案和任務，將對話紀錄與任務結果儲存在本機的 SQLite 資料庫中。專案相關檔案則存放在 `.agent-hub/` 目錄下。

<br>

## 後續計畫

| 階段 | 預計推出的功能 | 使用情境 |
| :---: | --- | --- |
| W4 *(已發布 · v0.2)* | **圓桌/腦暴與額度總覽** | 邀請多位助手唯讀討論收斂方案，統一查看多源剩餘額度並在 429 限流時自動切換備用。 |
| W5 *(已發布 · v0.3)* | **圖片訊息與程式碼審查** | 貼上、拖曳或選取圖片，每則訊息最多 5 張。支援讀圖的助手可以對照原圖審查與修改，長篇回覆也更容易閱讀。 |
| W6 | **專案共享記憶與背景值守** | 將重要決策存為專案記憶，換助手時自動附上近期進度，並提供可選的背景值守草案收件匣。 |
| W7 | **設計預覽與訊息審批** | 在預覽畫面點選網頁元素，請助手修改。透過飛書、釘釘、Slack 或 Telegram 接收通知、核准操作。 |
| W8 | **CLI 與 MCP 整合** | 從終端機或 MCP 用戶端搜尋專案記憶、查看程式碼差異或交接任務。 |
| W9 | **手機遙控** | 掃描 QR Code 連接電腦，在手機上查看即時輸出、核准操作或分派任務。 |
| W10 | **跨裝置協作與 Linux** | 透過 SSH 將任務交給遠端開發機，在本機審查變更。提供 Linux 安裝檔。 |

W4 和 W5 已發布。後續功能與時程以[發布公告](https://github.com/BandyAgents/bandy/releases)為準。

<br>

Bandy（班底）由 **BandyAgents** 維護（GitHub：[BandyAgents/bandy](https://github.com/BandyAgents/bandy) · X：[@BandyAgents](https://x.com/BandyAgents)）。Bandy 桌面應用程式可在本機免費用於個人專案及商業工作，第三方 AI 服務的費用與使用限制依各服務供應商的規定計算。

[回報問題或建議支援新工具](https://github.com/BandyAgents/bandy/issues/new/choose) · [分享使用經驗](https://github.com/BandyAgents/bandy/discussions) · [私下回報安全問題](./SECURITY.md) · [圖示來源與授權](./assets/agent-icon-notices.txt)

---

[简体中文](./README.md) · **繁體中文** · [English](./README.en.md) · [日本語](./README.ja.md) · [한국어](./README.ko.md) · [Deutsch](./README.de.md) · [Español](./README.es.md) · [Français](./README.fr.md) · [Português (Brasil)](./README.pt-BR.md) · [Русский](./README.ru.md)

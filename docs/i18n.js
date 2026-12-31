// UI labels, local media and the matching README content for each language.
const BANDY_I18N = {
  "zh-CN": {
    "supportLink": "使用与支持",
    "pageTitle": "班底 Bandy · 多 Agent 编程工作台",
    "brand": "班底 Bandy",
    "nav": "网站导航",
    "language": "语言",
    "skip": "跳至正文",
    "demo": "演示",
    "workflows": "核心工作流",
    "questionsNav": "问答",
    "planNav": "路线图",
    "coming": "公测筹备中",
    "released": "公测已发布",
    "testOnly": "仅供测试",
    "risk": "Mac 两个版本均已签名并通过 Apple 公证。Windows EXE 未签名，可能触发 SmartScreen 提示。Intel Mac 和 Windows 尚未实机测试。若系统拦截，请停止安装。",
    "notes": "发布说明",
    "arm": "Apple 芯片",
    "terminal": "macOS 终端",
    "watchBeta": "观看演示",
    "statusNote": "纯本地 · 免登录 · 永久免费",
    "headline": [
      "多 Agent 时代，",
      "一个 Bandy 就够了"
    ],
    "sub": "把 Codex、Claude Code、Antigravity 等 20 多款 AI 编程助手放进同一个项目群。贴一张截图，让支持读图的助手对照界面找问题。",
    "watch": "观看 1 分 46 秒产品演示",
    "progress": "查看发布进度",
    "support": "macOS 13+（Apple 芯片及 Intel）· Windows x64 · Linux 计划 v1.0",
    "player": "独立播放器",
    "tour": "产品演示",
    "chapters": "演示章节",
    "flowHeading": "核心工作流",
    "star": "核心特色",
    "jump": "跳到演示片段",
    "zoom": "放大查看实际界面",
    "close": "关闭大图",
    "ecosystem": "原生适配 20+ AI 编程助手",
    "tools": [
      "海外工具",
      "国内工具",
      "通用接入"
    ],
    "request": "没找到你的工具？申请适配新 CLI",
    "credit": "图标来源与许可",
    "planning": "以上路线图表示计划推出的顺序，具体功能和时间以 GitHub Releases 公告为准。",
    "closing": "纯本地运行，免登录永久免费",
    "byos": "直接复用你自己的 AI 订阅，不收任何抽成。",
    "repo": "前往 GitHub",
    "discuss": "进入 Discussions 交流",
    "feedback": "反馈问题",
    "privacy": "安全与隐私",
    "downloads": "下载安装包",
    "mirror": "备用镜像",
    "check": "如何校验 SHA-256",
    "instructions": "在下载目录运行与你的系统和芯片对应的命令，与 SHA256SUMS.txt 中同名文件的值逐位比对。校验值无法证明发布者身份。如果结果不符或来源存疑，请停止安装。",
    "copy": "复制命令",
    "copied": "已复制",
    "select": "已选中，请手动复制",
    "media": {
      "poster": "./media/bandy-zh-CN.png",
      "agents": "./media/agents-zh-CN.jpg",
      "video": "./demo/bandy-zh.mp4",
      "captions": "./demo/zh.vtt",
      "track": "zh-CN",
      "player": "./demo/index.html",
      "readme": "README.md"
    },
    "heading": "多Agent时代，一个Bandy就够了",
    "promise": "纯本地运行，免登录永久免费，直接复用你自己的 AI 订阅，不收任何抽成",
    "license": "Bandy 桌面应用可在本机免费用于个人项目和商业工作。第三方 AI 服务的费用和使用限制由各服务商单独规定。",
    "shotAlt": "班底的中文界面里，两张方案卡片并排显示各自的分支、修改文件、查看 Diff 和采纳按钮",
    "agentsAlt": "班底 Bandy 支持 20 多款 AI 编程助手，包括 Codex、Claude Code、Antigravity、Qwen Code 和 Kimi Code",
    "features": [
      [
        "项目导入",
        "三个项目，一键建群",
        "Bandy 从本机会话记录里找出你做过的项目。比如勾选结算服务、状态页和命令行工具，点一次导入，就能分别建好三个项目群。",
        "每个群都能单独选助手、开新会话。新项目也可以直接选择本地文件夹。"
      ],
      [
        "审修闭环",
        "自动返工，改完再审",
        "100 元的订单，用券后反而要付 110 元。让 Antigravity 只读审核，Codex 负责修改。两位助手共用**同一份隔离的 Git 工作树**。",
        "Antigravity 发现折扣率只设了上限。Codex 把下限设为 0，补上回归测试。8 项测试通过后，Bandy 自动请 Antigravity 复审。你看过最终改动再合并，订单实付回到 100 元。"
      ],
      [
        "并行赛马",
        "一个需求，两套方案",
        "想比较不同的写法？在一条消息里同时 `@Codex` 和 `@Antigravity`。Bandy 给每位助手分配**独立的 Git 工作树**，两边可以同时修改同一个文件。",
        "两份实现都通过了各自的测试，但给同一笔订单传入 −10% 的折扣率，一版收 100 元，另一版收 110 元。点「查看 Diff」找出差异，再点「采纳此方案」合并选中的版本。"
      ],
      [
        "行内批注",
        "带着行号，发回修改",
        "在代码旁写下「把默认超时从 30 秒改为 10 秒，再补一条优惠券恰好到期时的测试」。Bandy 会把批注、文件名、行号和附近的代码差异一起发回给 Codex。",
        "检查修改后，采纳方案并清理临时工作树。需要撤回时，先看回滚预览，确认哪些文件能恢复、哪些本地改动会受保护。"
      ],
      [
        "审批与交接",
        "跨项目待办，由你确认",
        "让 Codex 先给状态页出方案，你可以接着看结算项目的代码。在 Mac 上按 `⌘I`，Windows 上按 `Ctrl+I`，就能跳到等你批准的计划。",
        "「待我处理」也会列出交接建议。你确认后，Antigravity 就能以只读方式复核结算代码，检查负折扣和优惠券到期时的处理。"
      ],
      [
        "圆桌与脑暴",
        "多助手并行讨论，再一键转派",
        "架构拿不准或想多听思路？输入 `/council` 或 `/brainstorm` 拉至少两位助手并行只读讨论。**圆桌会议**聚焦收敛决策，**头脑风暴**聚焦发散创意。",
        "Bandy 会保留每条想法的来源归属并自动汇总修订结论，讨论完一键转派给指定助手直接落地开发。"
      ],
      [
        "额度与降级",
        "剩余额度一眼看清，撞限流自动切备用",
        "点开左下角「额度总览」浮层，按**剩余高的排前面**统一展示海外订阅与国产 Coding Plan 余额，支持跨来源一键批量刷新与任务完工后自动补刷。",
        "还可以为每个项目配置限流降级链。任务途中遇到 `429` 限流时，自动或一键切换到备用助手无缝接力，不再手动重头派活。"
      ]
    ],
    "faq": "七个问答了解Bandy",
    "disclosure": "Bandy 在本机运行。使用云端模型时，AI 工具仍需联网，费用按原服务商的规则计算。",
    "questions": [
      [
        "班底 Bandy 是什么？",
        "Bandy 把 Codex、Claude Code、Antigravity 等 20 多款 AI 编程助手放进同一个项目群。你可以在一款本地桌面应用里让它们分工写代码、审查和修改。"
      ],
      [
        "已有项目要重新配置吗？",
        "通常不需要。先在常用的 AI 编程工具里完成授权，再打开 Bandy，勾选本机会话记录里的项目，一键建群。没有历史记录的项目可以直接选择本地文件夹。"
      ],
      [
        "和开几个终端相比，能省哪一步？",
        "不用在几个终端之间来回复制审查意见。比如开启「审修闭环」，让 Antigravity 审查 Codex 写的代码，Codex 改完后 Bandy 会自动请 Antigravity 复审；也可以并行赛马各写一版，或发起圆桌/头脑风暴让多位助手先只读讨论再一键转派。",
        "另外还内置了多源额度总览面板与 429 限流自动降级链，哪个助手额度快见底一目了然，撞限流自动切备用接力。"
      ],
      [
        "AI 改坏了代码，能撤回吗？",
        "有 Git 检查点的任务可以回滚。先打开回滚预览，逐个文件查看哪些能恢复、哪些本地改动会受保护，再决定是否回滚。",
        "也可以事先限制助手的操作，只让它审查代码或先提交计划。支持交互审批的工具提供严格审阅、平衡模式、高自治和全自动四档，默认采用平衡模式。"
      ],
      [
        "多项目的审批在哪里看？",
        "打开「待我处理」就能查看各个项目的审批请求和交接建议。按 `⌘I`（Mac）或 `Ctrl+I`（Windows）可以直接跳到等待批准的项目。"
      ],
      [
        "Bandy 需要注册或额外付费吗？",
        "Bandy 无需注册或登录，永久免费，不收抽成。你可以继续用原有的 AI 订阅或 API 密钥。第三方工具可能需要单独登录，额度和费用按原服务商的规则计算。"
      ],
      [
        "代码和密钥会离开电脑吗？",
        "使用云端模型时，AI 工具可能会把提示词、所附图片和相关代码发送给服务商。用 API 密钥接入时，工具会用它向你配置的服务验证身份。",
        "Bandy 在本机管理项目和任务，聊天记录与任务结果保存在本机的 SQLite 数据库中。项目相关文件保存在 `.agent-hub/` 目录下。"
      ]
    ],
    "roadmap": "后续计划",
    "plan": [
      [
        "v0.2 · 已发布",
        "圆桌 / 脑暴与额度总览",
        "邀请多位助手并行只读讨论收敛方案，统一查看多源剩余额度并在 429 限流时自动切备用。"
      ],
      [
        "v0.3 · 已发布",
        "图片消息与审修闭环",
        "粘贴、拖入或选择图片，每条消息最多 5 张。支持读图的助手可以对照原图审查和修改，长回复也更易读。"
      ],
      [
        "v0.4",
        "项目共享记忆与后台值守",
        "把关键决策存为项目共享记忆，换助手时自动附上近期进展，并提供可选的后台值守草案收件箱。"
      ],
      [
        "v0.5",
        "设计预览与消息审批",
        "在预览里点选页面元素，让助手修改。通过飞书、钉钉、Slack 或 Telegram 接收通知、处理审批。"
      ],
      [
        "v0.6",
        "本地 CLI 与 MCP 接入",
        "从终端或 MCP 客户端反向检索项目记忆、查看代码差异、交接任务。"
      ],
      [
        "v0.7 ～ v1.0",
        "手机遥控、跨机协作与 Linux",
        "扫码端到端加密遥控手机审批，并支持 SSH 远端开发机、跨设备协作与 Linux 安装包。"
      ]
    ]
  },
  "zh-TW": {
    "supportLink": "使用與支援",
    "pageTitle": "班底 Bandy · 多 Agent 程式開發工作台",
    "brand": "班底 Bandy",
    "nav": "網站導覽",
    "language": "語言",
    "skip": "跳至內文",
    "demo": "示範",
    "workflows": "核心工作流程",
    "questionsNav": "問答",
    "planNav": "開發計畫",
    "coming": "公測準備中",
    "released": "公測版已發布",
    "testOnly": "僅供測試",
    "risk": "兩個 Mac 版本皆已簽署並通過 Apple 公證。Windows EXE 尚未簽署，可能觸發 SmartScreen 警告。Intel Mac 和 Windows 尚未實機測試。若系統攔截，請停止安裝。",
    "notes": "版本說明",
    "arm": "Apple 晶片",
    "terminal": "macOS 終端機",
    "watchBeta": "觀看示範",
    "statusNote": "本機執行 · 免登入 · 永久免費",
    "headline": [
      "多 Agent 時代，",
      "一個 Bandy 就夠了"
    ],
    "sub": "把 Codex、Claude Code、Antigravity 等 20 多款 AI 程式設計助手放進同一個專案群組。貼上螢幕截圖，讓支援讀圖的助手對照畫面找出問題。",
    "watch": "觀看 1 分 46 秒產品示範",
    "progress": "查看發布進度",
    "support": "macOS 13+（Apple 晶片及 Intel）· Windows x64 · Linux 預計 v1.0",
    "player": "獨立播放器",
    "tour": "產品示範",
    "chapters": "示範章節",
    "flowHeading": "核心工作流程",
    "star": "核心特色",
    "jump": "跳到示範片段",
    "zoom": "放大查看實際畫面",
    "close": "關閉大圖",
    "ecosystem": "原生支援 20+ AI 程式設計助手",
    "tools": [
      "國際工具",
      "中國大陸工具",
      "通用連線"
    ],
    "request": "沒找到你的工具？申請支援新 CLI",
    "credit": "圖示來源與授權",
    "planning": "以上路線圖代表預計推出的順序，實際功能與時程以 GitHub Releases 公告為準。",
    "closing": "完全在本機執行，免登入、永久免費",
    "byos": "直接沿用自己的 AI 訂閱，不收任何抽成。",
    "repo": "前往 GitHub",
    "discuss": "前往 Discussions 討論",
    "feedback": "回報問題",
    "privacy": "安全與隱私",
    "downloads": "下載安裝檔",
    "mirror": "備用鏡像",
    "check": "如何驗證 SHA-256",
    "instructions": "在下載資料夾中執行對應系統和晶片的指令，與 SHA256SUMS.txt 中同名檔案的值逐一比對。雜湊值無法證明發行者身分。如果結果不符或來源不明，請停止安裝。",
    "copy": "複製指令",
    "copied": "已複製",
    "select": "已選取，請手動複製",
    "media": {
      "poster": "./media/bandy-zh-TW.png",
      "agents": "./media/agents-zh-TW.jpg",
      "video": "./demo/bandy-zh.mp4",
      "captions": "./demo/zh-TW.vtt",
      "track": "zh-TW",
      "player": "./demo/zh-TW.html",
      "readme": "README.zh-TW.md"
    },
    "heading": "多Agent時代，一個Bandy就夠了",
    "promise": "完全在本機執行，免登入、永久免費，直接沿用自己的 AI 訂閱，不收任何抽成",
    "license": "Bandy 桌面應用程式可在本機免費用於個人專案及商業工作。第三方 AI 服務的費用與使用限制依各服務供應商的規定計算。",
    "shotAlt": "Bandy 繁體中文介面並列兩張方案卡，顯示各自的分支、變更檔案、「檢視 Diff」與「採納此方案」按鈕",
    "agentsAlt": "班底 Bandy 支援 20 多款 AI 程式設計助手，包括 Codex、Claude Code、Antigravity、Qwen Code 和 Kimi Code",
    "features": [
      [
        "匯入專案",
        "一次為三個專案建立群組",
        "Bandy 會從電腦裡的對話紀錄找出你做過的專案。勾選結帳服務、狀態頁和命令列工具，按一下「匯入所選專案」，就能分別建立三個專案群組。",
        "每個群組都能自行選擇助手，也能為不同任務開啟新對話。新專案則可以直接選取本機資料夾。"
      ],
      [
        "審修閉環",
        "改好後，自動送回複審",
        "一筆 100 元的訂單，套用優惠券後竟然要付 110 元。讓 Antigravity 以唯讀模式審查程式碼，交給 Codex 修正。兩位助手共用**同一份獨立的 Git 工作樹**。",
        "Antigravity 發現折扣率只設了上限。Codex 把下限設為 0，並補上迴歸測試。8 項測試全數通過後，Bandy 自動請 Antigravity 複審。你確認最後的差異再合併，應付金額就回到 100 元。"
      ],
      [
        "並行賽馬",
        "同一個需求，兩種做法",
        "想比較不同的寫法？在同一則訊息裡同時標註 `@Codex` 和 `@Antigravity`。Bandy 會為每位助手建立**獨立的 Git 工作樹**，讓它們同時修改同一個檔案，互不影響。",
        "兩個版本都通過了各自的測試。把同一筆訂單的折扣率設為 −10%，一版收 100 元，另一版卻收 110 元。按「檢視 Diff」找出差異，再按「採納此方案」合併選定的版本。"
      ],
      [
        "行內批註",
        "把批註和行號一起送回修改",
        "在要改的那行程式碼旁寫下「把預設逾時從 30 秒改為 10 秒，再補一項優惠券剛好到期時的測試」。Bandy 會把批註、檔名、行號和前後幾行的程式碼差異一起傳給 Codex。",
        "確認修改後，就能採納方案並清理暫存的工作樹。如果想撤銷變更，可以先預覽哪些檔案能還原、哪些本機修改會受到保護。"
      ],
      [
        "審批與交接",
        "跨專案的待辦事項，集中確認",
        "請 Codex 先提出狀態頁的改善方案，你就能切回結帳專案繼續看程式碼。在 Mac 按 `⌘I`，或在 Windows 按 `Ctrl+I`，即可跳到等待你核准的方案。",
        "「待我處理」也會列出交接建議。你確認後，Antigravity 就能以唯讀模式複核結帳程式碼，檢查折扣率為負數和優惠券到期時的處理方式。"
      ],
      [
        "圓桌與腦暴",
        "多位助手並行討論，一鍵轉派落地",
        "架構拿不準或想集思廣益？輸入 `/council` 或 `/brainstorm` 邀請至少兩位助手並行唯讀討論。**圓桌會議**聚焦收斂決策，**頭腦風暴**聚焦發散創意。",
        "Bandy 會保留每條想法的來源歸屬並自動彙整修訂結論，討論完即可一鍵轉派給指定助手直接開始實作。"
      ],
      [
        "額度與降級",
        "剩餘額度一目了然，撞限流自動切換",
        "開啟左下角「額度總覽」浮層，依**剩餘額度高者優先**統一查看國際訂閱與各家 Coding Plan 餘額，支援跨來源一鍵批次重新整理。",
        "可為每個專案設定限流降級鏈。任務執行途中遇到 `429` 限流時，自動或一鍵切換至備用助手接力，不中斷開發節奏。"
      ]
    ],
    "faq": "七個問答了解Bandy",
    "disclosure": "Bandy 在本機執行。使用雲端模型時，AI 工具仍需連網，費用依原服務供應商的規定計算。",
    "questions": [
      [
        "班底 Bandy 是什麼？",
        "Bandy 是一款桌面應用程式，讓多位 AI 助手在同一個專案群組裡分工撰寫、審查和修改程式碼。支援 Codex、Claude Code、Antigravity 等 20 多款工具。"
      ],
      [
        "既有專案需要重新設定嗎？",
        "通常不用。先在常用的 AI 工具裡完成授權，開啟 Bandy 後，從本機對話紀錄勾選專案，就能一次建立多個群組。找不到專案時，也可以直接選取資料夾。"
      ],
      [
        "跟同時開好幾個終端機相比，可以省下哪些步驟？",
        "不用在終端機之間來回複製審查意見。啟動「審修閉環」後，Antigravity 審查 Codex 寫的程式碼，Codex 改好後 Bandy 自動送回複審；也能並行賽馬各寫一版，或發起圓桌/頭腦風暴讓多位助手唯讀討論後一鍵轉派。",
        "此外內建多源額度總覽面板與 429 限流自動降級鏈，剩餘額度一目了然，觸發限流自動切換備用助手接手。"
      ],
      [
        "AI 把程式改壞了，能還原嗎？",
        "有 Git 檢查點的任務可以還原。先開啟還原預覽，逐一確認哪些檔案能還原、哪些本機修改會受到保護，再決定是否執行。",
        "你也可以事先限制助手的權限，只讓它審查程式碼，或要求先提出方案。支援互動式審批的工具提供「嚴格審閱」、「平衡模式」、「高自治」和「全自動」四種設定，預設為「平衡模式」。"
      ],
      [
        "在哪裡查看多個專案的核准請求？",
        "開啟「待我處理」，就能一起查看各專案的核准請求和交接建議。按 `⌘I`（Mac）或 `Ctrl+I`（Windows）即可跳到等待核准的項目。"
      ],
      [
        "使用 Bandy 需要註冊或另外付費嗎？",
        "Bandy 免註冊、免登入，永久免費，也不收抽成。你可以沿用現有的 AI 訂閱或 API 金鑰。第三方工具可能需要另外登入，用量限制和費用依各服務供應商的規定計算。"
      ],
      [
        "程式碼和金鑰會離開我的電腦嗎？",
        "使用雲端模型時，AI 工具可能會將提示詞、附加的圖片和相關程式碼傳送給服務供應商。如果透過 API 金鑰連線，工具會使用金鑰向你指定的服務驗證身分。",
        "Bandy 在本機管理專案和任務，將對話紀錄與任務結果儲存在本機的 SQLite 資料庫中。專案相關檔案則存放在 `.agent-hub/` 目錄下。"
      ]
    ],
    "roadmap": "後續計畫",
    "plan": [
      [
        "v0.2 · 已發布",
        "圓桌 / 腦暴與額度總覽",
        "邀請多位助手並行唯讀討論收斂方案，統一查看多源剩餘額度並在 429 限流時自動切換備用。"
      ],
      [
        "v0.3 · 已發布",
        "圖片訊息與程式碼審查",
        "貼上、拖曳或選取圖片，每則訊息最多 5 張。支援讀圖的助手可以對照原圖審查與修改，長篇回覆也更容易閱讀。"
      ],
      [
        "v0.4",
        "專案共享記憶與背景值守",
        "將重要決策存為專案記憶，換助手時自動附上近期進度，並提供可選的背景值守草案收件匣。"
      ],
      [
        "v0.5",
        "設計預覽與訊息審批",
        "在預覽畫面點選網頁元素，請助手修改。透過飛書、釘釘、Slack 或 Telegram 接收通知、核准操作。"
      ],
      [
        "v0.6",
        "本機 CLI 與 MCP 整合",
        "從終端機或 MCP 用戶端搜尋專案記憶、查看程式碼差異或交接任務。"
      ],
      [
        "v0.7 ～ v1.0",
        "手機遙控、跨機協作與 Linux",
        "掃碼端對端加密遙控手機審批，並支援 SSH 遠端開發機、跨裝置協作與 Linux 安裝檔。"
      ]
    ]
  },
  "en-US": {
    "supportLink": "Help and Support",
    "pageTitle": "Bandy · One project chat for 20+ coding agents",
    "brand": "Bandy",
    "nav": "Main navigation",
    "language": "Language",
    "skip": "Skip to content",
    "demo": "Demo",
    "workflows": "Workflows",
    "questionsNav": "FAQ",
    "planNav": "Roadmap",
    "coming": "Beta in preparation",
    "released": "Beta available",
    "testOnly": "For testing only",
    "risk": "Both Mac builds are Developer ID signed and notarized by Apple. The unsigned Windows EXE may trigger SmartScreen. We haven’t tested on Intel Macs or Windows PCs. Stop if your system blocks installation.",
    "notes": "Release notes",
    "arm": "Apple silicon",
    "terminal": "macOS Terminal",
    "watchBeta": "Watch demo",
    "statusNote": "Local · No login · Free forever",
    "headline": [
      "In the multi-agent era,",
      "all you need is Bandy."
    ],
    "sub": "Bring 20+ coding agents, including Codex, Claude Code and Antigravity, into one project chat. Paste a screenshot and ask an agent with vision to spot the problem.",
    "watch": "Watch the 1:46 demo",
    "progress": "Beta status",
    "support": "macOS 13+ (Apple silicon & Intel) · Windows x64 · Linux planned for v1.0",
    "player": "Open player",
    "tour": "Product tour",
    "chapters": "Demo chapters",
    "flowHeading": "Core workflows",
    "star": "Featured",
    "jump": "Play this chapter",
    "zoom": "Enlarge screenshot",
    "close": "Close preview",
    "ecosystem": "Works with 20+ coding agents",
    "tools": [
      "Global tools",
      "Tools from China",
      "Additional connections"
    ],
    "request": "Request support for another CLI",
    "credit": "Icon credits and licenses",
    "planning": "The roadmap shows the planned release order. See GitHub Releases for confirmed features and dates.",
    "closing": "Local. Free forever. No Bandy account.",
    "byos": "Use your existing AI subscriptions. Bandy takes no cut.",
    "repo": "View on GitHub",
    "discuss": "Join Discussions",
    "feedback": "Report an issue",
    "privacy": "Security and privacy",
    "downloads": "Download installers",
    "mirror": "Download mirror",
    "check": "How to verify SHA-256",
    "instructions": "Run the command for your system and chip in the download folder. Compare the result with the matching file in SHA256SUMS.txt. A checksum cannot verify the publisher. Stop if the values differ or the source is unclear.",
    "copy": "Copy command",
    "copied": "Copied",
    "select": "Selected. Copy manually.",
    "media": {
      "poster": "./media/bandy-en.png",
      "agents": "./media/agents-en.jpg",
      "video": "./demo/bandy-en.mp4",
      "captions": "./demo/en.vtt",
      "track": "en",
      "player": "./demo/en.html",
      "readme": "README.en.md"
    },
    "heading": "In the multi-agent era, all you need is Bandy.",
    "promise": "Runs on your device. No login. Free forever. Use your existing AI subscription. Bandy takes no cut.",
    "license": "You can use the Bandy desktop app on your computer for free, including for commercial work. Third-party AI services set their own fees and usage limits.",
    "shotAlt": "The English Bandy interface showing branches, changed files, View Diff and Adopt Solution for two parallel proposals",
    "agentsAlt": "Bandy works with 20+ AI coding agents, including Codex, Claude Code, Antigravity, Qwen Code and Kimi Code",
    "features": [
      [
        "Project import",
        "Three projects. One click.",
        "Bandy finds projects in the local session history of supported coding tools. In this example, we select the checkout API, status page and command-line toolkit and create a chat for each in one click.",
        "Choose the agents for each group and start a new thread for each task. You can also open a project directly from a local folder."
      ],
      [
        "Review-Fix Loop",
        "Fixes go back for review automatically.",
        "Why did a coupon turn a ¥100 order into a ¥110 bill? Give Antigravity read-only access to review the code and assign fixes to Codex. They work in **one shared, isolated Git worktree**.",
        "Antigravity spots a missing lower bound on the discount rate. Codex sets the minimum to zero and adds a regression test. All eight tests pass. Bandy sends the fix back to Antigravity for review. You check the diff and merge the patch. The order stays at ¥100."
      ],
      [
        "Parallel Racing",
        "One prompt. Two solutions.",
        "Mention `@Codex` and `@Antigravity` in one message. Each agent gets **its own Git worktree**, so both can edit the same file in parallel.",
        "In the coupon example, both versions pass their own tests. Try a −10% discount on the same ¥100 order. One version charges ¥100 and the other charges ¥110. Select **View Diff** on each proposal to see why, then **Adopt Solution** to merge your choice."
      ],
      [
        "Inline feedback",
        "Pin a comment. Get a fix.",
        "Leave a note on the line you want changed. Bandy sends the file name, line number and surrounding diff to the agent that wrote the code.",
        "Ask Codex to shorten the default timeout from 30 seconds to 10 and test the exact moment a coupon expires. After you accept the patch, you can clean up the temporary worktrees. A rollback preview shows which files can be restored and which local edits are protected."
      ],
      [
        "Approvals and handoffs",
        "You approve plans and handoffs.",
        "Ask Codex for a plan to improve the status page and get back to the checkout project. Press `⌘I` on macOS or `Ctrl+I` on Windows to jump to a pending decision across projects.",
        "The Inbox also collects handoff suggestions. Confirm a read-only handoff to Antigravity so it can check negative discounts and coupon expiry in the revised checkout code."
      ],
      [
        "Council & Brainstorm",
        "Discuss in parallel, then hand off in one click.",
        "Type `/council` or `/brainstorm` to invite two or more agents into a parallel read-only discussion. **Council** converges on decisions; **Brainstorm** expands ideas.",
        "Bandy tracks who proposed each idea, synthesizes a revised summary automatically, and lets you hand the conclusion off to an implementation agent in one click."
      ],
      [
        "Quotas & 429 Failover",
        "See remaining capacity and switch on rate limits.",
        "Open the **Quota Overview** popover to view remaining capacity across global subscriptions and coding plans—sorted highest availability first—with batch refresh.",
        "Configure a per-project failover chain so when a provider hits HTTP `429` rate limits mid-task, Bandy switches automatically or in one click to a backup assistant."
      ]
    ],
    "faq": "Get to know Bandy in seven questions",
    "disclosure": "Bandy runs locally. Cloud models still require an internet connection, and your AI provider’s pricing applies.",
    "questions": [
      [
        "What is Bandy?",
        "Bandy is a desktop app for working with multiple coding agents in one project chat. It supports more than 20 tools, including Codex, Claude Code and Antigravity. You can ask one agent to write code and another to review it."
      ],
      [
        "Do I need to set up my projects again?",
        "Usually, no. Sign in to your coding tools first. Then open Bandy, select projects from your local session history and create a group for each in one click. If a project is missing, choose its folder directly."
      ],
      [
        "How does Bandy cut down on switching between terminals?",
        "Bandy passes review comments directly to the agent that wrote the code. In a Review-Fix Loop, Antigravity reviews a patch, Codex fixes it and Bandy sends it back for another look. You can also race agents on the same task, or run a read-only Council / Brainstorm session before handing off implementation.",
        "Bandy also includes a multi-provider Quota Overview panel and automatic HTTP 429 failover chains so you can spot remaining capacity at a glance and hand off smoothly when rate-limited."
      ],
      [
        "Can I undo changes if an agent breaks my code?",
        "For tasks with a Git checkpoint, open the rollback preview. It shows which files can be restored and which local edits are protected. Review the list before you confirm.",
        "You can also start with a read-only review or ask for a plan before allowing edits. Tools with interactive approvals default to Balanced. You can also choose Strict Review, Autonomous or Full Auto."
      ],
      [
        "Where do I find pending approvals across projects?",
        "Open the Inbox to see approval requests and handoff suggestions from all your projects. Press `⌘I` on macOS or `Ctrl+I` on Windows to jump to a pending request."
      ],
      [
        "Do I need a Bandy account or an extra subscription?",
        "No. Bandy is free forever, requires no sign-in and takes no cut. Keep using your existing AI subscriptions or API keys. Individual tools may require their own sign-in. Your provider’s prices and usage limits still apply."
      ],
      [
        "Can my code or API keys leave my computer?",
        "When you use a cloud model, your coding tool may send prompts, attached images and relevant code to the provider. If you use an API key, the tool uses it to authenticate with the service you configured.",
        "Bandy manages projects and tasks locally. It stores chats and task results in a local SQLite database and keeps project-specific files in `.agent-hub/`."
      ]
    ],
    "roadmap": "On the roadmap",
    "plan": [
      [
        "v0.2 · Live",
        "Council, quotas & failover",
        "Run parallel read-only council/brainstorm sessions, track remaining quotas and switch providers automatically on HTTP 429 rate limits."
      ],
      [
        "v0.3 · Live",
        "Images in chat and code review",
        "Paste, drop or select up to five images per message. Compatible agents can refer to the original images during review and revision. Long replies are easier to follow."
      ],
      [
        "v0.4",
        "Shared memory & watchers",
        "Save decisions as shared project memory, brief the next agent automatically and collect background watcher drafts."
      ],
      [
        "v0.5",
        "Preview and IM approvals",
        "Select a page element to request edits. Get alerts and approve tasks in Feishu, DingTalk, Slack or Telegram."
      ],
      [
        "v0.6",
        "Local CLI and MCP",
        "Search project memory, review diffs and hand off tasks from a terminal or MCP client."
      ],
      [
        "v0.7 – v1.0",
        "Mobile remote, SSH & Linux",
        "Pair your phone over E2EE to approve actions remotely, plus cross-machine SSH workflows and Linux installers."
      ]
    ]
  },
  "ja-JP": {
    "supportLink": "使い方とサポート",
    "pageTitle": "Bandy · 20 種類以上の AI をひとつのチャットに",
    "brand": "Bandy",
    "nav": "ナビゲーション",
    "language": "言語",
    "skip": "本文へ移動",
    "demo": "デモ",
    "workflows": "ワークフロー",
    "questionsNav": "よくある質問",
    "planNav": "ロードマップ",
    "coming": "ベータ版準備中",
    "released": "ベータ版公開中",
    "testOnly": "テスト専用",
    "risk": "Mac 版はどちらも署名済みで Apple の公証を受けています。Windows 版の EXE は未署名のため、SmartScreen の警告が出る場合があります。Intel Mac と Windows での実機テストは未実施です。OS がブロックした場合はインストールを中止してください。",
    "notes": "リリースノート",
    "arm": "Apple シリコン",
    "terminal": "macOS ターミナル",
    "watchBeta": "デモを見る",
    "statusNote": "ローカル動作 · ログイン不要 · ずっと無料",
    "headline": [
      "マルチエージェント時代は、",
      "Bandy ひとつで。"
    ],
    "sub": "Codex、Claude Code、Antigravity など 20 種類以上の AI をプロジェクトのチャットに集め、画像対応の AI にスクリーンショットを見せて問題を相談できます。",
    "watch": "デモを見る（1 分 46 秒）",
    "progress": "配布状況",
    "support": "macOS 13 以降（Apple シリコン・Intel）· Windows x64 · Linux は v1.0 予定",
    "player": "専用プレーヤー",
    "tour": "製品デモ",
    "chapters": "デモのチャプター",
    "flowHeading": "主なワークフロー",
    "star": "注目",
    "jump": "この場面を見る",
    "zoom": "画面を拡大",
    "close": "拡大表示を閉じる",
    "ecosystem": "20 種類以上の AI コーディングツールに対応",
    "tools": [
      "海外ツール",
      "中国発のツール",
      "汎用接続"
    ],
    "request": "ほかの CLI への対応をリクエスト",
    "credit": "アイコンの出典とライセンス",
    "planning": "ロードマップは公開予定順です。確定した機能と公開時期は GitHub Releases でお知らせします。",
    "closing": "ローカルで動作。ログイン不要で、ずっと無料。",
    "byos": "お使いの AI サブスクリプションをそのまま使えます。手数料はかかりません。",
    "repo": "GitHub で見る",
    "discuss": "Discussions に参加",
    "feedback": "問題を報告",
    "privacy": "セキュリティとプライバシー",
    "downloads": "インストーラー",
    "mirror": "ミラーサイト",
    "check": "SHA-256 の確認方法",
    "instructions": "ダウンロード先で、お使いの OS とチップに合うコマンドを実行し、SHA256SUMS.txt 内の同名ファイルの値と照合してください。ハッシュ値だけでは発行元を確認できません。値が一致しない場合や配布元が不明な場合は、インストールを中止してください。",
    "copy": "コマンドをコピー",
    "copied": "コピーしました",
    "select": "選択済み。手動でコピーしてください。",
    "media": {
      "poster": "./media/bandy-ja.png",
      "agents": "./media/agents-ja.jpg",
      "video": "./demo/bandy-en.mp4",
      "captions": "./demo/ja.vtt",
      "track": "ja",
      "player": "./demo/ja.html",
      "readme": "README.ja.md"
    },
    "heading": "マルチエージェント時代は、Bandy ひとつで。",
    "promise": "ローカルで動作。ログイン不要で、ずっと無料。ご利用中の AI サブスクリプションをそのまま使え、手数料もかかりません。",
    "license": "Bandy のデスクトップアプリは、お使いの端末で個人のプロジェクトにも業務にも無料でご利用いただけます。外部 AI サービスの料金や利用上限は、各社の規定に従います。",
    "shotAlt": "日本語画面に 2 つの実装のブランチ、変更ファイル、「Diff を見る」「この案を採用」が並んでいる",
    "agentsAlt": "Bandy は Codex、Claude Code、Antigravity、Qwen Code、Kimi Code など 20 種類以上の AI コーディングツールに対応",
    "features": [
      [
        "プロジェクトの取り込み",
        "3 つのプロジェクトをまとめて登録",
        "対応するコーディングツールのローカルセッション履歴からプロジェクトを探せます。決済 API、ステータスページ、コマンドラインツールを選ぶと、ワンクリックで 3 つのグループができます。",
        "グループごとにメンバーを選び、タスクごとにスレッドを分けられます。ローカルのフォルダから直接プロジェクトを開くこともできます。"
      ],
      [
        "レビュー修正ループ",
        "修正が終わったら自動で再レビュー",
        "100 円の注文にクーポンを使ったら、なぜか支払額が 110 円に。Antigravity に読み取り専用のレビューを、Codex に修正を依頼します。2 つのエージェントが**隔離された同じ Git worktree** で作業します。",
        "Antigravity が割引率に下限がないことを指摘し、Codex が下限を 0% に設定して回帰テストを追加します。8 件のテストが通ると、Bandy が Antigravity に再レビューを依頼します。最後に差分を確認してマージすると、支払額は 100 円に戻りました。"
      ],
      [
        "並列比較",
        "1 つの依頼で 2 つの案を比較",
        "同じメッセージで `@Codex` と `@Antigravity` をメンションします。それぞれが**別々の Git worktree** を使うので、同じファイルを同時に編集できます。",
        "今回の例では、どちらも自分で追加したテストには合格しました。ところが 100 円の注文に −10% の割引率を指定すると、片方は 100 円、もう片方は 110 円に。「Diff を見る」で違いを確かめ、「この案を採用」でマージできます。"
      ],
      [
        "行ごとのコメント",
        "行番号と差分を添えて修正を依頼",
        "直してほしい行にコメントを書くと、Bandy がファイル名、行番号、前後の差分を添えて、実装を担当したエージェントに送ります。",
        "たとえば、タイムアウトを 30 秒から 10 秒に変更し、クーポンの有効期限ぴったりのケースもテストに加えるよう Codex に頼めます。採用後は一時的な worktree を整理できます。変更を戻す前に、復元できるファイルと保護されるローカルの変更を確認できます。"
      ],
      [
        "承認と引き継ぎ",
        "プロジェクトをまたいで依頼を確認",
        "Codex にステータスページの改修計画を依頼したら、決済プロジェクトの作業に戻れます。Mac では `⌘I`、Windows では `Ctrl+I` で承認待ちの項目へ移動できます。",
        "「要対応」には引き継ぎの提案も届きます。Antigravity への引き継ぎを承認すると、割引率が負の場合や有効期限の境界での動作を読み取り専用で確認してもらえます。"
      ],
      [
        "円卓会議とブレスト",
        "複数の AI で議論し、ワンクリックで実装へ",
        "設計方針を迷ったときは `/council` または `/brainstorm` で 2 体以上の AI を読み取り専用の並列議論に招待できます。**円卓会議**は合意形成、**ブレスト**はアイデア発散に向いています。",
        "各アイデアの提案元を保持したまま要約を自動生成し、結論をそのまま実装担当の AI にワンクリックで引き継げます。"
      ],
      [
        "利用枠と 429 自動切替",
        "残り枠を一覧確認、レート制限時に自動切替",
        "左下の「利用枠一覧」ポップオーバーで各サブスクリプションやコーディングプランの残り枠を**余裕の大きい順**に表示し、まとめて最新化できます。",
        "プロジェクトごとにフォールバック順を設定しておけば、作業中に HTTP `429` レート制限に達しても自動またはワンクリックで予備の AI に引き継げます。"
      ]
    ],
    "faq": "7つのQ&AでわかるBandy",
    "disclosure": "Bandy は端末上で動作します。クラウドモデルの利用にはインターネット接続が必要で、料金は各サービスの契約に従います。",
    "questions": [
      [
        "Bandy とは何ですか？",
        "プロジェクトごとに複数の AI を同じチャットで使えるデスクトップアプリです。Codex、Claude Code、Antigravity など 20 種類以上のツールに対応し、実装とレビューを別々の AI に任せられます。"
      ],
      [
        "既存のプロジェクトは設定し直す必要がありますか？",
        "通常はそのまま使えます。普段使っているツールの認証を済ませてから Bandy を開き、端末のセッション履歴からプロジェクトを選ぶと、まとめてグループを作成できます。履歴にない場合はフォルダを直接選べます。"
      ],
      [
        "ターミナルを複数開くのと何が違いますか？",
        "レビューの指摘を別のターミナルに貼り付ける手間が省けます。「レビュー修正ループ」では、Antigravity の指摘を Codex が直すと自動で再レビューに回ります。並列比較のほか、複数の AI による読み取り専用の円卓会議・ブレインストーミングから実装へ引き継ぐこともできます。",
        "さらに複数の利用枠を一覧できるパネルと 429 レート制限時の自動切替を備え、残り枠を確認しながら途切れず作業を続けられます。"
      ],
      [
        "AI の変更で不具合が出たら元に戻せますか？",
        "Git のチェックポイントがあるタスクでは、ロールバックのプレビューで、復元できるファイルと保護されるローカルの変更を確認してから、元に戻すかどうかを決められます。",
        "編集を許可する前に、読み取り専用でレビューを依頼したり、まず計画を出してもらったりできます。対話形式の承認に対応するツールでは「厳格レビュー」「バランス」「高自律」「全自動」の 4 段階から選べます。初期設定は「バランス」です。"
      ],
      [
        "承認待ちの依頼をまとめて確認できますか？",
        "「要対応」で、全プロジェクトの承認依頼と引き継ぎの提案を一覧できます。Mac では `⌘I`、Windows では `Ctrl+I` で承認待ちの項目に移動できます。"
      ],
      [
        "Bandy への登録や追加料金は必要ですか？",
        "Bandy は登録やログインが不要で、ずっと無料です。手数料もかかりません。お使いの AI サブスクリプションや API キーをそのまま利用できます。各ツールへのログインが必要な場合があり、料金と利用上限は各サービスの契約に従います。"
      ],
      [
        "コードや API キーは端末の外に送信されますか？",
        "クラウドモデルを使う場合、AI ツールがプロンプトや添付画像、関連するコードをサービス提供元に送信することがあります。API キーを使う場合は、設定した接続先での認証にそのキーが使われます。",
        "Bandy はプロジェクトとタスクを端末上で管理します。チャット履歴とタスクの結果はローカルの SQLite データベースに、プロジェクト用のファイルは `.agent-hub/` に保存します。"
      ]
    ],
    "roadmap": "今後の予定",
    "plan": [
      [
        "v0.2 · 公開済み",
        "円卓会議・利用枠と自動切替",
        "複数 AI で読み取り専用の議論を行い、残り利用枠の一覧確認や 429 レート制限時の自動切替に対応。"
      ],
      [
        "v0.3 · 公開済み",
        "画像の添付とレビューの改善",
        "貼り付け、ドラッグ＆ドロップ、ファイル選択で、メッセージごとに最大 5 枚の画像を添付できます。対応する AI はレビューや修正の際にも元の画像を参照できます。長い回答も読みやすくなりました。"
      ],
      [
        "v0.4",
        "共有メモリとバックグラウンド監視",
        "プロジェクトの決定事項を保存して次の担当に自動共有。任意のバックグラウンド下書き受信箱も追加。"
      ],
      [
        "v0.5",
        "プレビューと外部 IM 承認",
        "画面上の要素を選んで修正を依頼。飛書、DingTalk、Slack、Telegram で通知を受け取り、承認できます。"
      ],
      [
        "v0.6",
        "ローカル CLI と MCP",
        "ターミナルや MCP クライアントでメモリ検索、差分確認、タスクの引き継ぎができます。"
      ],
      [
        "v0.7 ～ v1.0",
        "スマホ連携・SSH と Linux 版",
        "QR コードによる E2EE リモート承認、SSH 経由の別端末連携、Linux 版インストーラーを提供予定。"
      ]
    ]
  }
};

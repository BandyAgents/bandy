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
        "所有本地项目，一键建群",
        "Bandy 从本机会话记录中找出可导入的项目，默认全部选中。点击「导入所选项目」，就能为每个项目单独建群。",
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
        "也可以先要求只读审查或提交计划。支持逐步审批的工具默认使用**高自治**，还可以选择严格审阅、平衡模式或全自动。其他工具默认使用平衡模式，由工具自身的设置决定审批。"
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
    ],
    "releasesLink": "版本",
    "issuesLink": "问题",
    "discussionsLink": "讨论"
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
        "一鍵為所有本機專案建立群組",
        "Bandy 會從本機的對話紀錄中找出可匯入的專案，並預設全選。按一下「匯入所選專案」，就能為每個專案建立獨立的群組。",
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
        "你也可以先要求唯讀審查或提出計畫。支援逐步核准的工具預設使用**高自治**，也可以選擇嚴格審閱、平衡模式或全自動。其他工具預設使用平衡模式，由工具本身的設定決定核准方式。"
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
    ],
    "releasesLink": "版本",
    "issuesLink": "問題",
    "discussionsLink": "討論"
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
        "Create a group chat for every local project in one click.",
        "Bandy finds projects in the local session history of supported coding tools and selects all eligible projects by default. Click **Import Selected** to create a separate chat for each project.",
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
        "You can ask for a read-only review or a plan before allowing edits. Tools that support interactive approvals default to **Autonomous**. You can also choose Strict Review, Balanced or Full Auto. Other tools default to Balanced and follow their own approval settings."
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
    ],
    "releasesLink": "Releases",
    "issuesLink": "Issues",
    "discussionsLink": "Discussions"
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
        "すべてのローカルプロジェクトにワンクリックで専用グループを作成",
        "Bandy は、対応するコーディングツールのローカルセッション履歴からプロジェクトを探し、取り込めるものをすべて選択します。「選択したプロジェクトをインポート」をクリックすると、プロジェクトごとにグループが作成されます。",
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
        "編集を許可する前に、読み取り専用でのレビューや作業計画を依頼できます。操作ごとの承認に対応するツールでは、初期設定は**高自律**です。厳格レビュー、バランス、全自動にも切り替えられます。その他のツールではバランスが適用され、各ツールの承認設定に従います。"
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
    ],
    "releasesLink": "リリース",
    "issuesLink": "不具合報告",
    "discussionsLink": "ディスカッション"
  },
  "ko-KR": {
    "supportLink": "도움말 및 지원",
    "pageTitle": "Bandy · 20개 이상의 코딩 에이전트를 한 프로젝트 채팅에서",
    "brand": "Bandy",
    "nav": "기본 탐색",
    "language": "언어",
    "skip": "본문으로 건너뛰기",
    "demo": "데모",
    "workflows": "워크플로",
    "questionsNav": "FAQ",
    "planNav": "로드맵",
    "coming": "베타 준비 중",
    "released": "베타 이용 가능",
    "testOnly": "테스트용",
    "risk": "두 Mac 버전 모두 Developer ID로 서명하고 Apple 공증을 받았습니다. Windows EXE는 서명되지 않아 SmartScreen 경고가 표시될 수 있습니다. Intel Mac과 Windows에서는 실기기 테스트를 하지 않았습니다. 시스템이 차단하면 설치를 중단하세요.",
    "notes": "릴리스 노트",
    "arm": "Apple 칩",
    "terminal": "macOS 터미널",
    "watchBeta": "데모 보기",
    "statusNote": "로컬 실행 · 로그인 불필요 · 평생 무료",
    "headline": [
      "멀티 에이전트 시대,",
      "Bandy 하나면 충분합니다."
    ],
    "sub": "Codex, Claude Code, Antigravity 등 20개 이상의 코딩 에이전트를 프로젝트 채팅에 모으세요. 스크린샷을 붙여 넣고 이미지를 읽을 수 있는 에이전트에게 문제를 찾아 달라고 해 보세요.",
    "watch": "1분 46초 데모 보기",
    "progress": "베타 현황",
    "support": "macOS 13 이상(Apple 칩 및 Intel) · Windows x64 · Linux는 v1.0에서 지원 예정",
    "player": "플레이어 열기",
    "tour": "제품 둘러보기",
    "chapters": "데모 챕터",
    "flowHeading": "주요 기능",
    "star": "추천",
    "jump": "이 챕터 재생",
    "zoom": "스크린샷 확대",
    "close": "미리보기 닫기",
    "ecosystem": "20개 이상의 코딩 에이전트와 연동",
    "tools": [
      "글로벌 도구",
      "중국 생태계 도구",
      "추가 연동"
    ],
    "request": "다른 CLI 지원 요청",
    "credit": "아이콘 출처 및 라이선스",
    "planning": "향후 기능과 일정은 변경될 수 있습니다. 확정된 내용은 GitHub 릴리스에서 확인하세요.",
    "closing": "로컬 실행. 평생 무료. Bandy 계정 불필요.",
    "byos": "기존 AI 구독을 그대로 사용하세요. Bandy는 수수료를 받지 않습니다.",
    "repo": "GitHub에서 보기",
    "discuss": "토론 참여",
    "feedback": "이슈 제보",
    "privacy": "보안 및 개인정보 보호",
    "downloads": "설치 파일 다운로드",
    "mirror": "다운로드 미러",
    "check": "SHA-256 확인 방법",
    "instructions": "다운로드 폴더에서 운영체제와 프로세서에 맞는 명령을 실행하세요. 결과를 SHA256SUMS.txt에서 같은 파일 이름 옆의 값과 비교하세요. 해시만으로는 배포자를 확인할 수 없습니다. 값이 다르거나 출처가 불분명하면 설치를 중단하세요.",
    "copy": "명령 복사",
    "copied": "복사됨",
    "select": "선택됨. 직접 복사하세요.",
    "media": {
      "poster": "./media/bandy-en.png",
      "agents": "./media/agents-en.jpg",
      "video": "./demo/bandy-en.mp4",
      "captions": "./demo/ko.vtt",
      "track": "ko",
      "player": "./demo/ko.html",
      "readme": "README.ko.md"
    },
    "heading": "멀티 에이전트 시대, Bandy 하나면 충분합니다.",
    "promise": "내 기기에서 로그인 없이 평생 무료로 사용할 수 있습니다. 기존 AI 구독을 그대로 쓰세요. Bandy는 수수료를 받지 않습니다.",
    "license": "Bandy 데스크톱 앱은 상업적 용도를 포함해 개인 컴퓨터에서 무료로 사용할 수 있습니다. 서드파티 AI 서비스의 요금과 사용량 제한은 각 제공사의 정책을 따릅니다.",
    "shotAlt": "두 개의 병렬 제안에 대한 브랜치, 변경된 파일, Diff 보기, 솔루션 채택이 표시된 Bandy 인터페이스",
    "agentsAlt": "Codex, Claude Code, Antigravity, Qwen Code, Kimi Code 등 20개 이상의 AI 코딩 에이전트와 연동되는 Bandy",
    "features": [
      [
        "프로젝트 가져오기",
        "클릭 한 번으로 모든 로컬 프로젝트에 채팅방을 만드세요.",
        "Bandy가 지원하는 코딩 도구의 로컬 대화 기록에서 가져올 수 있는 프로젝트를 찾아 모두 선택합니다. 선택 목록을 확인하고 한 번에 가져오면 프로젝트마다 채팅방이 생깁니다.",
        "각 프로젝트 그룹에 참여할 에이전트를 고르고 작업마다 새 스레드를 시작하세요. 로컬 폴더에서 직접 프로젝트를 열 수도 있습니다."
      ],
      [
        "검토와 수정",
        "수정이 끝나면 자동으로 다시 검토합니다.",
        "쿠폰을 적용했는데 ¥100 주문이 왜 ¥110으로 청구되었을까요? Antigravity에 읽기 전용 리뷰 권한을 주고 Codex에 수정을 배정하세요. 두 에이전트는 **하나의 공유된 독립 Git Worktree**에서 협업합니다.",
        "Antigravity가 할인율 하한선 누락을 발견합니다. Codex가 최솟값을 0으로 설정하고 회귀 테스트를 추가해 8개 테스트가 모두 통과합니다. Bandy는 수정본을 다시 Antigravity에 보내 다시 검토하도록 합니다. Diff를 확인하고 패치를 병합하면 주문 금액은 ¥100으로 유지됩니다."
      ],
      [
        "병렬 비교",
        "프롬프트 하나로 두 가지 해법 비교.",
        "한 메시지에서 `@Codex`와 `@Antigravity`를 함께 호출하세요. 에이전트마다 **별도의 Git 작업 트리**를 사용해 같은 파일을 동시에 수정할 수 있습니다.",
        "쿠폰 예시에서 두 버전 모두 자체 테스트를 통과했습니다. 같은 ¥100 주문에 −10% 할인을 적용해 보면 한쪽은 ¥100, 다른 쪽은 ¥110을 청구합니다. 각 제안의 **Diff 보기**로 원인을 확인한 뒤 **솔루션 채택**으로 원하는 버전을 병합하세요."
      ],
      [
        "줄별 피드백",
        "수정할 줄에 바로 의견을 남기세요.",
        "수정하고 싶은 코드 줄에 메모를 남기세요. Bandy가 파일명, 줄 번호, 주변 Diff를 코드를 작성한 에이전트에 그대로 전달합니다.",
        "Codex에게 기본 타임아웃을 30초에서 10초로 줄이고 쿠폰이 만료되는 정확한 시점을 테스트하도록 요청하세요. 패치를 수락한 뒤에는 임시 Worktree를 정리할 수 있으며, 롤백 미리보기에서 복원 가능한 파일과 보호되는 로컬 수정 사항을 확인할 수 있습니다."
      ],
      [
        "승인과 인계",
        "계획과 인계는 사용자가 직접 승인합니다.",
        "Codex에게 상태 페이지 개선 계획을 요청해 두고 결제 프로젝트로 돌아가 작업하세요. macOS에서는 `⌘I`, Windows에서는 `Ctrl+I`를 눌러 여러 프로젝트의 대기 중인 결정으로 바로 이동할 수 있습니다.",
        "받은 편지함에는 핸드오프 제안도 함께 모입니다. Antigravity에 읽기 전용 핸드오프를 승인해 수정된 결제 코드의 음수 할인과 쿠폰 만료 처리를 검증하게 하세요."
      ],
      [
        "원탁 토론과 브레인스토밍",
        "여러 에이전트의 의견을 모아 바로 작업을 맡기세요.",
        "`/council`이나 `/brainstorm`으로 두 명 이상의 에이전트를 초대하세요. 코드를 수정하지 않고 동시에 의견을 냅니다. 원탁 토론에서는 결론을 좁혀 가고, 브레인스토밍에서는 아이디어를 넓힙니다.",
        "Bandy가 제안한 사람과 내용을 기록하고 토론을 요약합니다. 결론을 확인한 뒤 클릭 한 번으로 구현을 맡길 수 있습니다."
      ],
      [
        "할당량과 대체 에이전트",
        "어느 도구의 사용량이 남았는지 한눈에 확인하세요.",
        "**할당량 개요**에서 여러 구독의 남은 할당량을 한꺼번에 새로 고치세요. 여유가 많은 순서대로 표시됩니다.",
        "프로젝트마다 대체 에이전트의 순서를 정하세요. 작업 중 HTTP `429` 제한에 걸리면 자동으로 전환하거나 클릭 한 번으로 다른 에이전트에게 넘길 수 있습니다."
      ]
    ],
    "faq": "일곱 가지 질문으로 알아보는 Bandy",
    "disclosure": "Bandy는 로컬에서 실행됩니다. 클라우드 모델을 사용할 때는 인터넷 연결이 필요하며, 사용 중인 AI 제공사의 요금 정책이 적용됩니다.",
    "questions": [
      [
        "Bandy는 무엇인가요?",
        "Bandy는 하나의 프로젝트 채팅에서 여러 코딩 에이전트와 협업할 수 있는 데스크톱 앱입니다. Codex, Claude Code, Antigravity를 포함해 20개 이상의 도구를 지원하며, 한 에이전트에 코드 작성을 맡기고 다른 에이전트에 리뷰를 요청할 수 있습니다."
      ],
      [
        "프로젝트를 처음부터 다시 설정해야 하나요?",
        "대부분 그럴 필요가 없습니다. 먼저 코딩 도구에 로그인한 뒤 Bandy를 열고, 로컬 세션 기록에서 프로젝트를 선택해 클릭 한 번으로 프로젝트 그룹을 만드세요. 목록에 없는 프로젝트는 폴더를 직접 선택하면 됩니다."
      ],
      [
        "Bandy는 터미널 전환을 어떻게 줄여 주나요?",
        "Bandy는 리뷰 코멘트를 코드를 작성한 에이전트에 바로 전달합니다. 리뷰-수정 루프에서는 Antigravity가 패치를 리뷰하고 Codex가 수정하면, Bandy가 수정 결과를 다시 Antigravity에 보내 재확인합니다. 두 에이전트에 같은 작업을 독립적으로 맡겨 결과를 비교한 뒤 원하는 버전을 병합할 수도 있습니다."
      ],
      [
        "에이전트가 코드를 망가뜨렸을 때 되돌릴 수 있나요?",
        "Git 체크포인트가 기록된 작업이라면 롤백 미리보기를 열 수 있습니다. 복원 가능한 파일과 보호되는 로컬 수정 사항이 목록으로 표시되므로 확인 후 실행할 수 있습니다.",
        "먼저 읽기 전용 검토나 작업 계획을 요청할 수도 있습니다. 단계별 승인을 지원하는 도구의 기본값은 **자율**입니다. 엄격 검토, 균형, 완전 자동 중에서 선택할 수도 있습니다. 그 외 도구는 균형 모드에서 자체 승인 설정을 따릅니다."
      ],
      [
        "여러 프로젝트의 대기 중인 승인 요청은 어디서 확인하나요?",
        "받은 편지함을 열면 모든 프로젝트의 승인 요청과 핸드오프 제안을 한곳에서 볼 수 있습니다. macOS는 `⌘I`, Windows는 `Ctrl+I`를 눌러 대기 중인 요청으로 즉시 이동하세요."
      ],
      [
        "Bandy 계정이나 추가 구독이 필요한가요?",
        "아니요. Bandy는 평생 무료이며 로그인이 필요 없고 수수료도 받지 않습니다. 기존 AI 구독이나 API 키를 그대로 사용하세요. 개별 코딩 도구는 자체 로그인이 필요할 수 있으며, 제공사의 요금과 사용량 제한이 그대로 적용됩니다."
      ],
      [
        "내 코드나 API 키가 컴퓨터 밖으로 전송되나요?",
        "클라우드 모델을 이용할 때 코딩 도구가 프롬프트, 첨부 이미지와 관련 코드를 제공사에 보낼 수 있습니다. API 키를 사용하면 설정한 서비스에 인증하는 데 해당 키를 사용합니다.",
        "Bandy는 프로젝트와 작업을 로컬에서 관리합니다. 채팅과 작업 결과는 로컬 SQLite 데이터베이스에 저장하고, 프로젝트별 파일은 `.agent-hub/`에 보관합니다."
      ]
    ],
    "roadmap": "로드맵",
    "plan": [
      [
        "v0.2 · 출시",
        "원탁 토론과 할당량",
        "여러 에이전트와 논의하고 남은 할당량을 확인하세요. 요청 제한에 걸리면 대체 에이전트로 전환할 수 있습니다."
      ],
      [
        "v0.3 · 출시",
        "이미지 첨부와 코드 검토",
        "메시지마다 이미지를 최대 5장까지 붙여 넣거나 끌어 놓거나 선택하세요. 지원되는 에이전트는 검토와 수정 중에 원본을 다시 볼 수 있습니다. 긴 답변도 읽기 쉬워졌습니다."
      ],
      [
        "v0.4",
        "공유 메모리와 백그라운드 모니터링",
        "프로젝트의 결정 사항을 저장하고 다음 에이전트에게 최근 진행 상황을 전달합니다. 원하면 백그라운드에서 준비한 초안도 받아 볼 수 있습니다."
      ],
      [
        "v0.5",
        "미리보기 및 승인 연동",
        "페이지 요소를 선택해 수정을 요청하고, Feishu, DingTalk, Slack, Telegram에서 알림 수신과 작업 승인을 처리합니다."
      ],
      [
        "v0.6",
        "CLI 및 MCP",
        "터미널이나 MCP 클라이언트에서 프로젝트 메모리를 검색하고 Diff를 리뷰하며 작업을 인계합니다."
      ],
      [
        "v0.7 – v1.0",
        "모바일 제어, SSH와 Linux",
        "QR 코드로 휴대폰을 페어링해 실시간 출력을 확인하고 작업을 승인하거나 배정합니다. SSH로 원격 머신에서 작업을 실행하고 로컬에서 변경 사항을 리뷰합니다. Linux용 Bandy도 지원합니다."
      ]
    ],
    "releasesLink": "릴리스",
    "issuesLink": "이슈",
    "discussionsLink": "토론"
  },
  "de-DE": {
    "supportLink": "Hilfe und Support",
    "pageTitle": "Bandy · Ein Projekt-Chat für 20+ Coding-Agenten",
    "brand": "Bandy",
    "nav": "Hauptnavigation",
    "language": "Sprache",
    "skip": "Zum Inhalt springen",
    "demo": "Demo",
    "workflows": "Workflows",
    "questionsNav": "FAQ",
    "planNav": "Roadmap",
    "coming": "Beta in Vorbereitung",
    "released": "Beta verfügbar",
    "testOnly": "Nur zum Testen",
    "risk": "Beide Mac-Versionen sind mit einer Developer ID signiert und von Apple notarisiert. Die Windows-EXE ist unsigniert und kann eine SmartScreen-Warnung auslösen. Tests auf Intel-Macs und Windows-PCs stehen noch aus. Wenn das System die Installation blockiert, brich sie ab.",
    "notes": "Versionshinweise",
    "arm": "Apple-Chip",
    "terminal": "macOS-Terminal",
    "watchBeta": "Demo starten",
    "statusNote": "Lokal · Kein Login · Dauerhaft kostenlos",
    "headline": [
      "Viele KI-Agenten.",
      "Ein Bandy genügt."
    ],
    "sub": "Hol über 20 Coding-Agenten wie Codex, Claude Code und Antigravity in einen Projektchat. Füge einen Screenshot ein und lass einen Agenten mit Bilderkennung den Fehler suchen.",
    "watch": "1:46-Demo ansehen",
    "progress": "Beta-Status",
    "support": "macOS ab 13 (Apple-Chip und Intel) · Windows x64 · Linux ab v1.0 geplant",
    "player": "Zum Player",
    "tour": "Produkttour",
    "chapters": "Demo-Kapitel",
    "flowHeading": "So arbeitest du mit Bandy",
    "star": "Tipp",
    "jump": "Dieses Kapitel abspielen",
    "zoom": "Screenshot vergrößern",
    "close": "Vorschau schließen",
    "ecosystem": "Funktioniert mit 20+ Coding-Agenten",
    "tools": [
      "Globale Tools",
      "Tools aus China",
      "Weitere Verbindungen"
    ],
    "request": "Unterstützung für eine weitere CLI anfragen",
    "credit": "Icon-Nachweise und Lizenzen",
    "planning": "Die weiteren Schritte können sich ändern. Verbindliche Angaben zu Funktionen und Terminen findest du in den GitHub-Releases.",
    "closing": "Lokal. Dauerhaft kostenlos. Kein Bandy-Konto.",
    "byos": "Nutze deine bestehenden KI-Abos. Bandy verlangt keinen Aufschlag.",
    "repo": "Auf GitHub ansehen",
    "discuss": "Mitdiskutieren",
    "feedback": "Problem melden",
    "privacy": "Sicherheit und Datenschutz",
    "downloads": "Installer herunterladen",
    "mirror": "Download-Mirror",
    "check": "SHA-256 prüfen",
    "instructions": "Führe im Download-Ordner den Befehl für dein System und deinen Prozessor aus. Vergleiche das Ergebnis mit dem gleichnamigen Eintrag in SHA256SUMS.txt. Die Prüfsumme allein bestätigt die Herkunft nicht. Brich die Installation ab, wenn die Werte abweichen oder die Quelle unklar ist.",
    "copy": "Befehl kopieren",
    "copied": "Kopiert",
    "select": "Ausgewählt. Manuell kopieren.",
    "media": {
      "poster": "./media/bandy-en.png",
      "agents": "./media/agents-en.jpg",
      "video": "./demo/bandy-en.mp4",
      "captions": "./demo/de.vtt",
      "track": "de",
      "player": "./demo/de.html",
      "readme": "README.de.md"
    },
    "heading": "Viele KI-Agenten. Ein Bandy genügt.",
    "promise": "Läuft lokal, ohne Anmeldung und dauerhaft kostenlos. Nutze dein vorhandenes KI-Abo. Bandy nimmt keine Provision.",
    "license": "Du kannst die Bandy-Desktop-App kostenlos auf deinem Computer nutzen, auch für kommerzielle Arbeit. Drittanbieter-KI-Dienste legen ihre eigenen Preise und Nutzungslimits fest.",
    "shotAlt": "Die englische Bandy-Oberfläche mit Branches, geänderten Dateien, Diff anzeigen und Lösung übernehmen für zwei parallele Vorschläge",
    "agentsAlt": "Bandy funktioniert mit 20+ KI-Coding-Agenten, darunter Codex, Claude Code, Antigravity, Qwen Code und Kimi Code",
    "features": [
      [
        "Projektimport",
        "Ein Klick erstellt für jedes lokale Projekt einen eigenen Chat.",
        "Bandy durchsucht die lokalen Sitzungsverläufe unterstützter Tools und wählt alle Projekte aus, die sich importieren lassen. Prüfe die Auswahl und importiere sie mit einem Klick.",
        "Wähle die Agenten für jede Gruppe und starte für jede Aufgabe einen neuen Thread. Du kannst ein Projekt auch direkt über einen lokalen Ordner öffnen."
      ],
      [
        "Review und Korrektur",
        "Korrekturen gehen automatisch zurück ins Review.",
        "Warum machte ein Gutschein aus einer ¥100-Bestellung eine ¥110-Rechnung? Gib Antigravity schreibgeschützten Zugriff für das Code-Review und weise Codex die Korrektur zu. Beide arbeiten in **einem gemeinsamen, isolierten Git-Worktree**.",
        "Antigravity entdeckt eine fehlende Untergrenze beim Rabattsatz. Codex setzt das Minimum auf null und ergänzt einen Regressionstest. Alle acht Tests bestehen. Bandy schickt den Fix zurück an Antigravity zur Prüfung. Du prüfst den Diff und mergst den Patch. Die Bestellung bleibt bei ¥100."
      ],
      [
        "Parallelvergleich",
        "Ein Prompt. Zwei Lösungen.",
        "Erwähne `@Codex` und `@Antigravity` in einer Nachricht. Jeder Agent erhält **seinen eigenen Git-Worktree**, sodass beide parallel dieselbe Datei bearbeiten können.",
        "Im Gutschein-Beispiel bestehen beide Versionen ihre eigenen Tests. Teste einen Rabatt von −10 % auf dieselbe ¥100-Bestellung. Eine Version berechnet ¥100, die andere ¥110. Wähle bei jedem Vorschlag **Diff anzeigen**, um den Unterschied zu verstehen, und dann **Lösung übernehmen**, um deine Wahl zu mergen."
      ],
      [
        "Zeilenkommentare",
        "Kommentiere eine Zeile und lass sie korrigieren.",
        "Hinterlasse eine Notiz genau an der Zeile, die geändert werden soll. Bandy sendet den Dateinamen, die Zeilennummer und den zugehörigen Diff an den Agenten, der den Code geschrieben hat.",
        "Bitte Codex, das Standard-Timeout von 30 auf 10 Sekunden zu verkürzen und den exakten Ablaufzeitpunkt eines Gutscheins zu testen. Nachdem du den Patch akzeptiert hast, kannst du die temporären Worktrees bereinigen. Eine Rollback-Vorschau zeigt, welche Dateien wiederhergestellt werden können und welche lokalen Änderungen geschützt sind."
      ],
      [
        "Freigaben und Übergaben",
        "Du genehmigst Pläne und Übergaben.",
        "Bitte Codex um einen Plan zur Verbesserung der Statusseite und kehre zum Checkout-Projekt zurück. Drücke `⌘I` unter macOS oder `Ctrl+I` unter Windows, um projektübergreifend zu einer offenen Entscheidung zu springen.",
        "Der Posteingang sammelt auch Übergabevorschläge. Bestätige eine schreibgeschützte Übergabe an Antigravity, damit negative Rabatte und der Gutscheinablauf im überarbeiteten Checkout-Code geprüft werden."
      ],
      [
        "Beratung und Brainstorming",
        "Erst gemeinsam überlegen, dann den Auftrag übergeben.",
        "Lade mit `/council` oder `/brainstorm` mindestens zwei Agenten ein. Sie diskutieren parallel mit reinem Lesezugriff. In der Beratung arbeiten sie auf eine Entscheidung hin, beim Brainstorming sammeln sie Ideen.",
        "Bandy hält fest, wer was vorgeschlagen hat, und aktualisiert die Zusammenfassung. Übergib das Ergebnis mit einem Klick an den Agenten, der die Lösung umsetzen soll."
      ],
      [
        "Kontingente und Wechsel",
        "Sieh, welche Agenten noch Kapazität haben.",
        "Öffne die **Kontingentübersicht**, um die Restkontingente deiner Abos gemeinsam zu aktualisieren. Die größten verfügbaren Kontingente stehen oben.",
        "Lege pro Projekt eine Reihenfolge für Ersatzagenten fest. Meldet ein Dienst HTTP `429`, kann Bandy automatisch oder auf deinen Klick zum nächsten Agenten wechseln."
      ]
    ],
    "faq": "Lerne Bandy in sieben Fragen kennen",
    "disclosure": "Bandy läuft lokal. Cloud-Modelle benötigen weiterhin eine Internetverbindung, und es gelten die Preise deines KI-Anbieters.",
    "questions": [
      [
        "Was ist Bandy?",
        "Bandy ist eine Desktop-App für die Zusammenarbeit mit mehreren Coding-Agenten in einem Projekt-Chat. Sie unterstützt mehr als 20 Tools, darunter Codex, Claude Code und Antigravity. Du kannst einen Agenten Code schreiben und einen anderen ihn prüfen lassen."
      ],
      [
        "Muss ich meine Projekte neu einrichten?",
        "Normalerweise nicht. Melde dich zuerst in deinen Coding-Tools an. Öffne dann Bandy, wähle Projekte aus deinem lokalen Sitzungsverlauf aus und erstelle mit einem Klick jeweils eine Gruppe. Fehlt ein Projekt, wähle seinen Ordner direkt aus."
      ],
      [
        "Wie reduziert Bandy das Wechseln zwischen Terminals?",
        "Bandy leitet Review-Kommentare direkt an den Agenten weiter, der den Code geschrieben hat. In einer Review-Fix-Schleife prüft Antigravity einen Patch, Codex korrigiert ihn und Bandy sendet ihn zur erneuten Prüfung zurück an Antigravity. Du kannst auch beide Agenten dieselbe Aufgabe unabhängig bearbeiten lassen und die beste Version zum Mergen auswählen."
      ],
      [
        "Kann ich Änderungen rückgängig machen, falls ein Agent meinen Code beschädigt?",
        "Öffne bei Aufgaben mit Git-Checkpoint die Rollback-Vorschau. Sie zeigt, welche Dateien wiederhergestellt werden können und welche lokalen Änderungen geschützt sind. Prüfe die Liste, bevor du bestätigst.",
        "Du kannst zuerst ein Review mit Lesezugriff oder einen Plan anfordern. Bei Tools mit interaktiven Freigaben ist **Autonom** voreingestellt. Weitere Optionen sind Strenge Prüfung, Ausgewogen und Vollautomatisch. Andere Tools nutzen im Modus Ausgewogen ihre eigenen Freigaberegeln."
      ],
      [
        "Wo finde ich ausstehende Genehmigungen über alle Projekte hinweg?",
        "Öffne den Posteingang, um Genehmigungsanfragen und Übergabevorschläge aus allen Projekten zu sehen. Drücke `⌘I` unter macOS oder `Ctrl+I` unter Windows, um direkt zu einer offenen Anfrage zu springen."
      ],
      [
        "Brauche ich ein Bandy-Konto oder ein zusätzliches Abonnement?",
        "Nein. Bandy ist dauerhaft kostenlos, erfordert keinen Login und verlangt keinen Aufschlag. Nutze deine bestehenden KI-Abos oder API-Schlüssel weiter. Einzelne Tools erfordern möglicherweise eine eigene Anmeldung. Es gelten weiterhin die Preise und Nutzungslimits deines Anbieters."
      ],
      [
        "Können mein Code oder meine API-Schlüssel meinen Computer verlassen?",
        "Bei einem Cloud-Modell kann dein Tool Prompts, angehängte Bilder und relevanten Code an den Anbieter senden. Deinen API-Schlüssel verwendet das Tool zur Anmeldung beim konfigurierten Dienst.",
        "Bandy verwaltet Projekte und Aufgaben lokal. Es speichert Chats und Aufgabenergebnisse in einer lokalen SQLite-Datenbank und projektspezifische Dateien in `.agent-hub/`."
      ]
    ],
    "roadmap": "Auf der Roadmap",
    "plan": [
      [
        "v0.2 · Veröffentlicht",
        "Beratung und Kontingente",
        "Vergleiche die Vorschläge mehrerer Agenten, prüfe die Restkontingente und wechsle bei einem Anfragelimit den Agenten."
      ],
      [
        "v0.3 · Veröffentlicht",
        "Bilder in Chat und Review",
        "Füge bis zu fünf Bilder je Nachricht über die Zwischenablage, per Drag-and-drop oder über die Dateiauswahl hinzu. Kompatible Agenten können beim Prüfen und Korrigieren auf die Originale zurückgreifen. Lange Antworten sind übersichtlicher."
      ],
      [
        "v0.4",
        "Projektwissen und Hintergrundaufgaben",
        "Halte Entscheidungen fest und bring den nächsten Agenten auf den neuesten Stand. Auf Wunsch kannst du Entwürfe aus der Hintergrundüberwachung prüfen."
      ],
      [
        "v0.5",
        "Vorschau und Genehmigungen",
        "Wähle ein Seitenelement aus, um Änderungen anzufordern. Erhalte Hinweise und genehmige Aufgaben über Feishu, DingTalk, Slack oder Telegram."
      ],
      [
        "v0.6",
        "CLI und MCP",
        "Durchsuche den Projektspeicher, prüfe Diffs und übergib Aufgaben direkt aus einem Terminal oder MCP-Client."
      ],
      [
        "v0.7 – v1.0",
        "Mobiler Zugriff, SSH und Linux",
        "Kopple dein Telefon per QR-Code, um Live-Ausgaben zu verfolgen, Aktionen zu genehmigen und Aufgaben zuzuweisen. Führe Aufgaben per SSH auf einem Remote-Rechner aus und prüfe Änderungen lokal. Installiere Bandy unter Linux."
      ]
    ],
    "releasesLink": "Versionen",
    "issuesLink": "Probleme",
    "discussionsLink": "Diskussionen"
  },
  "es-ES": {
    "supportLink": "Ayuda y soporte",
    "pageTitle": "Bandy · Un solo chat de proyecto para más de 20 agentes de programación",
    "brand": "Bandy",
    "nav": "Navegación principal",
    "language": "Idioma",
    "skip": "Ir al contenido",
    "demo": "Demo",
    "workflows": "Funciones",
    "questionsNav": "Preguntas frecuentes",
    "planNav": "Hoja de ruta",
    "coming": "Beta en preparación",
    "released": "Beta disponible",
    "testOnly": "Solo para pruebas",
    "risk": "Las dos versiones para Mac están firmadas con Developer ID y cuentan con la notarización de Apple. El EXE de Windows no está firmado y puede activar SmartScreen. Aún no se han probado en equipos Mac con Intel ni en Windows. Si el sistema bloquea la instalación, detente.",
    "notes": "Notas de la versión",
    "arm": "Chip de Apple",
    "terminal": "Terminal de macOS",
    "watchBeta": "Ver demo",
    "statusNote": "Local · Sin inicio de sesión · Gratis para siempre",
    "headline": [
      "En la era de los agentes,",
      "basta con Bandy."
    ],
    "sub": "Reúne a más de 20 agentes de programación, como Codex, Claude Code y Antigravity, en un chat de proyecto. Pega una captura y pide a un agente compatible con imágenes que detecte el problema.",
    "watch": "Ver la demo de 1:46",
    "progress": "Estado de la beta",
    "support": "macOS 13 o posterior (chip de Apple e Intel) · Windows x64 · Linux previsto para v1.0",
    "player": "Abrir reproductor",
    "tour": "Recorrido del producto",
    "chapters": "Capítulos de la demo",
    "flowHeading": "Cómo trabajar con Bandy",
    "star": "Clave",
    "jump": "Reproducir este capítulo",
    "zoom": "Ampliar captura",
    "close": "Cerrar vista previa",
    "ecosystem": "Compatible con más de 20 agentes de programación",
    "tools": [
      "Herramientas globales",
      "Herramientas de China",
      "Conexiones adicionales"
    ],
    "request": "Solicitar soporte para otra CLI",
    "credit": "Créditos de iconos y licencias",
    "planning": "Los próximos pasos pueden cambiar. Consulta las publicaciones de GitHub para confirmar las funciones y las fechas.",
    "closing": "Local. Gratis para siempre. Sin cuenta de Bandy.",
    "byos": "Usa tus suscripciones de IA existentes. Bandy no cobra comisiones.",
    "repo": "Ver en GitHub",
    "discuss": "Participar en el debate",
    "feedback": "Informar de un problema",
    "privacy": "Seguridad y privacidad",
    "downloads": "Descargar instaladores",
    "mirror": "Espejo de descarga",
    "check": "Cómo comprobar el SHA-256",
    "instructions": "Ejecuta en la carpeta de descargas el comando para tu sistema y procesador. Compara el resultado con el valor del mismo archivo en SHA256SUMS.txt. La suma de verificación por sí sola no identifica al editor. Si los valores difieren o dudas del origen, detén la instalación.",
    "copy": "Copiar comando",
    "copied": "Copiado",
    "select": "Seleccionado. Cópialo manualmente.",
    "media": {
      "poster": "./media/bandy-en.png",
      "agents": "./media/agents-en.jpg",
      "video": "./demo/bandy-en.mp4",
      "captions": "./demo/es.vtt",
      "track": "es",
      "player": "./demo/es.html",
      "readme": "README.es.md"
    },
    "heading": "En la era de los agentes, basta con Bandy.",
    "promise": "Funciona en tu equipo, sin iniciar sesión y gratis para siempre. Usa tu suscripción de IA habitual. Bandy no cobra comisiones.",
    "license": "Puedes usar la aplicación de escritorio Bandy en tu equipo gratis, incluso para trabajo comercial. Los servicios de IA de terceros fijan sus propias tarifas y límites de uso.",
    "shotAlt": "Interfaz de Bandy en inglés mostrando ramas, archivos modificados, Ver Diff y Adoptar solución para dos propuestas paralelas",
    "agentsAlt": "Bandy funciona con más de 20 agentes de programación IA, incluidos Codex, Claude Code, Antigravity, Qwen Code y Kimi Code",
    "features": [
      [
        "Importar proyectos",
        "Un clic crea un chat para cada proyecto local.",
        "Bandy busca proyectos en el historial local de las herramientas compatibles y selecciona todos los que puede importar. Revisa la selección e impórtalos juntos. Cada proyecto tendrá su propio chat.",
        "Elige los agentes de cada grupo e inicia un nuevo hilo para cada tarea. También puedes abrir un proyecto directamente desde una carpeta local."
      ],
      [
        "Revisar y corregir",
        "Las correcciones vuelven a revisión automáticamente.",
        "¿Por qué un cupón convirtió un pedido de ¥100 en una factura de ¥110? Da acceso de solo lectura a Antigravity para revisar el código y asigna las correcciones a Codex. Trabajan en **un único Worktree aislado de Git compartido**.",
        "Antigravity detecta que falta un límite inferior en la tasa de descuento. Codex fija el mínimo en cero y añade una prueba de regresión. Pasan las ocho pruebas. Bandy devuelve la corrección a Antigravity para revisarla. Compruebas el Diff y fusionas el parche. El pedido se queda en ¥100."
      ],
      [
        "Comparar en paralelo",
        "Un prompt. Dos soluciones.",
        "Menciona a `@Codex` y `@Antigravity` en un mismo mensaje. Cada agente recibe **su propio árbol de trabajo de Git**. Así ambos pueden editar el mismo archivo en paralelo.",
        "En el ejemplo del cupón, ambas versiones pasan sus propias pruebas. Prueba un descuento de −10 % sobre el mismo pedido de ¥100. Una versión cobra ¥100 y la otra ¥110. Selecciona **Ver Diff** en cada propuesta para ver el motivo y luego **Adoptar solución** para fusionar tu elección."
      ],
      [
        "Comentarios por línea",
        "Fija un comentario. Recibe la corrección.",
        "Deja una nota en la línea que quieres cambiar. Bandy envía el nombre del archivo, el número de línea y el Diff circundante al agente que escribió el código.",
        "Pide a Codex acortar el tiempo de espera predeterminado de 30 a 10 segundos y probar el momento exacto en que caduca un cupón. Tras aceptar el parche, puedes limpiar los Worktrees temporales. Una vista previa de reversión muestra qué archivos pueden restaurarse y qué ediciones locales están protegidas."
      ],
      [
        "Aprobar y delegar",
        "Tú apruebas los planes y traspasos.",
        "Pide a Codex un plan para mejorar la página de estado y vuelve al proyecto de pagos. Pulsa `⌘I` en macOS o `Ctrl+I` en Windows para saltar a una decisión pendiente en cualquier proyecto.",
        "La bandeja de entrada también reúne sugerencias de traspaso. Confirma un traspaso de solo lectura a Antigravity para que revise descuentos negativos y caducidad de cupones en el código actualizado de pagos."
      ],
      [
        "Mesa redonda y lluvia de ideas",
        "De la conversación al encargo en un clic.",
        "Invita a dos o más agentes con `/council` o `/brainstorm`. Debaten en paralelo sin modificar el código. La mesa redonda ayuda a tomar una decisión y la lluvia de ideas sirve para explorar otras posibilidades.",
        "Bandy registra quién propuso cada idea y actualiza el resumen. Con un clic puedes pasar la conclusión al agente que se encargará de implementarla."
      ],
      [
        "Cuotas y alternativas",
        "Consulta qué agentes tienen capacidad disponible.",
        "Abre **Resumen de cuota** para actualizar a la vez las cuotas de tus suscripciones. Los servicios con más capacidad disponible aparecen primero.",
        "Define un orden de agentes de reserva para cada proyecto. Si un proveedor devuelve HTTP `429` durante una tarea, Bandy puede cambiar al siguiente agente automáticamente o con un clic."
      ]
    ],
    "faq": "Conoce Bandy en siete preguntas",
    "disclosure": "Bandy se ejecuta localmente. Los modelos en la nube siguen requiriendo conexión a internet y se aplican las tarifas de tu proveedor de IA.",
    "questions": [
      [
        "¿Qué es Bandy?",
        "Bandy es una aplicación de escritorio para trabajar con múltiples agentes de programación en un solo chat de proyecto. Admite más de 20 herramientas, incluidas Codex, Claude Code y Antigravity. Puedes pedir a un agente que escriba código y a otro que lo revise."
      ],
      [
        "¿Tengo que volver a configurar mis proyectos?",
        "Por lo general, no. Inicia sesión primero en tus herramientas de programación. Luego abre Bandy, selecciona proyectos de tu historial local de sesiones y crea un grupo para cada uno con un clic. Si falta un proyecto, elige su carpeta directamente."
      ],
      [
        "¿Cómo reduce Bandy el cambio constante entre terminales?",
        "Bandy pasa los comentarios de revisión directamente al agente que escribió el código. En un Ciclo revisión-corrección, Antigravity revisa un parche, Codex lo corrige y Bandy se lo devuelve a Antigravity para una nueva revisión. También puedes pedir a ambos agentes que aborden la misma tarea por separado y elegir qué versión fusionar."
      ],
      [
        "¿Puedo deshacer cambios si un agente rompe mi código?",
        "En tareas con punto de control Git, abre la vista previa de reversión. Muestra qué archivos pueden restaurarse y qué ediciones locales están protegidas. Revisa la lista antes de confirmar.",
        "Puedes empezar con una revisión de solo lectura o pedir un plan. En las herramientas con aprobación interactiva, el ajuste inicial es **Autónomo**. También puedes elegir Revisión estricta, Equilibrado o Automático total. Las demás herramientas aplican sus propias reglas en el modo Equilibrado."
      ],
      [
        "¿Dónde encuentro las aprobaciones pendientes de todos los proyectos?",
        "Abre la Bandeja de entrada para ver solicitudes de aprobación y sugerencias de traspaso de todos tus proyectos. Pulsa `⌘I` en macOS o `Ctrl+I` en Windows para saltar a una solicitud pendiente."
      ],
      [
        "¿Necesito una cuenta de Bandy o una suscripción adicional?",
        "No. Bandy es gratis para siempre, no requiere inicio de sesión y no cobra comisiones. Sigue usando tus suscripciones de IA o claves API existentes. Algunas herramientas pueden pedir su propio inicio de sesión. Siguen aplicándose los precios y límites de tu proveedor."
      ],
      [
        "¿Pueden salir de mi equipo el código o las claves de API?",
        "Al usar un modelo en la nube, tu herramienta puede enviar instrucciones, imágenes adjuntas y fragmentos de código al proveedor. Si usas una clave de API, la herramienta la utiliza para autenticarse en el servicio que has configurado.",
        "Bandy gestiona proyectos y tareas localmente. Guarda chats y resultados de tareas en una base de datos SQLite local y mantiene los archivos específicos del proyecto en `.agent-hub/`."
      ]
    ],
    "roadmap": "En la hoja de ruta",
    "plan": [
      [
        "v0.2 · Publicada",
        "Debates y cuotas",
        "Compara las propuestas de varios agentes, comprueba la cuota disponible y cambia de agente si alcanzas el límite de solicitudes."
      ],
      [
        "v0.3 · Publicada",
        "Imágenes en el chat y la revisión",
        "Pega, arrastra o selecciona hasta cinco imágenes por mensaje. Los agentes compatibles pueden consultar las originales al revisar y corregir el código. Las respuestas largas también son más fáciles de leer."
      ],
      [
        "v0.4",
        "Memoria compartida y seguimiento en segundo plano",
        "Guarda decisiones del proyecto, pon al día al siguiente agente y, si lo deseas, recibe borradores preparados en segundo plano."
      ],
      [
        "v0.5",
        "Vista previa y aprobaciones",
        "Selecciona un elemento de la página para pedir cambios. Recibe alertas y aprueba tareas en Feishu, DingTalk, Slack o Telegram."
      ],
      [
        "v0.6",
        "CLI y MCP",
        "Busca en la memoria del proyecto, revisa Diffs y traspasa tareas desde un terminal o un cliente MCP."
      ],
      [
        "v0.7 – v1.0",
        "Acceso móvil, SSH y Linux",
        "Empareja tu teléfono con un código QR para ver la salida en vivo, aprobar acciones y asignar tareas. Ejecuta tareas en un equipo remoto por SSH y revisa los cambios localmente. Instala Bandy en Linux."
      ]
    ],
    "releasesLink": "Versiones",
    "issuesLink": "Incidencias",
    "discussionsLink": "Debates"
  },
  "fr-FR": {
    "supportLink": "Aide et assistance",
    "pageTitle": "Bandy · Plus de 20 agents de programmation réunis dans un chat",
    "brand": "Bandy",
    "nav": "Navigation principale",
    "language": "Langue",
    "skip": "Aller au contenu",
    "demo": "Démo",
    "workflows": "Fonctions",
    "questionsNav": "FAQ",
    "planNav": "Feuille de route",
    "coming": "Bêta en préparation",
    "released": "Bêta disponible",
    "testOnly": "Version de test",
    "risk": "Les deux versions Mac sont signées avec un Developer ID et notariées par Apple. Le fichier EXE Windows n’est pas signé et peut déclencher une alerte SmartScreen. Les tests sur Mac Intel et PC Windows restent à faire. Si le système bloque l’installation, arrêtez-la.",
    "notes": "Notes de version",
    "arm": "Puce Apple",
    "terminal": "Terminal macOS",
    "watchBeta": "Voir la démo",
    "statusNote": "Local · Sans compte · Gratuit à vie",
    "headline": [
      "À l’ère des agents IA,",
      "Bandy suffit."
    ],
    "sub": "Réunissez plus de 20 agents de programmation, dont Codex, Claude Code et Antigravity, dans la discussion d’un projet. Collez une capture d’écran et demandez à un agent qui sait lire les images de repérer le problème.",
    "watch": "Voir la démo de 1:46",
    "progress": "Statut bêta",
    "support": "macOS 13 ou plus récent (puce Apple et Intel) · Windows x64 · Linux prévu pour la v1.0",
    "player": "Ouvrir le lecteur",
    "tour": "Présentation",
    "chapters": "Chapitres de la démo",
    "flowHeading": "Travailler avec Bandy",
    "star": "À voir",
    "jump": "Lire ce chapitre",
    "zoom": "Agrandir la capture",
    "close": "Fermer l'aperçu",
    "ecosystem": "Compatible avec plus de 20 agents de programmation",
    "tools": [
      "Outils internationaux",
      "Outils chinois",
      "Autres connexions"
    ],
    "request": "Demander la prise en charge d’un autre outil en ligne de commande",
    "credit": "Crédits d'icônes et licences",
    "planning": "Le programme peut évoluer. Les fonctionnalités et les dates confirmées figurent dans les publications GitHub.",
    "closing": "Local. Gratuit à vie. Sans compte Bandy.",
    "byos": "Utilisez vos abonnements IA existants. Bandy ne prend aucune commission.",
    "repo": "Voir sur GitHub",
    "discuss": "Rejoindre la discussion",
    "feedback": "Signaler un problème",
    "privacy": "Sécurité et confidentialité",
    "downloads": "Télécharger les installeurs",
    "mirror": "Miroir de téléchargement",
    "check": "Vérifier le SHA-256",
    "instructions": "Dans le dossier des téléchargements, lancez la commande adaptée à votre système et à votre processeur. Comparez le résultat à la ligne du même fichier dans SHA256SUMS.txt. Le contrôle ne suffit pas à identifier l’éditeur. Si les valeurs diffèrent ou si la provenance est incertaine, arrêtez l’installation.",
    "copy": "Copier la commande",
    "copied": "Copié",
    "select": "Sélectionné. Copiez manuellement.",
    "media": {
      "poster": "./media/bandy-en.png",
      "agents": "./media/agents-en.jpg",
      "video": "./demo/bandy-en.mp4",
      "captions": "./demo/fr.vtt",
      "track": "fr",
      "player": "./demo/fr.html",
      "readme": "README.fr.md"
    },
    "heading": "À l’ère des agents IA, Bandy suffit.",
    "promise": "Bandy fonctionne en local, sans compte et gratuitement, sans limite de durée. Gardez votre abonnement à l’IA. Bandy ne prélève aucune commission.",
    "license": "Vous pouvez utiliser l'application de bureau Bandy gratuitement sur votre ordinateur, y compris à des fins commerciales. Les services d'IA tiers fixent leurs propres tarifs et limites d'utilisation.",
    "shotAlt": "Interface anglaise de Bandy affichant les branches, les fichiers modifiés, View Diff et Adopt Solution pour deux propositions en parallèle",
    "agentsAlt": "Bandy fonctionne avec 20+ agents de code IA, dont Codex, Claude Code, Antigravity, Qwen Code et Kimi Code",
    "features": [
      [
        "Importer les projets",
        "Un clic pour créer une discussion par projet local.",
        "Bandy retrouve les projets dans l’historique local des outils compatibles et présélectionne tous ceux qui peuvent être importés. Vérifiez la sélection et lancez l’importation. Chaque projet a sa propre discussion.",
        "Choisissez les agents de chaque groupe et ouvrez un nouveau fil pour chaque tâche. Vous pouvez aussi ouvrir directement un projet depuis un dossier local."
      ],
      [
        "Revoir et corriger",
        "Les correctifs repartent automatiquement en revue.",
        "Pourquoi un coupon a-t-il transformé une commande de ¥100 en facture de ¥110 ? Donnez un accès en lecture seule à Antigravity pour relire le code et confiez les correctifs à Codex. Ils travaillent dans **un même Worktree Git isolé**.",
        "Antigravity repère une borne inférieure manquante sur le taux de remise. Codex fixe le minimum à zéro et ajoute un test de régression. Les huit tests passent. Bandy renvoie le correctif à Antigravity pour relecture. Vous vérifiez le Diff et fusionnez le correctif. La commande reste à ¥100."
      ],
      [
        "Comparer en parallèle",
        "Un prompt. Deux solutions.",
        "Mentionnez `@Codex` et `@Antigravity` dans un même message. Chaque agent dispose de **son propre Worktree Git**, afin que les deux puissent modifier le même fichier en parallèle.",
        "Dans l'exemple du coupon, les deux versions passent leurs propres tests. Essayez une remise de −10 % sur la même commande de 100 ¥. Une version facture 100 ¥ et l’autre 110 ¥. Cliquez sur **Voir le Diff** sur chaque proposition pour comprendre pourquoi, puis sur **Adopter la solution** pour fusionner votre choix."
      ],
      [
        "Annoter une ligne",
        "Épinglez un commentaire. Obtenez un correctif.",
        "Laissez une note sur la ligne à modifier. Bandy envoie le nom du fichier, le numéro de ligne et le Diff environnant à l'agent qui a écrit le code.",
        "Demandez à Codex de réduire le délai par défaut de 30 secondes à 10 et de tester le moment exact où un coupon expire. Après avoir accepté le correctif, nettoyez les Worktrees temporaires. Un aperçu de restauration indique quels fichiers peuvent être restaurés et quelles modifications locales sont protégées."
      ],
      [
        "Valider et déléguer",
        "Vous validez les plans et les relais.",
        "Demandez un plan à Codex pour améliorer la page de statut puis revenez au projet de paiement. Appuyez sur `⌘I` sur macOS ou `Ctrl+I` sur Windows pour accéder directement à une décision en attente parmi tous vos projets.",
        "La boîte de réception rassemble aussi les suggestions de relais. Confirmez un relais en lecture seule vers Antigravity afin qu'il vérifie les remises négatives et l'expiration des coupons dans le code révisé."
      ],
      [
        "Table ronde et idées",
        "Passez du débat à la réalisation en un clic.",
        "Avec `/council` ou `/brainstorm`, invitez au moins deux agents à réfléchir en parallèle, sans modifier le code. La table ronde aide à prendre une décision, le remue-méninges à explorer des pistes.",
        "Bandy indique qui a proposé chaque idée et actualise la synthèse. Confiez ensuite la solution retenue à un agent en un clic."
      ],
      [
        "Quotas et relais",
        "Repérez les agents qui ont encore de la marge.",
        "Ouvrez **Aperçu des quotas** pour actualiser en une fois les quotas de vos abonnements. Les services ayant le plus de capacité disponible apparaissent en tête.",
        "Définissez un ordre de remplacement pour chaque projet. Si un fournisseur renvoie une erreur HTTP `429`, Bandy peut passer à l’agent suivant automatiquement ou sur un clic."
      ]
    ],
    "faq": "Découvrir Bandy en sept questions",
    "disclosure": "Bandy tourne en local. Les modèles cloud nécessitent toujours une connexion Internet et la tarification de votre fournisseur IA s'applique.",
    "questions": [
      [
        "Qu'est-ce que Bandy ?",
        "Bandy est une application de bureau pour collaborer avec plusieurs agents de code dans un seul chat de projet. Elle prend en charge plus de 20 outils, dont Codex, Claude Code et Antigravity. Vous pouvez demander à un agent d'écrire le code et à un autre de le relire."
      ],
      [
        "Dois-je reconfigurer tous mes projets ?",
        "En général, non. Connectez-vous d'abord à vos outils de code. Ouvrez ensuite Bandy, sélectionnez vos projets dans l'historique local des sessions et créez un groupe pour chacun en un clic. S'il manque un projet, choisissez directement son dossier."
      ],
      [
        "Comment Bandy réduit-il les allers-retours entre terminaux ?",
        "Bandy transmet directement vos commentaires de revue à l'agent auteur du code. Dans une boucle revue-correction, Antigravity relit un correctif, Codex le corrige et Bandy le renvoie à Antigravity pour une nouvelle vérification. Vous pouvez aussi confier la même tâche en parallèle aux deux agents et fusionner la version retenue."
      ],
      [
        "Puis-je annuler les changements si un agent casse mon code ?",
        "Pour les tâches disposant d'un point de contrôle Git, ouvrez l'aperçu de restauration. Il affiche quels fichiers peuvent être restaurés et quelles modifications locales sont protégées. Vérifiez la liste avant de confirmer.",
        "Vous pouvez d’abord demander une revue en lecture seule ou un plan. Les outils à validation interactive utilisent par défaut le mode **Autonome**. Vous pouvez aussi choisir Revue stricte, Équilibré ou Tout automatique. Les autres outils appliquent leurs propres règles en mode Équilibré."
      ],
      [
        "Où trouver les approbations en attente dans tous mes projets ?",
        "Ouvrez la boîte de réception pour voir les demandes d'approbation et les suggestions de relais de tous vos projets. Appuyez sur `⌘I` sur macOS ou `Ctrl+I` sur Windows pour sauter directement sur une demande en attente."
      ],
      [
        "Ai-je besoin d'un compte Bandy ou d'un abonnement supplémentaire ?",
        "Non. Bandy est gratuit à vie, ne demande aucune connexion et ne prend aucune commission. Continuez à utiliser vos abonnements IA ou clés API existants. Certains outils demandent leur propre connexion. Les tarifs et limites de votre fournisseur restent applicables."
      ],
      [
        "Mon code ou mes clés API peuvent-ils quitter mon ordinateur ?",
        "Avec un modèle en ligne, votre outil peut transmettre au fournisseur vos instructions, les images jointes et le code pertinent. Si vous utilisez une clé d’API, elle sert à authentifier l’outil auprès du service configuré.",
        "Bandy gère les projets et les tâches en local. Il enregistre les conversations et les résultats dans une base SQLite locale et conserve les fichiers propres au projet dans `.agent-hub/`."
      ]
    ],
    "roadmap": "Feuille de route",
    "plan": [
      [
        "v0.2 · Publiée",
        "Table ronde et quotas",
        "Comparez les idées de plusieurs agents, vérifiez les quotas restants et passez le relais en cas de limite de requêtes."
      ],
      [
        "v0.3 · Publiée",
        "Images et revue de code",
        "Collez, déposez ou sélectionnez jusqu’à cinq images par message. Les agents compatibles peuvent les consulter à nouveau pendant les revues et les corrections. Les longues réponses sont plus faciles à lire."
      ],
      [
        "v0.4",
        "Mémoire partagée et suivi en arrière-plan",
        "Conservez les décisions du projet et informez l’agent suivant des derniers changements. Vous pourrez aussi consulter les brouillons préparés en arrière-plan."
      ],
      [
        "v0.5",
        "Aperçu et approbations",
        "Sélectionnez un élément de page pour demander des modifications. Recevez des alertes et approuvez des tâches dans Feishu, DingTalk, Slack ou Telegram."
      ],
      [
        "v0.6",
        "CLI et MCP",
        "Recherchez dans la mémoire du projet, relisez les Diffs et passez le relais depuis un terminal ou un client MCP."
      ],
      [
        "v0.7 – v1.0",
        "Accès mobile, SSH et Linux",
        "Appairez votre téléphone par QR code pour suivre la sortie en direct, approuver des actions et assigner des tâches. Exécutez des tâches sur une machine distante via SSH et relisez les changements en local. Installez Bandy sur Linux."
      ]
    ],
    "releasesLink": "Versions",
    "issuesLink": "Problèmes",
    "discussionsLink": "Discussions"
  },
  "pt-BR": {
    "supportLink": "Ajuda e suporte",
    "pageTitle": "Bandy · Um único chat de projeto para 20+ agentes de código",
    "brand": "Bandy",
    "nav": "Navegação principal",
    "language": "Idioma",
    "skip": "Ir para o conteúdo",
    "demo": "Demo",
    "workflows": "Fluxos",
    "questionsNav": "FAQ",
    "planNav": "Planos",
    "coming": "Beta em preparação",
    "released": "Beta disponível",
    "testOnly": "Apenas para testes",
    "risk": "As duas versões para Mac têm assinatura Developer ID e foram notarizadas pela Apple. O EXE para Windows não é assinado e pode acionar o SmartScreen. Ainda não testamos em Macs com Intel nem em computadores com Windows. Se o sistema bloquear a instalação, interrompa o processo.",
    "notes": "Notas da versão",
    "arm": "Chip da Apple",
    "terminal": "Terminal do macOS",
    "watchBeta": "Ver demo",
    "statusNote": "Local · Sem login · Grátis para sempre",
    "headline": [
      "Na era dos agentes de IA,",
      "basta o Bandy."
    ],
    "sub": "Reúna mais de 20 agentes de programação, como Codex, Claude Code e Antigravity, em uma conversa por projeto. Cole uma captura de tela e peça a um agente compatível com imagens que encontre o problema.",
    "watch": "Assistir à demo de 1:46",
    "progress": "Status da beta",
    "support": "macOS 13 ou posterior (chip da Apple e Intel) · Windows x64 · Linux previsto para a v1.0",
    "player": "Abrir player",
    "tour": "Tour pelo produto",
    "chapters": "Capítulos da demo",
    "flowHeading": "Como trabalhar com o Bandy",
    "star": "Dica",
    "jump": "Reproduzir este capítulo",
    "zoom": "Ampliar captura de tela",
    "close": "Fechar visualização",
    "ecosystem": "Compatível com mais de 20 agentes de programação",
    "tools": [
      "Ferramentas globais",
      "Ferramentas da China",
      "Conexões adicionais"
    ],
    "request": "Solicitar suporte para outra CLI",
    "credit": "Créditos de ícones e licenças",
    "planning": "Os planos podem mudar. Consulte as versões no GitHub para confirmar recursos e datas.",
    "closing": "Local. Grátis para sempre. Sem conta Bandy.",
    "byos": "Use suas assinaturas de IA existentes. O Bandy não cobra comissão.",
    "repo": "Ver no GitHub",
    "discuss": "Participar da discussão",
    "feedback": "Relatar um problema",
    "privacy": "Segurança e privacidade",
    "downloads": "Baixar instaladores",
    "mirror": "Espelho de download",
    "check": "Como verificar o SHA-256",
    "instructions": "Na pasta de downloads, execute o comando para seu sistema e processador. Compare o resultado com o valor do mesmo arquivo em SHA256SUMS.txt. O código de verificação por si só não identifica o distribuidor. Se os valores não coincidirem ou a origem for incerta, interrompa a instalação.",
    "copy": "Copiar comando",
    "copied": "Copiado",
    "select": "Selecionado. Copie manualmente.",
    "media": {
      "poster": "./media/bandy-en.png",
      "agents": "./media/agents-en.jpg",
      "video": "./demo/bandy-en.mp4",
      "captions": "./demo/pt-BR.vtt",
      "track": "pt-BR",
      "player": "./demo/pt-BR.html",
      "readme": "README.pt-BR.md"
    },
    "heading": "Na era dos agentes de IA, basta o Bandy.",
    "promise": "Roda no seu computador, sem login e grátis para sempre. Continue usando sua assinatura de IA. O Bandy não cobra comissão.",
    "license": "Você pode usar o app desktop do Bandy gratuitamente no seu computador, inclusive para trabalho comercial. Serviços de IA de terceiros definem seus próprios preços e limites de uso.",
    "shotAlt": "Interface do Bandy exibindo branches, arquivos alterados, Ver Diff e Adotar solução para duas propostas paralelas",
    "agentsAlt": "O Bandy funciona com 20+ agentes de código de IA, incluindo Codex, Claude Code, Antigravity, Qwen Code e Kimi Code",
    "features": [
      [
        "Importar projetos",
        "Crie uma conversa para cada projeto local com um clique.",
        "O Bandy procura projetos no histórico local das ferramentas compatíveis e seleciona todos os que podem ser importados. Confira a seleção e importe tudo de uma vez. Cada projeto ganha uma conversa própria.",
        "Escolha os agentes de cada grupo e inicie um novo tópico para cada tarefa. Você também pode abrir um projeto diretamente a partir de uma pasta local."
      ],
      [
        "Revisar e corrigir",
        "Correções voltam para revisão automaticamente.",
        "Por que um cupom transformou um pedido de ¥100 em uma conta de ¥110? Dê ao Antigravity acesso somente leitura para revisar o código e atribua as correções ao Codex. Eles trabalham em **um Git Worktree isolado compartilhado**.",
        "O Antigravity identifica a falta de limite inferior na taxa de desconto. O Codex define o mínimo como zero e adiciona um teste de regressão. Todos os oito testes passam. O Bandy envia a correção de volta ao Antigravity para nova revisão. Você confere o Diff e faz merge do patch. O pedido permanece em ¥100."
      ],
      [
        "Comparar em paralelo",
        "Um prompt. Duas soluções.",
        "Mencione `@Codex` e `@Antigravity` em uma única mensagem. Cada agente recebe **seu próprio Git Worktree**, permitindo que ambos editem o mesmo arquivo em paralelo.",
        "No exemplo do cupom, ambas as versões passam nos próprios testes. Teste um desconto de −10% no mesmo pedido de ¥100. Uma versão cobra ¥100 e a outra cobra ¥110. Selecione **Ver Diff** em cada proposta para ver o motivo e depois clique em **Adotar solução** para fazer merge da sua escolha."
      ],
      [
        "Comentar por linha",
        "Fixe um comentário. Receba uma correção.",
        "Deixe uma nota na linha que deseja alterar. O Bandy envia o nome do arquivo, o número da linha e o Diff ao redor para o agente que escreveu o código.",
        "Peça ao Codex para reduzir o tempo limite padrão de 30 para 10 segundos e testar o momento exato de expiração de um cupom. Após aceitar o patch, você pode limpar os Worktrees temporários. Uma prévia de reversão mostra quais arquivos podem ser restaurados e quais edições locais estão protegidas."
      ],
      [
        "Aprovar e delegar",
        "Você aprova planos e repasses.",
        "Peça ao Codex um plano para melhorar a página de status e volte ao projeto de checkout. Pressione `⌘I` no macOS ou `Ctrl+I` no Windows para ir direto a uma decisão pendente entre projetos.",
        "A Caixa de entrada também reúne sugestões de repasse. Confirme um repasse somente leitura para o Antigravity verificar descontos negativos e expiração de cupons no código de checkout revisado."
      ],
      [
        "Mesa-redonda e ideias",
        "Da discussão à execução com um clique.",
        "Use `/council` ou `/brainstorm` para convidar dois ou mais agentes. Eles discutem em paralelo sem alterar o código. Use a mesa-redonda para chegar a uma decisão e o brainstorming para explorar ideias.",
        "O Bandy registra quem sugeriu cada ideia e atualiza o resumo da discussão. Com um clique, você pode enviar a conclusão ao agente que vai implementar a solução."
      ],
      [
        "Cotas e substituição",
        "Veja quais agentes ainda têm cota disponível.",
        "Abra **Resumo de cota** para atualizar de uma vez as cotas das suas assinaturas. Os serviços com mais capacidade disponível aparecem primeiro.",
        "Defina uma ordem de substituição por projeto. Se um provedor responder com HTTP `429` durante uma tarefa, o Bandy pode trocar de agente automaticamente ou com um clique."
      ]
    ],
    "faq": "Conheça o Bandy em sete perguntas",
    "disclosure": "O Bandy roda localmente. Modelos em nuvem ainda exigem conexão com a internet, e os preços do seu provedor de IA se aplicam.",
    "questions": [
      [
        "O que é o Bandy?",
        "O Bandy é um app desktop para trabalhar com vários agentes de código em um único chat de projeto. Ele suporta mais de 20 ferramentas, incluindo Codex, Claude Code e Antigravity. Você pode pedir a um agente para escrever código e a outro para revisar."
      ],
      [
        "Preciso configurar meus projetos novamente?",
        "Em geral, não. Faça login primeiro nas suas ferramentas de código. Depois abra o Bandy, selecione projetos do histórico local de sessões e crie um grupo para cada um com um clique. Se algum projeto não aparecer, escolha a pasta diretamente."
      ],
      [
        "Como o Bandy reduz a troca constante entre terminais?",
        "O Bandy envia comentários de revisão diretamente para o agente que escreveu o código. No Loop revisão-correção, o Antigravity revisa um patch, o Codex corrige e o Bandy devolve ao Antigravity para nova verificação. Você também pode pedir a ambos os agentes para resolverem a mesma tarefa de forma independente e escolher qual versão fazer merge."
      ],
      [
        "Posso desfazer alterações se um agente quebrar meu código?",
        "Para tarefas com um checkpoint Git, abra a prévia de reversão. Ela mostra quais arquivos podem ser restaurados e quais edições locais estão protegidas. Revise a lista antes de confirmar.",
        "Você pode começar com uma revisão somente para leitura ou pedir um plano. As ferramentas com aprovação interativa usam o modo **Autônomo** por padrão. Também é possível escolher Revisão rigorosa, Equilibrado ou Totalmente automático. As demais ferramentas seguem as próprias regras no modo Equilibrado."
      ],
      [
        "Onde encontro aprovações pendentes entre projetos?",
        "Abra a Caixa de entrada para ver solicitações de aprovação e sugestões de repasse de todos os seus projetos. Pressione `⌘I` no macOS ou `Ctrl+I` no Windows para ir direto a uma solicitação pendente."
      ],
      [
        "Preciso de uma conta Bandy ou de uma assinatura extra?",
        "Não. O Bandy é grátis para sempre, não exige login e não cobra comissão. Continue usando suas assinaturas de IA ou chaves de API existentes. Algumas ferramentas podem exigir login próprio. Os preços e limites de uso do seu provedor continuam valendo."
      ],
      [
        "Meu código ou minhas chaves de API podem sair do meu computador?",
        "Ao usar um modelo na nuvem, a ferramenta pode enviar instruções, imagens anexadas e trechos relevantes de código ao provedor. Se você usa uma chave de API, ela serve para a ferramenta se autenticar no serviço configurado.",
        "O Bandy gerencia projetos e tarefas localmente. Ele armazena conversas e resultados de tarefas em um banco SQLite local e mantém os arquivos específicos do projeto em `.agent-hub/`."
      ]
    ],
    "roadmap": "No roadmap",
    "plan": [
      [
        "v0.2 · Lançada",
        "Mesa-redonda e cotas",
        "Compare as propostas de vários agentes, confira suas cotas e troque de agente ao atingir o limite de solicitações."
      ],
      [
        "v0.3 · Lançada",
        "Imagens na conversa e na revisão",
        "Cole, arraste ou selecione até cinco imagens por mensagem. Agentes compatíveis podem consultar as imagens originais ao revisar e corrigir o código. As respostas longas também ficaram mais fáceis de ler."
      ],
      [
        "v0.4",
        "Memória compartilhada e monitoramento em segundo plano",
        "Registre as decisões do projeto, atualize o próximo agente sobre as mudanças recentes e, se quiser, receba rascunhos preparados em segundo plano."
      ],
      [
        "v0.5",
        "Prévia e aprovações",
        "Selecione um elemento da página para pedir edições. Receba alertas e aprove tarefas no Feishu, DingTalk, Slack ou Telegram."
      ],
      [
        "v0.6",
        "CLI e MCP",
        "Pesquise a memória do projeto, revise Diffs e repasse tarefas pelo terminal ou por um cliente MCP."
      ],
      [
        "v0.7 – v1.0",
        "Acesso pelo celular, SSH e Linux",
        "Pareie seu celular por QR code para acompanhar saídas ao vivo, aprovar ações e atribuir tarefas. Execute tarefas em uma máquina remota via SSH e revise alterações localmente. Instale o Bandy no Linux."
      ]
    ],
    "releasesLink": "Versões",
    "issuesLink": "Problemas",
    "discussionsLink": "Discussões"
  },
  "ru-RU": {
    "supportLink": "Помощь и поддержка",
    "pageTitle": "Bandy · Единый чат проекта для 20+ ИИ-агентов для кода",
    "brand": "Bandy",
    "nav": "Основная навигация",
    "language": "Язык",
    "skip": "Перейти к содержимому",
    "demo": "Демо",
    "workflows": "Возможности",
    "questionsNav": "Частые вопросы",
    "planNav": "Планы",
    "coming": "Бета готовится",
    "released": "Бета доступна",
    "testOnly": "Для тестирования",
    "risk": "Обе версии для Mac подписаны сертификатом Developer ID и прошли нотарификацию Apple. EXE для Windows не подписан, поэтому возможно предупреждение SmartScreen. На Mac с Intel и на компьютерах с Windows приложение пока не проверяли. Если система блокирует установку, остановитесь.",
    "notes": "О версии",
    "arm": "Чип Apple",
    "terminal": "Терминал macOS",
    "watchBeta": "Смотреть демо",
    "statusNote": "Локально · Без входа · Бесплатно навсегда",
    "headline": [
      "Много ИИ-агентов.",
      "Достаточно Bandy."
    ],
    "sub": "Соберите в чате проекта более 20 помощников для работы с кодом, включая Codex, Claude Code и Antigravity. Вставьте снимок экрана и попросите агента с поддержкой изображений найти ошибку.",
    "watch": "Смотреть демо (1:46)",
    "progress": "Статус беты",
    "support": "macOS 13 и новее (чип Apple или Intel) · Windows x64 · Linux запланирован для v1.0",
    "player": "Открыть плеер",
    "tour": "Обзор продукта",
    "chapters": "Разделы демо",
    "flowHeading": "Как работать с Bandy",
    "star": "Совет",
    "jump": "Воспроизвести раздел",
    "zoom": "Увеличить скриншот",
    "close": "Закрыть просмотр",
    "ecosystem": "Работает с 20+ ИИ-агентами для кода",
    "tools": [
      "Глобальные инструменты",
      "Инструменты из Китая",
      "Дополнительные подключения"
    ],
    "request": "Запросить поддержку другого CLI",
    "credit": "Авторы иконок и лицензии",
    "planning": "Планы могут измениться. Подтверждённые функции и даты смотрите в разделе релизов на GitHub.",
    "closing": "Локально. Бесплатно навсегда. Без аккаунта Bandy.",
    "byos": "Используйте свои существующие ИИ-подписки. Bandy не берет комиссию.",
    "repo": "Открыть на GitHub",
    "discuss": "Обсудить на GitHub",
    "feedback": "Сообщить о проблеме",
    "privacy": "Безопасность и конфиденциальность",
    "downloads": "Скачать установщики",
    "mirror": "Зеркало загрузки",
    "check": "Как проверить SHA-256",
    "instructions": "В папке загрузок выполните команду для вашей системы и процессора. Сравните результат со значением для того же файла в SHA256SUMS.txt. Сама по себе контрольная сумма не подтверждает издателя. Если значения различаются или источник вызывает сомнения, прекратите установку.",
    "copy": "Копировать команду",
    "copied": "Скопировано",
    "select": "Выделено. Скопируйте вручную.",
    "media": {
      "poster": "./media/bandy-en.png",
      "agents": "./media/agents-en.jpg",
      "video": "./demo/bandy-en.mp4",
      "captions": "./demo/ru.vtt",
      "track": "ru",
      "player": "./demo/ru.html",
      "readme": "README.ru.md"
    },
    "heading": "Много ИИ-агентов. Достаточно Bandy.",
    "promise": "Работает локально, без регистрации и всегда бесплатно. Пользуйтесь своей подпиской на ИИ. Bandy не берёт комиссию.",
    "license": "Вы можете бесплатно использовать настольное приложение Bandy на своем компьютере, в том числе в коммерческих целях. Сторонние ИИ-сервисы устанавливают собственные тарифы и лимиты.",
    "shotAlt": "Интерфейс Bandy с отображением веток, измененных файлов, кнопок «Показать Diff» и «Принять решение» для двух параллельных вариантов",
    "agentsAlt": "Bandy работает с более чем 20 ИИ-агентами для кода, включая Codex, Claude Code, Antigravity, Qwen Code и Kimi Code",
    "features": [
      [
        "Импорт проектов",
        "Один щелчок создаёт отдельный чат для каждого локального проекта.",
        "Bandy ищет проекты в локальной истории сеансов поддерживаемых инструментов. По умолчанию выбраны все проекты, доступные для импорта. Проверьте список и импортируйте их одной кнопкой.",
        "Выберите агентов для каждой группы и открывайте отдельную ветку диалога для каждой задачи. Проект также можно открыть напрямую из локальной папки."
      ],
      [
        "Проверка и правка",
        "Исправления автоматически возвращаются на проверку.",
        "Почему купон превратил заказ на ¥100 в счет на ¥110? Выдайте Antigravity доступ «Только чтение» для проверки кода, а исправление назначьте Codex. Они работают в **одном общем изолированном Git Worktree**.",
        "Antigravity замечает, что для скидки не задана нижняя граница. Codex задает минимум равным нулю и добавляет регрессионный тест. Все восемь тестов проходят. Bandy возвращает исправление в Antigravity для повторной проверки. Вы просматриваете Diff и сливаете патч. Заказ остается на уровне ¥100."
      ],
      [
        "Сравнение решений",
        "Один запрос. Два решения.",
        "Упомяните `@Codex` и `@Antigravity` в одном сообщении. Каждый агент получает **собственный Git Worktree**, поэтому оба могут одновременно редактировать один и тот же файл.",
        "В примере с купоном обе версии проходят собственные тесты. Попробуйте применить скидку −10% к тому же заказу на 100 ¥. В одной версии итог составит 100 ¥, в другой — 110 ¥. Нажмите **Показать Diff** у каждого предложения, чтобы увидеть причину, а затем **Принять решение**, чтобы влить выбранный вариант."
      ],
      [
        "Комментарии к строкам",
        "Закрепите комментарий. Получите исправление.",
        "Оставьте заметку прямо на строке, которую нужно изменить. Bandy передаст имя файла, номер строки и окружающий Diff агенту, написавшему этот код.",
        "Попросите Codex сократить таймаут по умолчанию с 30 секунд до 10 и проверить точный момент истечения срока действия купона. После принятия патча временные Worktree можно очистить. Предпросмотр отката покажет, какие файлы можно восстановить, а какие локальные правки защищены."
      ],
      [
        "Согласование и передача",
        "Вы утверждаете планы и передачи.",
        "Попросите Codex составить план улучшения страницы статуса и вернитесь к проекту оплаты. Нажмите `⌘I` на macOS или `Ctrl+I` на Windows, чтобы перейти к ожидающему решению в любом проекте.",
        "Во «Входящих» также собираются предложения по передаче задач. Подтвердите передачу в режиме «Только чтение» для Antigravity, чтобы он проверил отрицательные скидки и истечение купонов в обновленном коде оплаты."
      ],
      [
        "Круглый стол и идеи",
        "Обсудите варианты и передайте решение в работу.",
        "Пригласите двух или более агентов командой `/council` или `/brainstorm`. Они обсуждают задачу параллельно, не меняя код. Круглый стол помогает принять решение, а мозговой штурм — найти новые идеи.",
        "Bandy отмечает авторов идей и обновляет сводку по ходу обсуждения. Передайте итог выбранному исполнителю одним нажатием."
      ],
      [
        "Квоты и замена агента",
        "Проверьте, у каких агентов остался запас запросов.",
        "Откройте **Обзор квот**, чтобы обновить данные по всем подпискам сразу. Сначала появятся сервисы с наибольшим остатком квоты.",
        "Задайте для проекта порядок замены агентов. Если во время работы сервис вернёт HTTP `429`, Bandy может переключиться на следующего агента автоматически или по вашему нажатию."
      ]
    ],
    "faq": "Знакомство с Bandy в семи вопросах",
    "disclosure": "Bandy работает локально. Облачным моделям по-прежнему требуется подключение к интернету, и применяются тарифы вашего ИИ-провайдера.",
    "questions": [
      [
        "Что такое Bandy?",
        "Bandy — это настольное приложение для работы с несколькими ИИ-агентами в одном чате проекта. Оно поддерживает более 20 инструментов, включая Codex, Claude Code и Antigravity. Вы можете поручить одному агенту написать код, а другому — проверить его."
      ],
      [
        "Нужно ли настраивать проекты заново?",
        "Обычно нет. Сначала войдите в ваши инструменты разработки. Затем откройте Bandy, выберите проекты из локальной истории сессий и создайте группу для каждого одним кликом. Если нужного проекта нет в списке, просто укажите его папку вручную."
      ],
      [
        "Как Bandy сокращает переключения между терминалами?",
        "Bandy передает комментарии проверки напрямую агенту, написавшему код. В режиме «Цикл проверки и правки» Antigravity проверяет патч, Codex вносит правки, а Bandy снова отправляет результат на проверку в Antigravity. Также можно поручить обоим агентам одну задачу независимо друг от друга и выбрать лучший вариант для слияния."
      ],
      [
        "Можно ли отменить изменения, если агент сломал код?",
        "Для задач с Git-контрольной точкой откройте предпросмотр отката. Он покажет, какие файлы можно восстановить, а какие локальные правки защищены. Просмотрите список перед подтверждением.",
        "Сначала можно попросить агента только проверить код или составить план. Для инструментов с интерактивным согласованием по умолчанию выбран режим **Автономный**. Доступны также режимы «Строгая проверка», «Сбалансированный» и «Полный автомат». Остальные инструменты в сбалансированном режиме применяют свои правила согласования."
      ],
      [
        "Где найти ожидающие одобрения по всем проектам?",
        "Откройте «Входящие», чтобы увидеть запросы на одобрение и предложения передачи задач из всех ваших проектов. Нажмите `⌘I` на macOS или `Ctrl+I` на Windows для быстрого перехода к ожидающему запросу."
      ],
      [
        "Нужен ли аккаунт Bandy или дополнительная подписка?",
        "Нет. Bandy бесплатен навсегда, не требует входа и не берет комиссию. Продолжайте использовать существующие ИИ-подписки или API-ключи. Отдельные инструменты могут требовать собственный вход. Тарифы и лимиты вашего провайдера остаются в силе."
      ],
      [
        "Могут ли мой код или API-ключи покинуть компьютер?",
        "При работе с облачной моделью инструмент может передавать провайдеру запросы, прикреплённые изображения и фрагменты кода. Если вы используете ключ API, инструмент с его помощью проходит авторизацию в выбранном сервисе.",
        "Bandy управляет проектами и задачами локально. Чаты и результаты задач хранятся в локальной базе SQLite, а файлы конкретного проекта — в папке `.agent-hub/`."
      ]
    ],
    "roadmap": "В дорожной карте",
    "plan": [
      [
        "v0.2 · Выпущена",
        "Круглый стол и квоты",
        "Сравнивайте предложения агентов, следите за остатком квот и меняйте исполнителя при ограничении запросов."
      ],
      [
        "v0.3 · Выпущена",
        "Изображения в чате и при проверке кода",
        "Вставьте, перетащите или выберите до пяти изображений для одного сообщения. Агенты с поддержкой изображений могут обращаться к оригиналам при проверке и исправлении кода. Длинные ответы стало удобнее читать."
      ],
      [
        "v0.4",
        "Общая память и фоновое наблюдение",
        "Сохраняйте решения по проекту и передавайте сведения об изменениях следующему агенту. При желании можно будет получать черновики, подготовленные в фоне."
      ],
      [
        "v0.5",
        "Предпросмотр и одобрения",
        "Выбирайте элемент на странице, чтобы запросить правку. Получайте уведомления и одобряйте задачи в Feishu, DingTalk, Slack или Telegram."
      ],
      [
        "v0.6",
        "CLI и MCP",
        "Ищите по памяти проекта, просматривайте Diff и передавайте задачи из терминала или MCP-клиента."
      ],
      [
        "v0.7 – v1.0",
        "Мобильный доступ, SSH и Linux",
        "Привяжите телефон по QR-коду, чтобы следить за выводом в реальном времени, одобрять действия и назначать задачи. Запускайте задачи на удаленной машине по SSH и проверяйте изменения локально. Устанавливайте Bandy на Linux."
      ]
    ],
    "releasesLink": "Релизы",
    "issuesLink": "Задачи",
    "discussionsLink": "Обсуждения"
  }
};

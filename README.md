**简体中文** · [繁體中文](./README.zh-TW.md) · [English](./README.en.md) · [日本語](./README.ja.md)

# 多Agent时代，一个Bandy就够了

**纯本地运行，免登录永久免费，直接复用你自己的 AI 订阅，不收任何抽成**

**[▶ 观看产品演示（1 分 46 秒）](https://bandyagents.github.io/bandy/demo/)**<br>
[官网](https://bandyagents.github.io/bandy/?lang=zh-CN) · [下载未签名公测版](#开始使用) · [使用交流](https://github.com/BandyAgents/bandy/discussions) · [反馈问题](https://github.com/BandyAgents/bandy/issues/new/choose)

[![班底 Bandy 支持 20 多款 AI 编程助手，包括 Codex、Claude Code、Antigravity、Qwen Code 和 Kimi Code](./assets/agents-zh-CN.jpg)](https://bandyagents.github.io/bandy/demo/)

班底 Bandy 把 Codex、Claude Code、Antigravity 等 20 多款 AI 编程助手放进同一个项目群。你可以让它们分工审代码，也可以让它们各写一版，再挑出最合适的方案。

[查看支持的 20 多款编程助手](https://bandyagents.github.io/bandy/?lang=zh-CN#agents)

<br>

## 功能简介

### 01 项目导入

<img align="right" src="./assets/chapter-import.png" width="120" alt="三个本地项目分别建群" />

**三个项目，一键建群**

Bandy 从本机会话记录里找出你做过的项目。比如勾选结算服务、状态页和命令行工具，点一次导入，就能分别建好三个项目群。

每个群都能单独选助手、开新会话。新项目也可以直接选择本地文件夹。

### 02 审修闭环

<img align="right" src="./assets/chapter-review.png" width="120" alt="Antigravity 与 Codex 轮流审核和修改" />

**自动返工，改完再审**

100 元的订单，用券后反而要付 110 元。让 Antigravity 只读审核，Codex 负责修改。两位助手共用**同一份隔离的 Git 工作树**。

Antigravity 发现折扣率只设了上限。Codex 把下限设为 0，补上回归测试。8 项测试通过后，Bandy 自动请 Antigravity 复审。你看过最终改动再合并，订单实付回到 100 元。

### 03 并行赛马

<img align="right" src="./assets/chapter-parallel.png" width="120" alt="同一条需求分给两位助手，分别实现" />

**一个需求，两套方案**

想比较不同的写法？在一条消息里同时 `@Codex` 和 `@Antigravity`。Bandy 给每位助手分配**独立的 Git 工作树**，两边可以同时修改同一个文件。

两份实现都通过了各自的测试，但给同一笔订单传入 −10% 的折扣率，一版收 100 元，另一版收 110 元。点「查看 Diff」找出差异，再点「采纳此方案」合并选中的版本。

### 04 行内批注

<img align="right" src="./assets/chapter-inline.png" width="120" alt="在超时设置的代码行上批注，把 30000 毫秒改成 10000 毫秒" />

**带着行号，发回修改**

在代码旁写下「把默认超时从 30 秒改为 10 秒，再补一条优惠券恰好到期时的测试」。Bandy 会把批注、文件名、行号和附近的代码差异一起发回给 Codex。

检查修改后，采纳方案并清理临时工作树。需要撤回时，先看回滚预览，确认哪些文件能恢复、哪些本地改动会受保护。

### 05 审批与交接

<img align="right" src="./assets/chapter-handoff.png" width="120" alt="收件箱汇总待批准的计划与交接建议" />

**跨项目待办，由你确认**

让 Codex 先给状态页出方案，你可以接着看结算项目的代码。在 Mac 上按 `⌘I`，Windows 上按 `Ctrl+I`，就能跳到等你批准的计划。

「待我处理」也会列出交接建议。你确认后，Antigravity 就能以只读方式复核结算代码，检查负折扣和优惠券到期时的处理。

<br>

## 开始使用

**[v0.1.0-beta.1](https://github.com/BandyAgents/bandy/releases/tag/v0.1.0-beta.1) · 未签名预发布版，仅供测试。** Mac 应用仅有临时签名，未经 Developer ID 发行签名和 Apple 公证。Windows 安装包没有 Authenticode 签名。请使用独立测试环境，若系统拦截、来源存疑或校验不符，请停止安装。

| 平台 | 下载安装包 | 验证范围 |
| --- | --- | --- |
| macOS 13+ · Apple 芯片 | [Bandy-0.1.0-beta.1-mac-arm64.dmg](https://github.com/BandyAgents/bandy/releases/download/v0.1.0-beta.1/Bandy-0.1.0-beta.1-mac-arm64.dmg) | 本机通过后台启动、离线模式、命令行和退出测试 |
| macOS 13+ · Intel | [Bandy-0.1.0-beta.1-mac-x64.dmg](https://github.com/BandyAgents/bandy/releases/download/v0.1.0-beta.1/Bandy-0.1.0-beta.1-mac-x64.dmg) | 已挂载校验，未在 Intel Mac 上运行 |
| Windows · x64 | [Bandy-Setup-0.1.0-beta.1-x64.exe](https://github.com/BandyAgents/bandy/releases/download/v0.1.0-beta.1/Bandy-Setup-0.1.0-beta.1-x64.exe) | 已解包校验，未在 Windows 上安装或运行 |

安装前，请将文件的 SHA-256 与 [SHA256SUMS.txt](https://github.com/BandyAgents/bandy/releases/download/v0.1.0-beta.1/SHA256SUMS.txt) 中的同名条目核对。[查看校验方法](https://bandyagents.github.io/bandy/?lang=zh-CN#checksums)

安装后，先在常用的编程工具里完成授权，再打开 Bandy，点击「新建项目群」。上面用 Codex 和 Antigravity 举例，你也可以换成自己的组合。界面支持简体中文、繁體中文、English 和日本語。

<br>

## 七个问答了解Bandy

Bandy 在本机运行。使用云端模型时，AI 工具仍需联网，费用按原服务商的规则计算。

### 1. 班底 Bandy 是什么？

Bandy 把 Codex、Claude Code、Antigravity 等 20 多款 AI 编程助手放进同一个项目群。你可以在一款本地桌面应用里让它们分工写代码、审查和修改。

### 2. 已有项目要重新配置吗？

通常不需要。先在常用的 AI 编程工具里完成授权，再打开 Bandy，勾选本机会话记录里的项目，一键建群。没有历史记录的项目可以直接选择本地文件夹。

### 3. 和开几个终端相比，能省哪一步？

不用在几个终端之间来回复制审查意见。比如开启「审修闭环」，让 Antigravity 审查 Codex 写的代码。Codex 改完后，Bandy 会自动请 Antigravity 复审。你也可以让它们各写一版，再决定合并哪一版。

### 4. AI 改坏了代码，能撤回吗？

有 Git 检查点的任务可以回滚。先打开回滚预览，逐个文件查看哪些能恢复、哪些本地改动会受保护，再决定是否回滚。

也可以事先限制助手的操作，只让它审查代码或先提交计划。支持交互审批的工具提供严格审阅、平衡模式、高自治和全自动四档，默认采用平衡模式。

### 5. 多项目的审批在哪里看？

打开「待我处理」就能查看各个项目的审批请求和交接建议。按 `⌘I`（Mac）或 `Ctrl+I`（Windows）可以直接跳到等待批准的项目。

### 6. Bandy 需要注册或额外付费吗？

Bandy 无需注册或登录，永久免费，不收抽成。你可以继续用原有的 AI 订阅或 API 密钥。第三方工具可能需要单独登录，额度和费用按原服务商的规则计算。

### 7. 代码和密钥会离开电脑吗？

使用云端模型时，AI 工具可能会把提示词和相关代码发送给服务商。用 API 密钥接入时，工具会用它向你配置的服务验证身份。

Bandy 在本机管理项目和任务，聊天记录与任务结果保存在本机的 SQLite 数据库中。项目相关文件保存在 `.agent-hub/` 目录下。

<br>

## 后续计划

| 阶段 | 计划功能 | 使用场景 |
| :---: | --- | --- |
| W4 | **额度监控与自动切换** | 查看订阅剩余额度，遇到限流时自动切换到备用服务。 |
| W5 | **项目共享记忆** | 把关键决策存为项目记忆，换助手时自动附上近期进展。 |
| W6 | **设计预览与消息审批** | 在预览里点选页面元素，让助手修改。通过飞书、钉钉、Slack 或 Telegram 接收通知、处理审批。 |
| W7 | **CLI 与 MCP 接入** | 从终端或 MCP 客户端检索项目记忆、查看代码差异、交接任务。 |
| W8 | **手机遥控** | 扫码连接电脑，在手机上查看实时输出、批准操作或分配任务。 |
| W9 | **跨设备协作与 Linux** | 通过 SSH 把任务交给远程开发机，在本机审查改动。提供 Linux 安装包。 |

W4 至 W9 表示计划发布顺序，具体功能和时间以[发布公告](https://github.com/BandyAgents/bandy/releases)为准。

<br>

Bandy 桌面应用可在本机免费用于个人项目和商业工作。第三方 AI 服务的费用和使用限制由各服务商单独规定。

[提交问题或申请适配新工具](https://github.com/BandyAgents/bandy/issues/new/choose) · [分享使用经验](https://github.com/BandyAgents/bandy/discussions) · [私下报告安全问题](./SECURITY.md) · [图标来源与许可](./assets/agent-icon-notices.txt)

---

[繁體中文](./README.zh-TW.md) · [English](./README.en.md) · [日本語](./README.ja.md)

**简体中文** · [繁體中文](./README.zh-TW.md) · [English](./README.en.md) · [日本語](./README.ja.md) · [한국어](./README.ko.md) · [Deutsch](./README.de.md) · [Español](./README.es.md) · [Français](./README.fr.md) · [Português (Brasil)](./README.pt-BR.md) · [Русский](./README.ru.md)

# 多 Agent 时代，一个 Bandy 就够了

**纯本地运行，免登录永久免费，直接复用你自己的 AI 订阅，不收任何抽成**

**[▶ 观看产品演示（1 分 46 秒）](https://www.bandyagents.com/demo/)**<br>
[官网](https://www.bandyagents.com/?lang=zh-CN) · [下载公测版](#开始使用) · [使用交流](https://github.com/BandyAgents/bandy/discussions) · [反馈问题](https://github.com/BandyAgents/bandy/issues/new/choose)

班底 Bandy 把 Codex、Claude Code、Antigravity 等 20 多款 AI 编程助手放进同一个项目群。你可以让它们分工审代码，也可以让它们各写一版，再挑出最合适的方案。

[查看支持的 20 多款编程助手](https://www.bandyagents.com/?lang=zh-CN#agents)

<br>

## 功能简介

### 01 项目导入

<img align="right" src="./assets/chapter-import.png" width="120" alt="为每个本地项目单独建群" />

**所有本地项目，一键建群**

Bandy 从本机会话记录中找出可导入的项目，默认全部选中。点击「导入所选项目」，就能为每个项目单独建群。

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

**[v0.3.0-beta.1](https://github.com/BandyAgents/bandy/releases/tag/v0.3.0-beta.1) · 公测版（Wave 5），仅供测试。** 把报错截图或设计稿贴进项目群，发给支持读图的助手。每条消息最多 5 张，发送前可以预览，发送后可以点开大图。本版还改进了长回复和审修闭环，界面支持 10 种语言。Apple 芯片版和 Intel 版均已使用 Developer ID 签名并通过 Apple 公证。Windows EXE 未签名，可能触发 SmartScreen 提示。请在独立环境中测试。若系统拦截、校验值不符或来源存疑，请停止安装。

| 平台 | 下载安装包 | 验证范围 |
| --- | --- | --- |
| macOS 13+ · Apple 芯片 | [Bandy-0.3.0-beta.1-mac-arm64.dmg](https://github.com/BandyAgents/bandy/releases/download/v0.3.0-beta.1/Bandy-0.3.0-beta.1-mac-arm64.dmg) | 已签名并通过 Apple 公证。已在 Apple 芯片 Mac 实测启动、版本号、Wave 5 和本地图片消息 |
| macOS 13+ · Intel | [Bandy-0.3.0-beta.1-mac-x64.dmg](https://github.com/BandyAgents/bandy/releases/download/v0.3.0-beta.1/Bandy-0.3.0-beta.1-mac-x64.dmg) | 已签名并通过 Apple 公证。已核验架构、载荷、公证票据和 Gatekeeper，未在 Intel Mac 上运行 |
| Windows · x64 | [Bandy-Setup-0.3.0-beta.1-x64.exe](https://github.com/BandyAgents/bandy/releases/download/v0.3.0-beta.1/Bandy-Setup-0.3.0-beta.1-x64.exe) | 未签名。已解包核对 x64 程序和原生模块，未在 Windows 上安装或运行 |

安装前，请将文件的 SHA-256 与 [SHA256SUMS.txt](https://github.com/BandyAgents/bandy/releases/download/v0.3.0-beta.1/SHA256SUMS.txt) 中的同名条目核对。[查看校验方法](https://www.bandyagents.com/?lang=zh-CN#checksums) · [查看 v0.3.0-beta.1 完整更新说明](./release-notes/v0.3.0-beta.1.md)

**[国内镜像 · 百度网盘下载 v0.3.0-beta.1](https://pan.baidu.com/s/1VknLuKzG1jlQgVEp8S0jCg?pwd=pcf6)** · 提取码 `pcf6` · 下载需登录百度账号。网盘提供两款 Mac DMG、Windows x64 EXE 和对应的 `SHA256SUMS.txt`。

安装后，先在常用的编程工具里完成授权，再打开 Bandy，点击「新建项目群」。上面用 Codex 和 Antigravity 举例，你也可以换成自己的组合。可在 **设置 → 语言** 里选择 10 种界面语言，也可以跟随系统。

<br>

## 七个问答了解 Bandy

Bandy 在本机运行。使用云端模型时，AI 工具仍需联网，费用按原服务商的规则计算。

### 1. 班底 Bandy 是什么？

Bandy 把 Codex、Claude Code、Antigravity 等 20 多款 AI 编程助手放进同一个项目群。你可以在一款本地桌面应用里让它们分工写代码、审查和修改。

### 2. 已有项目要重新配置吗？

通常不需要。先在常用的 AI 编程工具里完成授权，再打开 Bandy，勾选本机会话记录里的项目，一键建群。没有历史记录的项目可以直接选择本地文件夹。

### 3. 和开几个终端相比，能省哪一步？

不用在几个终端之间来回复制审查意见。比如开启「审修闭环」，让 Antigravity 审查 Codex 写的代码。Codex 改完后，Bandy 会自动请 Antigravity 复审。你也可以让它们各写一版，再决定合并哪一版。

### 4. AI 改坏了代码，能撤回吗？

有 Git 检查点的任务可以回滚。先打开回滚预览，逐个文件查看哪些能恢复、哪些本地改动会受保护，再决定是否回滚。

也可以先要求只读审查或提交计划。支持逐步审批的工具默认使用**高自治**，还可以选择严格审阅、平衡模式或全自动。其他工具默认使用平衡模式，由工具自身的设置决定审批。

### 5. 多项目的审批在哪里看？

打开「待我处理」就能查看各个项目的审批请求和交接建议。按 `⌘I`（Mac）或 `Ctrl+I`（Windows）可以直接跳到等待批准的项目。

### 6. Bandy 需要注册或额外付费吗？

Bandy 无需注册或登录，永久免费，不收抽成。你可以继续用原有的 AI 订阅或 API 密钥。第三方工具可能需要单独登录，额度和费用按原服务商的规则计算。

### 7. 代码和密钥会离开电脑吗？

使用云端模型时，AI 工具可能会把提示词、所附图片和相关代码发送给服务商。用 API 密钥接入时，工具会用它向你配置的服务验证身份。

Bandy 在本机管理项目和任务，聊天记录与任务结果保存在本机的 SQLite 数据库中。项目相关文件保存在 `.agent-hub/` 目录下。

<br>

## 后续计划

| 阶段 | 计划功能 | 使用场景 |
| :---: | --- | --- |
| W4 *(已发布 · v0.2)* | **圆桌/脑暴与额度总览** | 拉多位助手只读讨论收敛方案，统一查看多源剩余额度并在 429 限流时自动切备用。 |
| W5 *(已发布 · v0.3)* | **图片消息与审修闭环** | 粘贴、拖入或选择图片，每条消息最多 5 张。支持读图的助手可以对照原图审查和修改，长回复也更易读。 |
| W6 | **项目共享记忆与后台值守** | 把关键决策存为项目共享记忆，换助手时自动附上近期进展，并提供可选的后台值守草案收件箱。 |
| W7 | **设计预览与消息审批** | 在预览里点选页面元素，让助手修改。通过飞书、钉钉、Slack 或 Telegram 接收通知、处理审批。 |
| W8 | **CLI 与 MCP 接入** | 从终端或 MCP 客户端检索项目记忆、查看代码差异、交接任务。 |
| W9 | **手机遥控** | 扫码连接电脑，在手机上查看实时输出、批准操作或分配任务。 |
| W10 | **跨设备协作与 Linux** | 通过 SSH 把任务交给远程开发机，在本机审查改动。提供 Linux 安装包。 |

W4 和 W5 已发布。后续功能和时间以[发布公告](https://github.com/BandyAgents/bandy/releases)为准。

<br>

Bandy（班底）由 **BandyAgents** 维护（GitHub：[BandyAgents/bandy](https://github.com/BandyAgents/bandy) · X：[@BandyAgents](https://x.com/BandyAgents)）。Bandy 桌面应用可在本机免费用于个人项目和商业工作，第三方 AI 服务的费用和使用限制由各服务商单独规定。

[提交问题或申请适配新工具](https://github.com/BandyAgents/bandy/issues/new/choose) · [分享使用经验](https://github.com/BandyAgents/bandy/discussions) · [私下报告安全问题](./SECURITY.md) · [图标来源与许可](./assets/agent-icon-notices.txt)

---

**简体中文** · [繁體中文](./README.zh-TW.md) · [English](./README.en.md) · [日本語](./README.ja.md) · [한국어](./README.ko.md) · [Deutsch](./README.de.md) · [Español](./README.es.md) · [Français](./README.fr.md) · [Português (Brasil)](./README.pt-BR.md) · [Русский](./README.ru.md)

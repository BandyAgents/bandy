<p align="center">
  <img src="assets/icon.png" alt="班底 Bandy" width="88" height="88" />
</p>

<h1 align="center">班底 Bandy</h1>

<p align="center">
  <strong>Local-First Multi-Agent Group Chat Workbench for Coding CLIs</strong><br />
  把你电脑上的 Claude Code、Codex、Antigravity 与 20+ 国内外 AI 编程助手拉成一支班底：<br />
  一键扫描导入 · 同题多 <code>@</code> Worktree 赛马 · 行内 Diff 审修闭环 · 逐文件安全回滚 · 全局收件箱与受控交接
</p>

<p align="center">
  <a href="https://github.com/BandyAgents/bandy/releases"><img src="https://img.shields.io/badge/release-v0.1.0--beta.1-0ea5e9?style=flat-square" alt="Latest Beta" /></a>
  <img src="https://img.shields.io/badge/platform-macOS%20%7C%20Windows-10b981?style=flat-square" alt="Platform" />
  <img src="https://img.shields.io/badge/local--first-free%20forever%20offline-6366f1?style=flat-square" alt="Local-First" />
  <img src="https://img.shields.io/badge/languages-简中%20%7C%20繁中%20%7C%20EN%20%7C%20日本語-64748b?style=flat-square" alt="4 Languages" />
</p>

<p align="center">
  <a href="#-下载与安装">下载安装</a> ·
  <a href="#-v010-beta1-首发亮点w1w3-合并公测">首发亮点</a> ·
  <a href="#-接下来每周免费更新路线图w4--w9">周更路线图</a> ·
  <a href="#-local-first-隐私与信任声明">隐私声明</a> ·
  <a href="#-交流群与问题反馈">交流与反馈</a> ·
  <a href="#-english-overview">English</a>
</p>

---

> 🎬 **60 秒核心演示** *(录制完成后在此替换为你的演示 GIF 或 B 站 / YouTube 视频封面链接)*  
> `<!-- TODO: 放入 assets/demo-w1-w3.gif 或视频链接 -->`

---

## ✨ v0.1.0-beta.1 首发亮点（W1–W3 合并公测）

同时使用 **Codex CLI、Claude Code、Antigravity、GitHub Copilot CLI、Cline、Grok Build（原 Cursor）、OpenCode、DeepSeek / Qwen / Kimi / Qoder / CodeBuddy** 等工具时，开发者经常在 4～5 个终端窗口间来回切：不知道谁改了哪几行、改坏了难回滚、跨项目审批总漏掉。

**班底 Bandy** 把你本机已安装的所有 AI CLI 自动识别为「工作区好友」，本次公测首发直接开放 **W1–W3 核心闭环**：

### 1. 30 秒零配置接管本机项目与 20+ 国内外 CLI
- **本机项目历史扫描一键建群**：只读扫描 Codex / Claude Code / Pi / Cursor 等历史记录，按仓库自动分组并批量建群，零配置冷启动；
- **20+ 国内外 CLI 自动发现**：覆盖 **Codex、Claude Code、Antigravity、GitHub Copilot、Cline、Grok Build（原 Cursor）、OpenCode、Pi / Oh My Pi、Hermes、DeepSeek、Qwen、Kimi、Qoder、iFlow、Comate、CodeArts、CodeBuddy / WorkBuddy、MiniMax、ZCode、Trae**，及通用 **ACP / PTY** 兜底运行器；
- **多会话线程 + 模型 / Effort 切换**：支持独立会话线程、按 Agent 切换模型与推理强度，覆盖 `只读复核` / `Plan 规划` / `项目内修改`、双向审批与运行中纠偏（Steer）。

### 2. 同题多 `@` Worktree 赛马 + 行内 Diff 批注返工
- **隔离 Worktree 并行解题**：一条消息同时 `@Codex @Claude`（或任意两位好友），自动创建独立 Git Worktree 并执行 `.agent-hub/worktree-setup`，群内呈现并排 Diff 对比卡片，一键采纳胜出方案并自动清理其余候选工作树；
- **行内 Diff 批注一键发回修改**：在行级 Diff 视图中直接选中改动行写批注，点击「发回修改」自动携带 `file:line + diff hunk + 批注` 回灌原执行好友返工。

### 3. 隐藏 Git 检查点 + 逐文件安全回滚 + 内嵌终端
- 在 Git 项目中自动记录隐藏检查点（不污染 `git log`）；
- 回滚前逐文件核对可恢复与受保护清单，**绝不误伤你原有的未提交改动**；内置可折叠终端抽屉随时跑构建与测试。

### 4. 「待我处理」全局收件箱 + 审批程度分级 + 群内受控交接（A2A）
- **跨项目全局收件箱（`⌘I / Ctrl+I`）**：汇总全部项目群的待审批、待批准 Plan、待采纳赛马对比与 7 天完工未读，快捷键按等待时长秒跳并聚焦操作按钮；
- **4 档审批程度分级策略**：支持「严格审阅 / 平衡模式（默认）/ 高自治 / 全自动 + 硬红线兜底」（不支持逐步审批的 CLI 保持原生平衡模式）；
- **群内受控交接（A2A）**：Agent 完工后可提议交接给下一位好友（如编码后交接只读 Review），确认后一键接力；支持自动接力跳数上限与成员变动实时失效保护。

### 5. 四语热切换 + 后台保活 + 应用内更新与脱敏诊断包
- 原生支持 `简体中文 / 繁體中文 / English / 日本語` 免重启切换；
- 有任务运行中关闭窗口自动转后台保活，重开桌面端无缝接回流式输出；
- 内置 SHA-256 校验的应用内检查更新与零密钥脱敏诊断包导出。

---

## 📦 下载与安装

前往 **[GitHub Releases](https://github.com/BandyAgents/bandy/releases)** 下载 `v0.1.0-beta.1` 安装包：

| 平台 | 安装包格式 | 说明 |
| :--- | :--- | :--- |
| **macOS**（Apple Silicon / Intel） | `.dmg` / `.zip` | 支持 M1–M4 (`arm64`) 与 Intel (`x64`)，Developer ID 签名与 Apple 公证，自动合并登录 Shell `PATH` |
| **Windows**（x64） | `班底 Bandy Setup 0.1.0-beta.1-x64.exe` | NSIS 安装包，支持自定义安装目录 |
| **Linux**（x64 / arm64） | `.AppImage` / `.deb` | 计划随后续正式版（W9）开放 |

> 🇨🇳 **国内备用下载镜像**：*(发布时填入你的网盘或加速镜像链接，例如夸克 / 阿里云盘 / 镜像站)*

### Windows SmartScreen 与 SHA-256 校验说明
个人独立开发公测初期，Windows 安装包暂未购买商业 EV 代码签名证书。首次运行如触发 Windows Defender SmartScreen 提示，请先核对 Release 页公布的 `SHA256SUMS.txt` 校验值，确认无误后点击 **「更多信息 → 仍要运行」**。

Windows PowerShell 校验示例：
```powershell
Get-FileHash ".\班底 Bandy Setup 0.1.0-beta.1-x64.exe" -Algorithm SHA256
```

macOS 校验示例：
```bash
shasum -a 256 "班底 Bandy-0.1.0-beta.1-arm64.dmg"
```

---

## 🗺️ 接下来每周免费更新路线图（W4 → W9）

本地单机能力**永久免登录免费**，首发之后按周持续解锁进阶能力：

| 波次 | 解锁重点 | 状态 |
| :--- | :--- | :--- |
| **W1–W3（本周首发）** | 本机项目扫描导入、20+ CLI、同题多 `@` Worktree 赛马、行内 Diff 批注返工、隐藏 Git 安全回滚、「待我处理」全局收件箱、审批程度分级与受控 A2A 交接 | ✅ `v0.1.0-beta.1` |
| **W4** | 多厂商 & 国产 Coding Plan 共享额度监控（智谱 GLM / 火山方舟 AFP / 阿里云百炼）+ 429 限流降级链自动切换 | 🔜 下周开放 |
| **W5** | 项目共享长期记忆（`.agent-hub/memory.md` + SQLite FTS5）+ 群内进展简报（Project Pulse）+ `USER_MEMORY.md` | 计划中 |
| **W6** | 前端内嵌 Design Mode 可视化预览抓元素 + 飞书 / 钉钉 / Slack / Telegram 通知与审批桥接 | 计划中 |
| **W7** | 官方隔离本地 CLI（`agent-hub`）+ Stdio MCP Server + 一键 Skill 注入 | 计划中 |
| **W8（压轴）** | 手机端 PWA 扫码 E2EE（X25519 + AES-256-GCM）端到端加密遥控 + 离线 Web Push 推送 | 计划中 |
| **W9（v1.0）** | 跨机协作、远端 SSH 开发机目标、Linux 正式包与可选 Pro / Team 远程权益 | 计划中 |

---

## 🔒 Local-First 隐私与信任声明

- **本机单机永久免登录免费**：所有本地多 Agent 协作、Worktree 赛马、安全回滚与 `.agent-hub/` 交接均无需注册登录，断网也能 100% 离线使用。
- **BYOS 零抽成，绝不触碰模型 API Key**：直接复用你现有的官方订阅或 API Key，密钥严格保留在本机系统凭据库（OS Keychain / `safeStorage`）或本地环境变量中，绝不上传至任何服务器。
- **File-over-App（数据归你所有）**：群聊记录与任务结果主存本机 SQLite，并原子投影为项目目录下人类与 AI 均可直接读取的 `.agent-hub/` 文件结构。
- **一键脱敏诊断包**：在应用左下角点击 **「? 帮助、更新与诊断包」** 导出 JSON 诊断包时，系统会自动深度擦除所有 API Key、Token、邮箱、聊天正文、源码与本机用户名路径。详见 [SECURITY.md](SECURITY.md)。

---

## 💬 交流群与问题反馈

公测期高频迭代，欢迎随时提 Bug 或功能建议：

- **提交 Bug / 适配新 CLI / 功能建议**：[GitHub Issues](https://github.com/BandyAgents/bandy/issues/new/choose)（建议附上应用内导出的脱敏诊断包 JSON）
- **使用交流与经验分享**：[GitHub Discussions](https://github.com/BandyAgents/bandy/discussions)
- **微信公测交流群**：*(发布时放入防过期的个人联系二维码或活码图片，如 `assets/wechat-group.png`)*

---

## 🌍 English Overview

**Bandy** is a **local-first, multi-agent group chat desktop workbench** (macOS & Windows; Linux coming in W9) for **Claude Code, Codex CLI, Antigravity, GitHub Copilot CLI, Cline, Grok Build (formerly Cursor), OpenCode, and 20+ coding CLIs**.

### Included in `v0.1.0-beta.1` (Waves 1–3 Launch)
- **Zero-config discovery & project scan**: Auto-detects 20+ installed coding CLIs and imports existing local workspaces in seconds.
- **Multi-@ Worktree racing & inline diff rework**: `@` multiple agents on the same task in isolated Git worktrees, compare diffs side by side, leave inline review comments to send rework back, and merge the winner cleanly.
- **Hidden Git checkpoints & per-file safe rollback**: Rolls back agent changes without polluting `git log` or overwriting your existing uncommitted edits.
- **Global Attention Inbox (`⌘I` / `Ctrl+I`), adjustable approval levels & controlled A2A handoffs**: Jump directly to the oldest pending approval or Plan across all repositories, tune approval strictness per workflow, and confirm agent-to-agent handoffs in one click.
- **Local-First & Free Forever Offline**: No account required for local usage, zero token markup (BYOS), and 4 built-in languages (`zh-CN`, `zh-TW`, `en-US`, `ja-JP`).

Download installers & `SHA256SUMS.txt` from **[GitHub Releases](https://github.com/BandyAgents/bandy/releases)** or open an issue via **[GitHub Issues](https://github.com/BandyAgents/bandy/issues/new/choose)**.

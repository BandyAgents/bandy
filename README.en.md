[简体中文](./README.md) · [繁體中文](./README.zh-TW.md) · **English** · [日本語](./README.ja.md) · [한국어](./README.ko.md) · [Deutsch](./README.de.md) · [Español](./README.es.md) · [Français](./README.fr.md) · [Português (Brasil)](./README.pt-BR.md) · [Русский](./README.ru.md)

# In the multi-agent era, all you need is Bandy.

**Runs on your device. No login. Free forever. Use your existing AI subscription. Bandy takes no cut.**

**[▶ Watch the demo (1 min 46 sec)](https://www.bandyagents.com/demo/en.html)**<br>
[Website](https://www.bandyagents.com/?lang=en-US) · [Download the beta](#getting-started) · [Discussions](https://github.com/BandyAgents/bandy/discussions) · [Issues](https://github.com/BandyAgents/bandy/issues/new/choose)

Bandy brings 20+ coding agents, including Codex, Claude Code and Antigravity, into one project chat on your desktop. Ask one agent to review another’s patch, or have them tackle the same task independently and compare the results.

[See all 20+ supported coding agents](https://www.bandyagents.com/?lang=en-US#agents)

<br>

## Features

### 01 Project import

<img align="right" src="./assets/chapter-import.png" width="120" alt="A separate group chat for each local project" />

**Create a group chat for every local project in one click.**

Bandy finds projects in the local session history of supported coding tools and selects all eligible projects by default. Click **Import Selected** to create a separate chat for each project.

Choose the agents for each group and start a new thread for each task. You can also open a project directly from a local folder.

### 02 Review-Fix Loop

<img align="right" src="./assets/chapter-review.png" width="120" alt="Antigravity reviews the patch, Codex revises it and Antigravity checks the fix" />

**Fixes go back for review automatically.**

Why did a coupon turn a ¥100 order into a ¥110 bill? Give Antigravity read-only access to review the code and assign fixes to Codex. They work in **one shared, isolated Git worktree**.

Antigravity spots a missing lower bound on the discount rate. Codex sets the minimum to zero and adds a regression test. All eight tests pass. Bandy sends the fix back to Antigravity for review. You check the diff and merge the patch. The order stays at ¥100.

### 03 Parallel Racing

<img align="right" src="./assets/chapter-parallel.png" width="120" alt="Bandy sends the same prompt to two separate worktrees" />

**One prompt. Two solutions.**

Mention `@Codex` and `@Antigravity` in one message. Each agent gets **its own Git worktree**, so both can edit the same file in parallel.

In the coupon example, both versions pass their own tests. Try a −10% discount on the same ¥100 order. One version charges ¥100 and the other charges ¥110. Select **View Diff** on each proposal to see why, then **Adopt Solution** to merge your choice.

### 04 Inline feedback

<img align="right" src="./assets/chapter-inline.png" width="120" alt="An inline review comment changes the timeout from 30,000 to 10,000 milliseconds" />

**Pin a comment. Get a fix.**

Leave a note on the line you want changed. Bandy sends the file name, line number and surrounding diff to the agent that wrote the code.

Ask Codex to shorten the default timeout from 30 seconds to 10 and test the exact moment a coupon expires. After you accept the patch, you can clean up the temporary worktrees. A rollback preview shows which files can be restored and which local edits are protected.

### 05 Approvals and handoffs

<img align="right" src="./assets/chapter-handoff.png" width="120" alt="The Inbox holds plans and handoff requests from multiple projects" />

**You approve plans and handoffs.**

Ask Codex for a plan to improve the status page and get back to the checkout project. Press `⌘I` on macOS or `Ctrl+I` on Windows to jump to a pending decision across projects.

The Inbox also collects handoff suggestions. Confirm a read-only handoff to Antigravity so it can check negative discounts and coupon expiry in the revised checkout code.

<br>

## Getting started

**[v0.3.0-beta.1](https://github.com/BandyAgents/bandy/releases/tag/v0.3.0-beta.1) · Beta (Wave 5) for testing only.** Send a screenshot or mockup to an agent that supports images. Attach up to five images per message, preview them before sending and open them at full size afterward. This release improves long replies and review loops. The interface is available in ten languages. Both Mac builds are signed with Developer ID and notarized by Apple. The Windows EXE is unsigned and may trigger a SmartScreen warning. Use an isolated test environment. Stop if your system blocks installation, the checksum differs or you cannot verify the source.

| Platform | Download | What we tested |
| --- | --- | --- |
| macOS 13+ · Apple silicon | [Bandy-0.3.0-beta.1-mac-arm64.dmg](https://github.com/BandyAgents/bandy/releases/download/v0.3.0-beta.1/Bandy-0.3.0-beta.1-mac-arm64.dmg) | Signed and notarized. We verified startup, the version, Wave 5 and local image messages on an Apple silicon Mac. |
| macOS 13+ · Intel | [Bandy-0.3.0-beta.1-mac-x64.dmg](https://github.com/BandyAgents/bandy/releases/download/v0.3.0-beta.1/Bandy-0.3.0-beta.1-mac-x64.dmg) | Signed and notarized. We checked the architecture, contents, notarization ticket and Gatekeeper acceptance. No Intel Mac run yet. |
| Windows · x64 | [Bandy-Setup-0.3.0-beta.1-x64.exe](https://github.com/BandyAgents/bandy/releases/download/v0.3.0-beta.1/Bandy-Setup-0.3.0-beta.1-x64.exe) | Unsigned. We unpacked the installer and checked the x64 executable and native module. No Windows installation or launch test yet. |

Before installing, compare the file’s SHA-256 with its entry in [SHA256SUMS.txt](https://github.com/BandyAgents/bandy/releases/download/v0.3.0-beta.1/SHA256SUMS.txt). [How to verify your download](https://www.bandyagents.com/?lang=en-US#checksums) · [v0.3.0-beta.1 release notes](./release-notes/v0.3.0-beta.1.md)

Once installed, sign in to your preferred coding tools, open Bandy and choose **New Project Group**. Codex and Antigravity are the pair in this example. Pick the agents you use. Choose one of ten interface languages under **Settings → Language** or follow your system language.

<br>

## Get to know Bandy in seven questions

Bandy runs locally. Cloud models still require an internet connection, and your AI provider’s pricing applies.

### 1. What is Bandy?

Bandy is a desktop app for working with multiple coding agents in one project chat. It supports more than 20 tools, including Codex, Claude Code and Antigravity. You can ask one agent to write code and another to review it.

### 2. Do I need to set up my projects again?

Usually, no. Sign in to your coding tools first. Then open Bandy, select projects from your local session history and create a group for each in one click. If a project is missing, choose its folder directly.

### 3. How does Bandy cut down on switching between terminals?

Bandy passes review comments directly to the agent that wrote the code. In a Review-Fix Loop, Antigravity reviews a patch, Codex fixes it and Bandy sends it back to Antigravity for another look. You can also ask both agents to tackle the same task independently and pick the version to merge.

### 4. Can I undo changes if an agent breaks my code?

For tasks with a Git checkpoint, open the rollback preview. It shows which files can be restored and which local edits are protected. Review the list before you confirm.

You can ask for a read-only review or a plan before allowing edits. Tools that support interactive approvals default to **Autonomous**. You can also choose Strict Review, Balanced or Full Auto. Other tools default to Balanced and follow their own approval settings.

### 5. Where do I find pending approvals across projects?

Open the Inbox to see approval requests and handoff suggestions from all your projects. Press `⌘I` on macOS or `Ctrl+I` on Windows to jump to a pending request.

### 6. Do I need a Bandy account or an extra subscription?

No. Bandy is free forever, requires no sign-in and takes no cut. Keep using your existing AI subscriptions or API keys. Individual tools may require their own sign-in. Your provider’s prices and usage limits still apply.

### 7. Can my code or API keys leave my computer?

When you use a cloud model, your coding tool may send prompts, attached images and relevant code to the provider. If you use an API key, the tool uses it to authenticate with the service you configured.

Bandy manages projects and tasks locally. It stores chats and task results in a local SQLite database and keeps project-specific files in `.agent-hub/`.

<br>

## On the roadmap

| Wave | Feature | Use case |
| :---: | --- | --- |
| W4 *(Live · v0.2)* | **Council, quotas & failover** | Run parallel read-only council/brainstorm sessions, track remaining quotas and switch providers automatically on HTTP 429 rate limits. |
| W5 *(Live · v0.3)* | **Images in chat and code review** | Paste, drop or select up to five images per message. Compatible agents can refer to the original images during review and revision. Long replies are easier to follow. |
| W6 | **Shared memory & watchers** | Save decisions as shared project memory, brief the next agent automatically and collect background watcher drafts. |
| W7 | **Preview and approvals** | Select a page element to request edits. Get alerts and approve tasks in Feishu, DingTalk, Slack or Telegram. |
| W8 | **CLI and MCP** | Search project memory, review diffs and hand off tasks from a terminal or MCP client. |
| W9 | **Mobile access** | Pair your phone by QR code to see live output, approve actions and assign tasks. |
| W10 | **SSH and Linux** | Run tasks on a remote machine over SSH and review changes locally. Install Bandy on Linux. |

W4 and W5 are live. See [GitHub Releases](https://github.com/BandyAgents/bandy/releases) for confirmed features and dates.

<br>

Bandy is maintained by **BandyAgents** (GitHub: [BandyAgents/bandy](https://github.com/BandyAgents/bandy) · X: [@BandyAgents](https://x.com/BandyAgents)). You can use the Bandy desktop app on your computer for free, including for commercial work. Third-party AI services set their own fees and usage limits.

[Report an issue or request a tool](https://github.com/BandyAgents/bandy/issues/new/choose) · [Discuss workflows](https://github.com/BandyAgents/bandy/discussions) · [Report a security issue privately](./SECURITY.md) · [Icon credits and licenses](./assets/agent-icon-notices.txt)

---

[简体中文](./README.md) · [繁體中文](./README.zh-TW.md) · **English** · [日本語](./README.ja.md) · [한국어](./README.ko.md) · [Deutsch](./README.de.md) · [Español](./README.es.md) · [Français](./README.fr.md) · [Português (Brasil)](./README.pt-BR.md) · [Русский](./README.ru.md)

[简体中文](./README.md) · **English** · [日本語](./README.ja.md)

# In the multi-agent era, all you need is Bandy.

**Runs on your device. No login. Free forever. Use your existing AI subscription. Bandy takes no cut.**

**[▶ Watch the demo (1 min 46 sec)](https://bandyagents.github.io/bandy/demo/en.html)**<br>
[Website](https://bandyagents.github.io/bandy/) · [Beta status](#getting-started) · [Discussions](https://github.com/BandyAgents/bandy/discussions) · [Issues](https://github.com/BandyAgents/bandy/issues/new/choose)

[![Bandy works with 20+ AI coding agents, including Codex, Claude Code, Antigravity, Qwen Code and Kimi Code](./assets/agents-en.jpg)](https://bandyagents.github.io/bandy/demo/en.html)

Bandy brings 20+ coding agents, including Codex, Claude Code and Antigravity, into one project chat on your desktop. Ask one agent to review another’s patch, or have them tackle the same task independently and compare the results.

## 01 Project import

<img align="right" src="./assets/chapter-import.png" width="120" alt="Three project folders become separate chats" />

**Three projects. One click.**

Bandy finds projects in the local session history of supported coding tools. In this example, we select the checkout API, status page and command-line toolkit and create a chat for each in one click.

Choose the agents for each group and start a new thread for each task. You can also open a project directly from a local folder.

## 02 Review-Fix Loop

<img align="right" src="./assets/chapter-review.png" width="120" alt="Antigravity reviews the patch, Codex revises it and Antigravity checks the fix" />

**Fixes go back for review automatically.**

Why did a coupon turn a ¥100 order into a ¥110 bill? Give Antigravity read-only access to review the code and assign fixes to Codex. They work in **one shared, isolated Git worktree**.

Antigravity spots a missing lower bound on the discount rate. Codex sets the minimum to zero and adds a regression test. All eight tests pass. Bandy sends the fix back to Antigravity for review. You check the diff and merge the patch. The order stays at ¥100.

## 03 Parallel Racing

<img align="right" src="./assets/chapter-parallel.png" width="120" alt="Bandy sends the same prompt to two separate worktrees" />

**One prompt. Two solutions.**

Mention `@Codex` and `@Antigravity` in one message. Each agent gets **its own Git worktree**, so both can edit the same file in parallel.

In the coupon example, both versions pass their own tests. Try a −10% discount on the same ¥100 order. One version charges ¥100 and the other charges ¥110. Select **View Diff** on each proposal to see why, then **Adopt Solution** to merge your choice.

<details>
<summary>See the two proposals in Bandy</summary>

![The English Bandy interface showing branches, changed files, View Diff and Adopt Solution for two parallel proposals](./assets/bandy-en.png)

</details>

## 04 Inline feedback

<img align="right" src="./assets/chapter-inline.png" width="120" alt="An inline review comment changes the timeout from 30,000 to 10,000 milliseconds" />

**Pin a comment. Get a fix.**

Leave a note on the line you want changed. Bandy sends the file name, line number and surrounding diff to the agent that wrote the code.

Ask Codex to shorten the default timeout from 30 seconds to 10 and test the exact moment a coupon expires. After you accept the patch, you can clean up the temporary worktrees. A rollback preview shows which files can be restored and which local edits are protected.

## 05 Approvals and handoffs

<img align="right" src="./assets/chapter-handoff.png" width="120" alt="The Inbox holds plans and handoff requests from multiple projects" />

**You approve plans and handoffs.**

Ask Codex for a plan to improve the status page and get back to the checkout project. Press `⌘I` on macOS or `Ctrl+I` on Windows to jump to a pending decision across projects.

The Inbox also collects handoff suggestions. Confirm a read-only handoff to Antigravity so it can check negative discounts and coupon expiry in the revised checkout code.

## Getting started

The first desktop beta, `v0.1.0-beta.1`, is in preparation. **No installer has been published yet.** We plan to support macOS 13 or later on Apple silicon and Intel, and Windows x64. Check [GitHub Releases](https://github.com/BandyAgents/bandy/releases) for installers and checksums when available.

Once installed, sign in to your preferred coding tools, open Bandy and choose **New Project Group**. Codex and Antigravity are the pair in this example. Pick the agents you use. The app supports English, 简体中文, 繁體中文 and 日本語.

## FAQ

Bandy runs locally. Cloud models still require an internet connection, and your AI provider’s pricing applies.

<details>
<summary>What is Bandy?</summary>

Bandy is a desktop app for working with multiple coding agents in one project chat. It supports more than 20 tools, including Codex, Claude Code and Antigravity. You can ask one agent to write code and another to review it.

</details>

<details>
<summary>Do I need to set up my projects again?</summary>

Usually, no. Sign in to your coding tools first. Then open Bandy, select projects from your local session history and create a group for each in one click. If a project is missing, choose its folder directly.

</details>

<details>
<summary>How does Bandy cut down on switching between terminals?</summary>

Bandy passes review comments directly to the agent that wrote the code. In a Review-Fix Loop, Antigravity reviews a patch, Codex fixes it and Bandy sends it back to Antigravity for another look. You can also ask both agents to tackle the same task independently and pick the version to merge.

</details>

<details>
<summary>Can I undo changes if an agent breaks my code?</summary>

For tasks with a Git checkpoint, open the rollback preview. It shows which files can be restored and which local edits are protected. Review the list before you confirm.

You can also start with a read-only review or ask for a plan before allowing edits. Tools with interactive approvals default to Balanced. You can also choose Strict Review, Autonomous or Full Auto.

</details>

<details>
<summary>Where do I find pending approvals across projects?</summary>

Open the Inbox to see approval requests and handoff suggestions from all your projects. Press `⌘I` on macOS or `Ctrl+I` on Windows to jump to a pending request.

</details>

<details>
<summary>Do I need a Bandy account or an extra subscription?</summary>

No. Bandy is free forever, requires no sign-in and takes no cut. Keep using your existing AI subscriptions or API keys. Individual tools may require their own sign-in. Your provider’s prices and usage limits still apply.

</details>

<details>
<summary>Can my code or API keys leave my computer?</summary>

When you use a cloud model, your coding tool may send prompts and relevant code to the provider. If you use an API key, the tool uses it to authenticate with the service you configured.

Bandy manages projects and tasks locally. It stores chats and task results in a local SQLite database and keeps project-specific files in `.agent-hub/`.

</details>

## On the roadmap

| Wave | Feature | Use case |
| :---: | --- | --- |
| W4 | **Quotas and failover** | Track remaining quotas and switch providers automatically when rate-limited. |
| W5 | **Shared memory** | Save decisions and brief the next agent on recent changes automatically. |
| W6 | **Preview and approvals** | Select a page element to request edits. Get alerts and approve tasks in Feishu, DingTalk, Slack or Telegram. |
| W7 | **CLI and MCP** | Search project memory, review diffs and hand off tasks from a terminal or MCP client. |
| W8 | **Mobile access** | Pair your phone by QR code to see live output, approve actions and assign tasks. |
| W9 | **SSH and Linux** | Run tasks on a remote machine over SSH and review changes locally. Install Bandy on Linux. |

W4 through W9 show the planned release order. See [GitHub Releases](https://github.com/BandyAgents/bandy/releases) for confirmed features and dates.

[Report an issue or request a tool](https://github.com/BandyAgents/bandy/issues/new/choose) · [Discuss workflows](https://github.com/BandyAgents/bandy/discussions) · [Report a security issue privately](./SECURITY.md) · [Icon credits and licenses](./assets/agent-icon-notices.txt)

---

[简体中文](./README.md) · [日本語](./README.ja.md)

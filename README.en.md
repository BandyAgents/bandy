[简体中文](./README.md) · **English** · [日本語](./README.ja.md)

# <img src="./assets/icon.png" width="42" height="42" alt="" /> Bandy

**Give two coding agents the same task. Compare their changes before you merge.**

Bandy brings 20+ coding CLIs, including Codex, Claude Code and Antigravity, into one local-first desktop app. Mention two agents in a project chat and each gets its own Git worktree. Review the changed files, leave an inline comment and send it back to the agent that wrote the code.

[Website](https://bandyagents.github.io/bandy/) · [Beta status](#beta-availability) · [Discussions](https://github.com/BandyAgents/bandy/discussions) · [Issues](https://github.com/BandyAgents/bandy/issues/new/choose)

![A Bandy project chat showing Codex and Antigravity working on coupon rules in separate Git worktrees, with a diff and a merge action for each proposal.](./assets/bandy-en.png)

## Why did a coupon add $10?

We opened a sample checkout project and sent one message.

> `@Codex` `@Antigravity` Check coupon expiry and minimum spend. Cap discounts at 30% and add tests.

Both implementations passed the tests their authors wrote. Then we tried the same edge case in both worktrees. The order was **$100**, the coupon was valid, the minimum spend was met, and the discount rate was **−10%**.

| Implementation in this example | How it handled the rate | Total |
| --- | --- | ---: |
| Codex | Capped it at 30% and let negative values through | $110 |
| Antigravity | Kept it between 0% and 30% | $100 |

We had specified a maximum discount and left the minimum undefined. For this project, **a coupon must never increase the total**.

Select **View Diff** on the Codex card and leave a comment on the discount calculation.

> Treat negative discounts as zero. Add a regression test that checks a $100 order with a −10% coupon still costs $100.

Choose **Send Rework to `@Codex`** to send the file name, line number and surrounding diff with your comment. Run the same test in both worktrees, review the changes and choose **Adopt Solution** to merge the version you want. These results come from one example and can vary between runs.

## Set up a project chat

1. **Connect your tools.** Install and sign in to your preferred coding CLIs. Bandy can detect more than 20 tools, including Codex, Claude Code, Antigravity, GitHub Copilot CLI, Cline, OpenCode, Pi, Qwen Code and Kimi Code.
2. **Pick a repository.** Choose **New Project Group** and select a local Git repository, or find a project from the local session history of a supported CLI. Add the agents you want to work with.
3. **Choose what each agent can do.** Start with a read-only review, ask for a plan or allow edits in the project. For parallel implementations, mention two agents in the same message and allow project edits. Model, reasoning and approval options vary by CLI.

For tools with interactive approvals, you can choose **Strict Review**, **Balanced**, **Autonomous** or **Full Auto**. In Balanced mode, agents can edit the workspace and ask before running commands. Other tools use their native approval settings.

## While the agents work

| When you need to… | In Bandy |
| --- | --- |
| Review a change | Compare summaries and file lists side by side. Open either diff and leave comments on individual lines. |
| Get a second opinion | Quote a reply and hand it to another agent with a specific review request. Keep unrelated tasks in separate threads. |
| Catch a pending decision | Press `⌘I` on macOS or `Ctrl+I` on Windows to jump to a waiting item across projects. The inbox collects approvals, plans, comparisons and unread results. |
| Check or undo a change | Run tests in the built-in terminal. For tasks with Git checkpoints, preview which files can be restored and which are protected before rolling back. |

## Beta availability

The first desktop beta, `v0.1.0-beta.1`, is in preparation. **No installer has been published yet.** Check [GitHub Releases](https://github.com/BandyAgents/bandy/releases) for builds and checksums when they become available.

| Platform | Planned package |
| --- | --- |
| macOS 13 or later · Apple silicon and Intel | `.dmg` or `.zip` |
| Windows · x64 | `.exe` installer |

The app supports **English, 简体中文, 繁體中文 and 日本語**. You can switch languages without restarting.

### On the roadmap

- Track usage and switch providers when a request hits a rate limit.
- Share project memory, preview designs and connect messaging tools.
- Work from the command line, an MCP client, a phone or a second computer. Linux packages are also planned.

These features are outside the first beta. Release dates are still open.

## Where your data goes

Bandy stores chats and task results locally in SQLite and writes project files under `.agent-hub/`. Local features are free and require no Bandy account. Your coding tools use your existing subscriptions or API keys. Depending on their configuration, they may send prompts and code to a model provider, require network access and incur charges.

If you report a bug, include your OS, the CLI name and steps to reproduce it. Check any diagnostic file for private details before you attach it.

[Report a bug or request a CLI integration](https://github.com/BandyAgents/bandy/issues/new/choose) · [Share a workflow](https://github.com/BandyAgents/bandy/discussions) · [Report a security issue privately](./SECURITY.md)

[简体中文](./README.md) · [日本語](./README.ja.md)

# Security & Privacy Policy / 安全与隐私说明

## Local-First Security Principles

Bandy is built around strict **Local-First** and **BYOS (Bring Your Own Subscription / Keys)** boundaries:

1. **Zero Credential Exfiltration**: Model API keys and native CLI credentials remain strictly on your local machine (OS keychain via Electron `safeStorage` or local environment variables). Bandy never proxies your model traffic or adds token markup.
2. **Read-Only Project Scanning**: The local project scanner only reads session metadata headers to discover existing workspaces. It never modifies third-party CLI files and never extracts API keys or tokens.
3. **Sanitized Diagnostics Bundles**: Diagnostics exported via **Help & Support → Export Sanitized Diagnostics** automatically scrub API keys, JWTs, OAuth tokens, emails, user home paths, chat message bodies, and repository source code.
4. **Installer integrity.** Compare your download with the matching entry in `SHA256SUMS.txt` from the same [GitHub release](https://github.com/BandyAgents/bandy/releases). This checks file integrity. It does not establish publisher identity.

> [!WARNING]
> **v0.2.0-beta.1 · Beta for testing only.** Both Mac builds are signed with Developer ID and notarized by Apple. The Windows EXE is unsigned and may trigger a SmartScreen warning. Use an isolated test environment. Stop if your system blocks installation, the checksum differs or you cannot verify the source.
>
> **v0.2.0-beta.1 · 公测版，仅供测试。** Apple 芯片版和 Intel 版均已使用 Developer ID 签名并通过 Apple 公证。Windows EXE 未签名，可能触发 SmartScreen 提示。请在独立环境中测试。若系统拦截、校验值不符或来源存疑，请停止安装。

## Reporting a Vulnerability / 报告安全问题

If you discover a security vulnerability, credential leak, or unsafe command-execution issue, please **do not** open a public issue with exploit details.

Instead:
- Use GitHub **Private Vulnerability Reporting** on this repository (`Security → Report a vulnerability`), or
- Contact the maintainer privately via the channel listed in [README.md](README.md).

We aim to acknowledge reports within 48 hours and coordinate a fix before public disclosure.

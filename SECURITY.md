# Security & Privacy Policy / 安全与隐私说明

## Local-First Security Principles

Bandy is built around strict **Local-First** and **BYOS (Bring Your Own Subscription / Keys)** boundaries:

1. **Zero Credential Exfiltration**: Model API keys and native CLI credentials remain strictly on your local machine (OS keychain via Electron `safeStorage` or local environment variables). Bandy never proxies your model traffic or adds token markup.
2. **Read-Only Project Scanning**: The local project scanner only reads session metadata headers to discover existing workspaces. It never modifies third-party CLI files and never extracts API keys or tokens.
3. **Sanitized Diagnostics Bundles**: Diagnostics exported via **Help & Support → Export Sanitized Diagnostics** automatically scrub API keys, JWTs, OAuth tokens, emails, user home paths, chat message bodies, and repository source code.
4. **Installer integrity.** Compare your download with the matching entry in `SHA256SUMS.txt` from the same [GitHub release](https://github.com/BandyAgents/bandy/releases). This checks file integrity. It does not establish publisher identity.

> [!WARNING]
> **Unsigned pre-release `v0.1.0-beta.1`.** The macOS builds are ad hoc signed only. They have no Developer ID signature or Apple notarization. The Windows installer has no Authenticode signature. Use a separate test environment. Stop if the OS blocks the app, the checksum differs, or the source is unclear.
>
> **未签名预发布版 `v0.1.0-beta.1` 仅供测试。** Mac 版只有临时签名，未经 Developer ID 发行签名和 Apple 公证。Windows 版没有 Authenticode 签名。请在独立环境中测试。若系统拦截、校验值不符或来源存疑，请停止安装。

## Reporting a Vulnerability / 报告安全问题

If you discover a security vulnerability, credential leak, or unsafe command-execution issue, please **do not** open a public issue with exploit details.

Instead:
- Use GitHub **Private Vulnerability Reporting** on this repository (`Security → Report a vulnerability`), or
- Contact the maintainer privately via the channel listed in [README.md](README.md).

We aim to acknowledge reports within 48 hours and coordinate a fix before public disclosure.

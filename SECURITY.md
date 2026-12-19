# Security & Privacy Policy / 安全与隐私说明

## Local-First Security Principles

Bandy is built around strict **Local-First** and **BYOS (Bring Your Own Subscription / Keys)** boundaries:

1. **Zero Credential Exfiltration**: Model API keys and native CLI credentials remain strictly on your local machine (OS keychain via Electron `safeStorage` or local environment variables). Bandy never proxies your model traffic or adds token markup.
2. **Read-Only Project Scanning**: The local project scanner only reads session metadata headers to discover existing workspaces. It never modifies third-party CLI files and never extracts API keys or tokens.
3. **Sanitized Diagnostics Bundles**: Diagnostics exported via **Help & Support → Export Sanitized Diagnostics** automatically scrub API keys, JWTs, OAuth tokens, emails, user home paths, chat message bodies, and repository source code.
4. **Installer Integrity**: Every release published under [GitHub Releases](https://github.com/BandyAgents/bandy/releases) ships with `SHA256SUMS.txt`. macOS releases are signed with Developer ID and notarized by Apple.

## Reporting a Vulnerability / 报告安全问题

If you discover a security vulnerability, credential leak, or unsafe command-execution issue, please **do not** open a public issue with exploit details.

Instead:
- Use GitHub **Private Vulnerability Reporting** on this repository (`Security → Report a vulnerability`), or
- Contact the maintainer privately via the channel listed in [README.md](README.md).

We aim to acknowledge reports within 48 hours and coordinate a fix before public disclosure.

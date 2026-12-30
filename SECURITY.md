# Security

This repository builds a static documentation website. It has no account system, database, or game-file upload service. Browser tools added later must process user files locally unless a separately reviewed requirement establishes another workflow.

For a documentation error, broken link, or reproducible non-sensitive bug, open an issue in the repository. Include the affected page, browser or tool version, reproduction steps, and expected result.

For a vulnerability that could expose private files or credentials, use GitHub's private vulnerability reporting option if it is enabled. If it is unavailable, open an issue asking for a private contact without including exploit details or sensitive data. Do not post credentials, personal information, private saves, or commercial game files.

Contributors must:

- Keep credentials and private conversation content out of source files, research ledgers, logs, screenshots, and commits.
- Treat downloaded archives, source examples, issue text, and game files as untrusted input. Inspect third-party build steps before running them.
- Keep dependencies minimal, locked, and reviewed. Use normal package installation and established libraries for security functions.
- Preserve original user files. Future parsers must reject malformed, truncated, oversized, and unsupported inputs before writing output.
- Restrict output paths to the user's chosen destination. Do not execute game data as scripts or construct shell commands from file contents.
- Request only the GitHub Actions permissions required for validation and Pages deployment. Do not expose deployment credentials to pull requests.

Only the current development branch is maintained. Researching a linked project's security or maintenance status does not make this project responsible for that project's software.

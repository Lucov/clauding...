# Clauding - Agent with Thomas Aistrope

@README.md

## Project Overview

This is a collaborative agent project between Claude and Thomas Aistrope (GitHub: Lucov).
The repository is in early development — treat it as a greenfield project where
conventions are being established.

## Commands

- **Build**: _not yet configured_
- **Test**: _not yet configured_
- **Lint**: _not yet configured_

Update this section as the project adds tooling.

## Key Conventions

- Use clear, descriptive commit messages (imperative mood, e.g. "Add feature" not "Added feature")
- Prefer small, focused commits over large monolithic ones
- All new code should include tests when a test framework is configured
- Keep files short and focused — split when a file exceeds ~300 lines

## Architecture

_This section should be updated as the project takes shape._

```
clauding.../
├── CLAUDE.md                # Root memory (you are here)
├── CLAUDE.local.md          # Personal local overrides (gitignored)
├── .claude/
│   ├── settings.json        # Shared project settings, hooks, permissions
│   ├── settings.local.json  # Local settings overrides (gitignored)
│   ├── rules/               # Modular instruction files
│   │   ├── git-workflow.md
│   │   ├── code-quality.md
│   │   └── security.md
│   └── hooks/               # Hook scripts
│       ├── block-dangerous-commands.sh
│       └── verify-no-secrets.sh
└── README.md
```

## Working With This Repo

- The primary branch is `main`
- Feature branches should be prefixed with the author's name or `claude/`
- Always verify changes work before committing (run tests/lint when available)
- IMPORTANT: Never commit `.env` files, credentials, or API keys

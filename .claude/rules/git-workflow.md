# Git Workflow Rules

- Commit messages use imperative mood: "Add feature", "Fix bug", "Update docs"
- Keep commits atomic — one logical change per commit
- Do not amend published commits without explicit permission
- Never force-push to `main`
- Before committing, review staged changes with `git diff --cached`
- Branch naming: `feature/description`, `fix/description`, or `claude/description`
- When resolving merge conflicts, preserve both sides of intent where possible — do not silently drop changes

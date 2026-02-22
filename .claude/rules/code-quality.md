# Code Quality Rules

- Write self-documenting code; add comments only when the "why" isn't obvious
- Follow the existing style of the file you're editing
- Prefer composition over inheritance
- Functions should do one thing well — if a function needs an "and" in its description, split it
- Avoid premature abstraction: duplication is cheaper than the wrong abstraction
- Name variables and functions descriptively — no single-letter names except loop counters and well-known conventions (e.g. `i`, `x`, `y`, `e` for events)
- Delete dead code rather than commenting it out — git history preserves it
- When adding dependencies, prefer well-maintained packages with small footprints

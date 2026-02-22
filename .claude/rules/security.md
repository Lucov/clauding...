# Security Rules

- IMPORTANT: Never commit secrets, API keys, tokens, passwords, or credentials to the repository
- Do not hardcode sensitive values — use environment variables or secret management
- Validate and sanitize all external input (user input, API responses, file contents)
- Use parameterized queries for any database operations — never concatenate SQL strings
- Avoid `eval()` and equivalents in any language
- When handling file paths, guard against path traversal (e.g. `../../../etc/passwd`)
- Prefer HTTPS over HTTP for all external requests
- Review dependencies for known vulnerabilities before adding them

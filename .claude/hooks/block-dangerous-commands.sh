#!/usr/bin/env bash
# Hook: PreToolUse (Bash)
# Blocks dangerous shell commands that could cause irreversible damage.
# Exit 2 = blocking error (feeds stderr back to Claude as error message)

set -euo pipefail

INPUT=$(cat)
COMMAND=$(echo "$INPUT" | jq -r '.tool_input.command // empty')

if [ -z "$COMMAND" ]; then
  exit 0
fi

# Block rm -rf on root or home directories
if echo "$COMMAND" | grep -qE 'rm\s+(-[a-zA-Z]*f[a-zA-Z]*\s+|--force\s+)*(\/|\/home|\/etc|\/usr|\/var|\~)\b'; then
  echo "BLOCKED: Refusing to run destructive rm command on system/home directories: $COMMAND" >&2
  exit 2
fi

# Block git push --force to main/master
if echo "$COMMAND" | grep -qE 'git\s+push\s+.*--force.*\s+(main|master)\b'; then
  echo "BLOCKED: Force-pushing to main/master is not allowed. Use a feature branch instead." >&2
  exit 2
fi

# Block dropping databases
if echo "$COMMAND" | grep -qiE '(drop\s+database|drop\s+table|truncate\s+table)'; then
  echo "BLOCKED: Destructive database operation detected. Please confirm with the user first." >&2
  exit 2
fi

# Block chmod/chown on system directories
if echo "$COMMAND" | grep -qE '(chmod|chown)\s+(-[a-zA-Z]*R[a-zA-Z]*\s+)*(\/|\/etc|\/usr|\/var)\b'; then
  echo "BLOCKED: Recursive permission changes on system directories are not allowed." >&2
  exit 2
fi

# Block curl piped to shell
if echo "$COMMAND" | grep -qE 'curl\s+.*\|\s*(bash|sh|zsh)'; then
  echo "BLOCKED: Piping curl output directly to a shell is not allowed. Download first, review, then execute." >&2
  exit 2
fi

exit 0

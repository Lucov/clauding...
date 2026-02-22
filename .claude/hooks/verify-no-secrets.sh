#!/usr/bin/env bash
# Hook: PreToolUse (Write|Edit)
# Scans file content being written/edited for potential secrets.
# Warns Claude if suspicious patterns are detected.

set -euo pipefail

INPUT=$(cat)
TOOL_NAME=$(echo "$INPUT" | jq -r '.tool_name // empty')

# Extract the content being written
if [ "$TOOL_NAME" = "Write" ]; then
  CONTENT=$(echo "$INPUT" | jq -r '.tool_input.content // empty')
  FILE_PATH=$(echo "$INPUT" | jq -r '.tool_input.file_path // empty')
elif [ "$TOOL_NAME" = "Edit" ]; then
  CONTENT=$(echo "$INPUT" | jq -r '.tool_input.new_string // empty')
  FILE_PATH=$(echo "$INPUT" | jq -r '.tool_input.file_path // empty')
else
  exit 0
fi

if [ -z "$CONTENT" ]; then
  exit 0
fi

# Skip checking known non-code files
case "$FILE_PATH" in
  *.md|*.txt|*.json|*.yaml|*.yml|*.toml|*.lock)
    exit 0
    ;;
esac

WARNINGS=""

# Check for common secret patterns
if echo "$CONTENT" | grep -qiE '(api[_-]?key|api[_-]?secret|access[_-]?token|auth[_-]?token)\s*[=:]\s*["\x27][A-Za-z0-9+/=_-]{16,}'; then
  WARNINGS="${WARNINGS}Potential API key or token detected. "
fi

if echo "$CONTENT" | grep -qiE '(password|passwd|pwd)\s*[=:]\s*["\x27][^\s"'\'']{8,}'; then
  WARNINGS="${WARNINGS}Potential hardcoded password detected. "
fi

if echo "$CONTENT" | grep -qE '-----BEGIN (RSA |EC |DSA |OPENSSH )?PRIVATE KEY-----'; then
  WARNINGS="${WARNINGS}Private key detected. "
fi

# AWS access key pattern
if echo "$CONTENT" | grep -qE 'AKIA[0-9A-Z]{16}'; then
  WARNINGS="${WARNINGS}AWS access key pattern detected. "
fi

if [ -n "$WARNINGS" ]; then
  # Output a system message warning, but don't block
  jq -n --arg msg "WARNING: ${WARNINGS}Please ensure no secrets are being committed. Use environment variables instead." \
    '{"systemMessage": $msg}'
  exit 0
fi

exit 0

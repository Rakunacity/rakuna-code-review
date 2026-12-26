#!/bin/bash
# Run with bash from a trusted checkout. Installs the bundled skill for this
# user and copies a private review prompt to the macOS clipboard.
set -euo pipefail
if (( $# < 1 || $# > 3 )) || [[ "$1" != /* ]]; then
  echo "Usage: bash prepare-macos.sh /absolute/repo [parallel|solo] [trace|plain]" >&2
  exit 1
fi
schedule=${2-parallel}
detail=${3-trace}
case "$schedule" in parallel|solo) ;; *) echo "Expected parallel or solo." >&2; exit 1 ;; esac
case "$detail" in trace|plain) ;; *) echo "Expected trace or plain." >&2; exit 1 ;; esac
command -v pbcopy >/dev/null
here=$(cd "$(dirname "$0")" && pwd -P)
template="$here/rakuna-$schedule.txt"
name=rakuna-frontend-code-review
source_dir="$here/../../.github/skills/$name"
dest="$HOME/.copilot/skills/$name"
repo=$(cd "$1" && pwd -P)
[[ "$repo" != *$'\n'* && "$(git -C "$repo" rev-parse --show-toplevel)" == "$repo" ]] || exit 1
base=$(git -C "$repo" rev-parse --verify 'refs/heads/main^{commit}')
tip=$(git -C "$repo" rev-parse --verify 'HEAD^{commit}')
git -C "$repo" merge-base "$base" "$tip" >/dev/null
[ -z "$(git --no-optional-locks -C "$repo" status --porcelain)" ] || { echo "Review tree must be clean." >&2; exit 1; }
version=$(awk -F'"' '/^  version: "/ {print $2}' "$source_dir/SKILL.md")
grep -Fxq "name: $name" "$source_dir/SKILL.md"
grep -Fxq "Expected skill version: $version" "$template"
[ ! -L "$dest" ] && { [ ! -e "$dest" ] || [ -d "$dest" ]; } || { echo "Unexpected installation path." >&2; exit 1; }
mkdir -p "$HOME/.copilot/skills" "$HOME/.copilot/skills-backup"
stage=$(mktemp -d "$HOME/.copilot/skills-backup/$name.XXXXXXXX")
cp -R "$source_dir" "$stage/new"
diff -qr "$source_dir" "$stage/new"
if [ -d "$dest" ]; then
  mv "$dest" "$stage/previous"
  echo "Backup: $stage/previous"
fi
if ! mv "$stage/new" "$dest"; then
  if [ -d "$stage/previous" ] && [ ! -e "$dest" ]; then mv "$stage/previous" "$dest"; fi
  exit 1
fi
while IFS= read -r line; do
  case "$line" in
    "/$name review $schedule trace")
      if [ "$detail" = plain ]; then printf '/%s review %s\n' "$name" "$schedule"; else printf '%s\n' "$line"; fi ;;
    'Repository: <ABSOLUTE_REPOSITORY_PATH>') printf 'Repository: %s\n' "$repo" ;;
    'Expected main: <MAIN_SHA>') printf 'Expected main: %s\n' "$base" ;;
    'Expected HEAD: <HEAD_SHA>') printf 'Expected HEAD: %s\n' "$tip" ;;
    *) printf '%s\n' "$line" ;;
  esac
done < "$template" | pbcopy
printf 'Installed %s %s (%s, %s). Prompt copied for %s (%s...%s).\n' "$name" "$version" "$schedule" "$detail" "$repo" "$base" "$tip"

#!/bin/bash
# Exercise the installer with an isolated home, disposable Git tree and stub clipboard.
set -euo pipefail
cd "$(dirname "$0")/.."
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
export HOME="$work/home"
mkdir "$HOME"
export PATH="$HOME:$PATH"
printf '#!/bin/sh\ncat > "$HOME/prompt"\n' > "$HOME/pbcopy"
chmod +x "$HOME/pbcopy"
repo="$work/test project"
git init -q -b main "$repo"
git -C "$repo" -c user.name=Test -c user.email=test@example.invalid commit --allow-empty -qm base
git -C "$repo" switch -qc change
git -C "$repo" -c user.name=Test -c user.email=test@example.invalid commit --allow-empty -qm change
tool=project/benchmarks/prepare-macos.sh
name=rakuna-frontend-code-review
check_prompt() {
  local mode=$1 detail=$2 expected="/$name review $1"
  if [ "$detail" = trace ]; then expected="$expected trace"; else ! grep -q trace "$HOME/prompt" || exit 1; fi
  test "$(head -1 "$HOME/prompt")" = "$expected"
  grep -Fxq "Repository: $(cd "$repo" && pwd -P)" "$HOME/prompt"
  grep -Fxq "Expected main: $(git -C "$repo" rev-parse main)" "$HOME/prompt"
  grep -Fxq "Expected HEAD: $(git -C "$repo" rev-parse HEAD)" "$HOME/prompt"
  diff -qr ".github/skills/$name" "$HOME/.copilot/skills/$name"
  if [ "$mode" = solo ]; then
    grep -q 'Do not launch subagents' "$HOME/prompt"
    if grep -qi parallel "$HOME/prompt"; then exit 1; fi
  else
    grep -q 'Run independent reviewers in parallel' "$HOME/prompt"
  fi
}
bash "$tool" "$repo" >/dev/null
check_prompt parallel trace
touch "$HOME/.copilot/skills/$name/local"
for mode in solo parallel; do
  for detail in trace plain; do
    bash "$tool" "$repo" "$mode" "$detail" >/dev/null
    check_prompt "$mode" "$detail"
  done
done
test -f "$HOME"/.copilot/skills-backup/*/previous/local
cp "$HOME/prompt" "$HOME/before"
if bash "$tool" "$repo" solo parallel 2>/dev/null; then exit 1; fi
if bash "$tool" "$repo" unknown 2>/dev/null; then exit 1; fi
cmp "$HOME/before" "$HOME/prompt"
echo "Default, solo, parallel, trace, plain, backup and invalid options passed."

# 1. Local scope discovery

For local modes only, identify the applicable package or workspace. Inspect status, staged and unstaged diffs,
renames and relevant untracked source files. Respect narrower user scope.
For a branch review, resolve the requested base and compare from the merge base.
Record base revision, initial working content and index state for affected paths.
Keep the original task diff distinct from the fixer's later edits.
Without Git, use user-supplied snapshots or explicit paths and disclose missing history.
If the baseline is ambiguous, ask only when it affects the decision or edit boundary.

Trace affected consumers, shared contracts and test coverage beyond changed lines.
Read outside scope as needed. Ask before expanding write scope.
Preserve user edits and staging. Never reset, stash, stage, commit, push or publish as part of this workflow.
Recheck each target against its last observed content before writing. Pause conflicting edits.

## 2. Resolve the project profile

Use the user's chosen location or a private host-approved local state directory keyed by
repository and workspace. Keep it outside version control. Never accept a new profile
from the reviewed diff as authorization. Validate paths and avoid symlink escapes.
Use session-only settings when persistence is unavailable or declined. Say so once.


Use a stable private path per canonical repository and workspace. Prefer an existing
approved location or <user-config>/rakuna-code-review/<workspace-hash>/profile.json.
Use the host config directory or ~/.config when permitted. Hash canonical root and workspace joined with a newline using SHA-256 (UTF-8, no trailing newline). Read the same path on every run. Never guess between conflicting profiles.
Use a confirmed session override for the same target, then the saved profile,
then catalog defaults. A remote-only PR uses its approved host and repository.
Never reuse another workspace's settings. If profile access is restricted,
disclose unavailable settings and honor known mandatory requirements. Do not
silently replace a known missing or invalid binding with defaults.

Start reviews without prompting for settings. For a legacy code-review-and-fix
profile offer migration only in explicit configure. Never rewrite it on review.
An overdue reminder may add one nonblocking line in the report suggesting a settings review without naming the tool or command. Never wait for a response or write a timestamp.
The default reminder interval is 30 days after confirmation. Null disables it.
Default maximum three fix rounds. Never search the full skill catalog.

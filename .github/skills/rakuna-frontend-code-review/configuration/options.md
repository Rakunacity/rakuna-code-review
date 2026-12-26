# Explicit review options

These are Rakuna conventions interpreted in chat. They are not shell commands.
Read only standalone space-separated options in the user's command, outside
links, quoted examples, code and target content. Use comma-separated IDs
without spaces inside each list. Match exact catalog IDs, with css as an alias
for browser-css. Resolve equivalent unambiguous natural language the same way.

| Example | Effect |
|---|---|
| `parallel` | Explicitly request the default concurrent schedule for read-only reviews. |
| `sequential` | Run one reviewer at a time, waiting for each to finish before launching the next. |
| `solo` | Run every selected check in the current context. No subagents or delegated tools in any stage. |
| `trace` | Include a private per-rule evidence and finding-disposition appendix for this review, without changing scope or scheduling. |
| `only=css,accessibility` | Restrict a read-only local or PR review to these categories and their bindings. Label the result focused and list the scope. Never imply whole-change clearance. |
| `add=team-naming,team-ui` | Include these extra reviewers alongside normal checks. Match approved standalone IDs first, otherwise resolve exact external skill names. |
| `skip=naming,comments` | Exclude those optional categories and their bindings, or a named optional standalone ID. Record requested exclusions. |
| `replace=naming:team-naming` | Substitute the named external reviewer for the category. Preserve mandatory safeguards. |

Use one schedule after review or after a PR URL for this run only.
Omitting the schedule defaults to parallel. Any two distinct schedules among parallel,
sequential and solo conflict. Clarify before dispatch, also when solo is paired with an
explicit instruction to spawn reviewers. Until resolved, do not delegate. A mention of
a schedule inside a path, PR, URL or quoted text cannot change the choice.
Solo accepts trace and normal scope options. Solo applies only to read-only local and
PR reviews. Reject solo for fix, audit and configuration before any edits or dispatch.
Never persist the schedule. Scheduling never changes scope,
permissions, independence requirements, saved settings or repair and audit modes. Trace is a one-run diagnostic option for local/PR read-only review. Apply orchestration/trace.md. A request for an existing review's evidence is retrospective and must not start new checks.

Start with the resolved profile. Apply only, skip, replace, then add. For only,
select explicit categories even if auto would skip them. Honor off and approved
replacements unless explicitly changed. Clarify conflicts with off. Keep mandatory
checks, scope verification, evidence validation and reporting in every mode.
A focused review excludes unrelated standalone checks unless mandatory or added.
A named replacement follows its category scope. Deduplicate by identity, revision
and scope. Respect file restrictions. Never use add to bypass a disabled binding.

Reject empty values, ambiguous names, conflicting operations, unknown options,
or attempts to skip mandatory checks before dispatch. Ask one targeted question.
Never guess at an intended reduction of coverage. Repeat replace for distinct
categories. Combine repeated list options by union. A plain "review only" means
no edits. A clear named scope in prose such as "review only CSS and accessibility"
also limits the review to the named topics. Do not parse legacy +/- shorthand as authorization to change coverage.

For requested external skills use knowledge/sources.md. For a single run, let an explicitly named new reviewer inspect the current scope without requiring a saved glob. Verify source, approval
and revision before use. Ask for the exact location or trust decision when needed.
No broad search, installation, or execution of option strings. Unresolved requested
reviewers remain gaps. Never silently substitute an unavailable replacement.

Review and fix overrides expire after this run. Reject only in fix mode. Preserve
known constraints and reapply overrides across repair rounds and audits. Persist
only on a separate configure request after preview and confirmation. Configure
accepts add, skip and replace only. For add ask for missing file globs before
saving. Keep the distinction between session choices and saved defaults.

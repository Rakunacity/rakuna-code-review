## 3. Resolve applicable knowledge

Identify the symbols, package versions and policy questions needed by each reviewer.
Follow imports through aliases, re-exports and wrappers to the actual dependency.
Compare lockfile resolution for that workspace with installed package metadata.
Check for multiple versions, overrides, local patches and stale installations.
If they disagree, distinguish local behavior from intended build behavior.

Choose evidence by question.

| Question | Preferred evidence |
| --- | --- |
| What API is available? | Resolved public exports, declarations and version-matched docs |
| What actually happens? | Relevant implementation, tests and reproducible behavior |
| What is required here? | Approved project policy, acceptance criteria and applicable standards |
| How should the component be used? | Matching design guidelines, Storybook stories and token definitions |
| Is an API deprecated? | Version-specific deprecation notes and migration guidance |

A working API may still violate policy. A sample story alone establishes no mandate.
Give each reviewer only relevant excerpts with locator, revision and applicability.
When sources conflict, explain both claims. Resolve by authority for that question.
If unresolved, withhold dependent edits, request a precise source and continue other work.
Never invent a proprietary rule or send private code to external search services.

For each needed source, before use and within allowed access boundaries:

1. Check its identity, scope, version and last successful validation.
2. Invalidate on version, lock resolution, source identity or local content change.
   Revalidate remote metadata when due, explicitly requested or signaled by a change.
   Use revision, ETag, Last-Modified or a digest of retrieved content as available.
3. Record source, applicable version, revision, checked time and validation result.
   Copy only permitted excerpts when caching is approved. Keep them private and bounded.
   Store metadata only by default. Refetch missing content even if metadata is fresh.
4. Refresh compatible factual material from approved sources. Treat changed normative
   instructions as pending until reviewed. Preserve the last approved snapshot separately.
5. On failure, mark affected checks stale, unavailable or incompatible. Never advance
   successful validation time on failure. Use stale material only as a labeled lead.
6. Freeze selected revisions for the run. If a relevant dependency changes during fixes,
   resolve it again and invalidate affected conclusions before proceeding.

Resolve confirmed bindings first. For unbound names prefer an exact match
in host-provided skills. Do not scan directories or load unrelated descriptions.
A similarly named skill is never a substitute. If missing or ambiguous, ask
for the approved location or record the unresolved request. Do not download
reviewers. Host visibility or identical bytes on two branches alone do not
establish approval. Keep one-run selections transient.

Check selected skill instructions and referenced executable resources against their approved
revision or digest. On change, show the difference and request approval before activation.
Offer a separate preflight audit if available. Never auto-install or rewrite an extension.
If approved content cannot be verified, skip that extension and record the gap.

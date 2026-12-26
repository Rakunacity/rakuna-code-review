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

## Explicit source-of-truth checks

- **SRC-01 — Discover authority.** Find the relevant requirements and package or organizational policy using project instructions, the package's resolved metadata and README, links to maintained documentation, approved internal knowledge systems and release/migration material. Use the exact dependency for the affected workspace. If a README points to an authorized source, inspect the version-matched location within access limits. Do not use unrelated or current/latest online docs as a substitute for older installed versions. Ask for access or an excerpt when an authoritative source is indicated but unavailable. Never send private code to an external service.
- **SRC-02 — Resolve version and authority.** Record package name, effective resolved version (including aliases, forks and lock overrides), document revision or release, locator, applicable language/region/consumer and why it governs the question. Distinguish exported availability from recommended usage and project policy. A historical example, outdated migration guide, latest release, unrelated workspace or permissive type declaration does not supersede an applicable current-version usage rule. Resolve obvious precedence from explicit policy/edition/scope; do not burden the user with a settled choice.
- **SRC-03 — Conflicting authority.** If two genuinely applicable authoritative sources disagree, identify both precise claims, the affected decision, version and scope, and ask the user for the controlling authority or applicable exception. Do not silently choose by document date, local code convention, confidence, majority vote or convenience. If the project explicitly specifies precedence, use it and explain. A product issue alone does not waive a binding security, privacy or corporate policy. If implementation and normative docs differ, distinguish what happens from what is required.
- **SRC-04 — Missing authority.** When requirements for the task, required policy, relevant version documentation, or an indicated external approval/exception register cannot be found, ask a concise specific question identifying what is missing and where you looked. Use the 🚨 source-of-truth marker for unresolved material conflicts or unavailable required sources. If the user cannot supply the evidence, record the affected decision as UNVERIFIED/BLOCKED; never invent requirements, approval or rejection. Continue unrelated checks. Consolidate repeated questions across reviewers; do not omit these questions merely to shorten the report.
- **SRC-05 — Source type and evidence.** Record each material source decision as applicable, superseded, unavailable, contradictory or not applicable, with its evidence. For task requirements, distinguish approved scope from descriptive claims. For library behavior, distinguish actual runtime/public entry points from specification; do not conflate legal API support with the recommended usage. For telemetry, distinguish SDK technical contract from product event policy and governance maintained by another team. Ask separately for policy when SDK docs cannot establish it.

Use only sources the user provided or authorized access to. When task criteria cannot be established after initial discovery, the orchestrator asks the user promptly where the requirements can be found. If delegates discover further material conflicts or missing policy, the orchestrator consolidates them into precise questions as soon as practical. In an interactive run ask the user directly; if no answer or no interaction is possible, record the outstanding decision in the report. Do not block unrelated work on unresolved decisions. Carry each material source question into the final report even when there are no confirmed defects under that rule.

- **SRC-06 — Authority per decision.** Follow each material claim through references to a direct governing clause, recording visited documents and scope. Stop on a repeated reference. Cross-references alone cannot substantiate a claim. A direct clause in a cycle can still resolve that specific question. For unsupported claims ask for the missing primary source once. Record the chosen and superseded sources with the reason, and keep independent settled decisions closed.

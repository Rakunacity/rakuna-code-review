# Private rule evidence and trace mode

Rule-level evidence is part of normal review. Trace only makes that ledger visible. The explicit read-only option trace does not change coverage selection, permit extra tools, alter the target, or grant access beyond the original scope. PR drafts remain unbranded and contain no private run metadata. Never look up an examiner's key, other runs or unrelated sessions.

## Record guide reads and application

Before review record the actual loaded skill identity, version and location when requested and observable, execution mode, snapshot/base/head, selected modules and intentional exclusions. In the private trace appendix use Unknown for hidden values. Identify actual subagents and assignments; distinguish successful guide reads from plans. Preserve the trace during the run. A marker or a guide read alone proves no application.

For every selected built-in module with rule IDs, derive the expected rule list from the actual guides; never infer IDs from a prior version. For a module without explicit IDs record its operative criteria separately. Record actual guide locator and rule ID, candidate inventory, applied source decision (when relevant), observation tied to exact project path/line/symbol, result and original finding references. Return concrete evidence for CLEAN and NOT APPLICABLE too. If a rule covers multiple candidates, name them or a verifiable common selector, and separate exceptions and unexamined items. The orchestrator also records SRC-01 through SRC-05 as applicable and reconciles questions from delegates.

Each rule/candidate outcome is FOUND, CLEAN, NOT APPLICABLE, PARTIAL, UNVERIFIED, SKIPPED or BLOCKED. FOUND requires a validated finding. Use CLEAN with an information reference for a demonstrated compatible change. For an unanswered material question use PARTIAL, BLOCKED or UNVERIFIED and link the question. If a separate fact is confirmed, record it on its own row. A module is COMPLETE only if all applicable candidate checks are supported and no material gaps remain. A guide token, repeated conclusion, unsupported claim or aggregate count cannot substitute for observations.

## Consolidation audit

Retain one row per original reviewer finding/question with reviewer identity, original ID and observation. Assign a final disposition: ACCEPTED (display number), MERGED (display number and shared cause), REJECTED (counterevidence and reason), OUTSIDE SCOPE (reason) or UNVERIFIED (missing evidence). Retain source questions and concrete affected items even when grouped. Reconcile with section 6 before final reporting. Do not infer consensus or completion from a plan.

## Trace appendix (private)

After the ordinary report include a compact separate appendix titled "Review trace". Include:
- Actual scope/revisions, skill identity/version/path if requested, selected modules, actual host-visible reviewer contexts and guide reads.
- Rule ID, guide path, responsible reviewer, affected project item(s), source/version, concrete observation, outcome and final finding number or explicit gap. Group only with named candidates or verifiable scope.
- Disposition matrix for original findings/questions. Show counts and all dropped/unresolved IDs with reasons.
- Missing, partial, unavailable and unverified rules, along with observed concurrency and actual metrics only if available.
- Summary of FOUND, CLEAN, NOT APPLICABLE, PARTIAL, UNVERIFIED, SKIPPED and BLOCKED; count rule/candidate rows separately from modules and agents.

These are agent-reported records, not a cryptographic proof. The rule ID and guide location help correlate tool history with application evidence. Never fabricate source locations, markers, reads, timing, model, token usage, costs or agent results. Do not truncate unresolved items silently. If output limits prevent the complete appendix, identify what is missing and make the remaining trace available on request in the same session. Do not claim a complete trace while records are missing.

For a retrospective request use only existing in-session evidence, including actual original reviewer returns if still accessible. Do not reconstruct missing records, reread project code, start new reviewers or alter the prior review. Say what evidence is no longer available.

## Reconciliation at handoff

Show a compact table per reviewer with separate finding and question totals. For each partition, received = accepted + merged + rejected + outside scope + unverified. Count each original ID once. Split a mixed claim into child IDs before counting and show the parent-to-child mapping separately. A link to multiple final numbers never creates more votes. Record answered questions as accepted with a decision reference, duplicate questions as merged with the controlling question ID. Cite counterevidence for rejections and a scope reason for exclusions.

For every blocker reference the actual disproof checked and why it failed. Show recovered omissions and unresolved contradictions. Compare expected versus accounted candidate checks separately from the disposition totals. Compact ranges require an unambiguous mapping. If source records, counts or mappings are unavailable, use Unknown for affected totals, identify missing IDs where known and mark the trace INCOMPLETE. Never manufacture counts from the final report or call a correction a merge solely to balance totals.

For explicit solo, use `TRACE-R2 contexts=1` with one row named `solo`, even if
there are no findings or questions. Count distinct original IDs in the shared ledger
once across all passes. Keep separate module and rule evidence. The reviewer context
includes the current agent, while the subagent count excludes it. If actual execution
violated solo, report the actual contexts and flag the deviation instead.

Use a single fenced text block with this exact first line in the private appendix. Use one line per actual reviewer context (including solo passes with original findings), no spaces within fields. Use stable aliases and give the context count independently from the launch log. Supply numeric counts or Unknown. Use the same disposition order for both lists. Keep the evidence mapping above. Do not execute a checker during review.

```text
TRACE-R2 contexts=<count>
<alias> findings=<received>/<accepted>/<merged>/<rejected>/<outside>/<unverified> questions=<received>/<accepted>/<merged>/<rejected>/<outside>/<unverified>
END-TRACE
```

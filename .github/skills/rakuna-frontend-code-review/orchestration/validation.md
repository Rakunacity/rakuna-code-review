## 6. Validate findings before fixing

Maintain one record per root cause. Use stable IDs such as F1 across iterations.

| Field | Required content |
| --- | --- |
| Location | Path, line or symbol, affected consumer |
| Evidence | Trigger, expected vs actual behavior, trace or rule and source revision |
| Classification | Correctness, security, mandatory standard, best practice, preference or suggestion |
| Impact | Blocking, major, minor or advisory, with concrete consequence |
| Origin | Introduced, worsened, pre-existing, fixer regression or unknown |
| Decision | Fix, defer, reject or request evidence, with reason |
| Verification | Test or inspection that would disprove the claim |

Validate high-impact claims independently where possible. Challenge each with a counterexample.
Merge duplicates by root cause and affected behavior, retaining reviewer attribution. Group related findings only if each distinct affected candidate, mechanism, concrete consequence, source, and remedy remains visible. Never discard a supported finding because of low severity, lack of votes or overlap in a file/category. Keep distinct failures on the same line separate. Resolve incompatible proposals against
the task contract and verified evidence. Escalate genuine policy conflicts without guessing.
A reviewer vote alone never establishes correctness.

### Challenge and reconcile before numbering

1. Compare the initial item inventory plus discoveries with the union of observations. For each uncovered item identify its owner and recover it below. In particular, join component and operation results by actual consumer and state across implementation, story, docs and test. One passing column cannot fill a missing column. Compare retired surfaces against retained shared code and public aliases. Use only rows within selected scope.
2. Split compound claims before merging. Match trigger, affected surface, mechanism, consequence and remedy. Preserve every distinct affected path, state, field or supported consumer in the final text or a linked row. An implementation defect, a misleading public example and an ineffective test can require separate actions. Test the consolidated text against the original evidence: could a reader locate each affected item and verify its fix? Restore lost details or split the finding.
3. For every proposed BLOCKING result recheck the cited path and contract yourself. Look for the closest disproof (guard, alternate caller, scope boundary, alias, applicable exception or different effective version). Record the observation that decides severity. If a source conflict alone determines harm, retain a question and withhold that verdict. An independent demonstrated risk can stand. Keep accepted compatible migrations in a separate information list even when no action is needed.
4. If the original mechanism was false, reject that claim with counterevidence. Give a corrected, independently established cause its own attribution and link back to the rejected ID. Never count it as a confirming vote. Resolve every contradiction between a clean claim and an adverse one, or mark the affected check UNVERIFIED. Never target a specific rejection rate.

### Reconcile coverage before deciding the verdict

Use the checklist before accepting findings, editing or reporting. First assign
each expected row a status from its actual result, including solo work.

- COMPLETE — all applicable items have traceable checks and results. Judge against the requested scope. A static check can finish with source evidence. Record unobserved runtime behavior separately. When a conclusion actually depends on unavailable runtime or policy evidence, keep that item unresolved.
- PARTIAL — only a subset was assessed. Identify the remainder.
- SKIPPED — selected but omitted. Explain why.
- BLOCKED — a missing prerequisite prevented the required check.
- UNVERIFIED — claimed work lacks evidence sufficient to establish coverage.

1. **Check selection again.** Start from the actual diff, affected consumers and
   user requests, independently of the planned rows. Compare with catalog
   triggers and exclusions. For example, changed interactive controls trigger
   accessibility even if the first plan omitted it. Apply the same profile,
   focused scope, off, replace, extend and mandatory rules. Append missed
   assignments with the reason. Never shrink the original expected set.
2. **Check evidence.** Match every row to its scope, applicable rules and
   triggered guides. A file read, unrelated finding or sample of a larger set
   cannot close a row. Reconcile applicable guide rule IDs against the candidate inventory. For each rule require a locatable observation per affected candidate or a supported common selector; record non-applicability with specific evidence. Where explicit rule IDs exist, a generic module result without those records is UNVERIFIED or PARTIAL. A clean check needs a concrete observation. For a CSS
   cascade finding require the visual guide and distinguish inference from
   observation. Flag absent returns as SKIPPED and unsupported claims as
   UNVERIFIED. Keep disabled and inapplicable topics outside totals with reasons.
3. **Recover before reporting.** For each recoverable gap, actually perform
   the missing work using sections 3–5 on the same revisions. Include newly
   discovered checks. Request only missing scope or evidence. For explicit solo, recover only in the current context. Keep any mandatory
   independent check BLOCKED. Otherwise a permitted local pass suffices unless
   independence is required. Preserve mode, permissions,
   trust and source checks. Do not repeat a blocked action or relax a constraint.
4. **Reconcile again.** Merge new findings by root cause. Update each original
   row once, retaining its prior status and new evidence. Repeat steps 1–2. Return to step 3 only for fresh recoverable gaps.
   Stop when complete, when no new evidence is possible, or after one recovery
   attempt per assignment and at most two recovery passes per round. These
   passes do not reset the budget or count as writer rounds. Never retry
   completed scope. On a changed revision invalidate affected results and
   report the mismatch instead of combining snapshots.

Cross-check every original returned finding and material question against the consolidated output. Record accepted (final display number), merged (display number and shared root cause), rejected (counterevidence and reason), or outside scope (reason). Unsupported findings remain a named verification gap where material. Restore missing supported findings before sending; do not let count, formatting or output minimization suppress distinct evidence. Keep source questions marked 🚨 visible even if other findings establish OPEN. If a report-size limit prevents inclusion, explicitly identify the omitted IDs and coverage limit. Never label a truncated review complete.

Record recovered and remaining gaps. COMPLETE + PARTIAL + SKIPPED + BLOCKED +
UNVERIFIED must equal the final expected count. If the inventory or arithmetic
cannot be established, report UNKNOWN coverage. An unresolved expected check
or unknown inventory prevents VERIFIED. Withhold dependent fixes. Preserve
OPEN for confirmed defects, otherwise use INCOMPLETE. For a retrospective
evidence-only request, do not rerun checks or reconstruct missing evidence.

### Verify origin and attribution

Before calling a defect pre-existing, trace the same trigger through the base and
current revisions. Record the base revision, path or symbol and prior observable
outcome. Check callers and data together, including indirect lookups. A pre-existing
helper can acquire a new failing caller. Mark increased impact as worsened. If the
comparison is inconclusive, report origin unknown and the missing evidence. Keep
confirmed current harm visible without claiming the change introduced it.

When combining reviews, record a compact internal matrix by finding and reviewer.
Link each entry to returned evidence, including relevant coverage notes. Mark
confirmed (correct mechanism and outcome), partial (unsupported or wrong cause),
contradicted (counterevidence), or unassessed (silent or outside scope). Recheck
partial and conflicting claims against the code. Keep the original attribution
even if you repair the explanation. Record orchestrator additions separately.

Only count distinct independent submissions with confirmed evidence. Do not count
the orchestrator, repeated passes, agreement on symptoms alone or inferred votes.
If original returns or independence cannot be verified, omit consensus claims.
One reproducible trace can establish a defect even without agreement.

For public or potentially shared retirement decisions, honor consumers.requireDiscovery
(default false). When true, collect once per scope the known projects, unknown external
consumers, pinned versions and approved usage evidence. Reuse prior confirmed answers.
Ask only for missing facts. This never grants access beyond consumers.mode or approved
roots. If unanswered or incomplete, report unverified consumer usage and continue
contract comparison. Block removal, not independent checks.

Apply this validation gate to ALL reviewers, including replacements and extensions.
Respect confirmed server keys and unchanged pass-through terminology. Reject cosmetic
churn, redundant mapping and automatic edits to serialized keys or published names.
Keep material but unproven semantic ambiguity advisory as “Potential Naming Issue”.
Preserve evidence of actual contract violations and wrong values as separate defects.

Before accepting any deletion, resolve public API and dynamic-use evidence first.
A possible contract or side effect vetoes automatic removal even with a disabled or
unavailable reviewer. Never infer removal authority from missing internal callers.
Treat a confirmed minimal or balanced comment policy as an adopted style rule only
inside authorized scope. No incidental repository-wide cleanup.

Accept fixes for verified in-scope defects and applicable mandatory violations.
Apply stylistic changes only when requested or explicitly adopted in the profile or project.
Keep optional suggestions out of the fix loop. Do not promote preference to blocker.
Treat missing review coverage as a report limitation, separate from defects in the code.
When no fixes qualify, skip the fixer and verify the overall outcome.

For read-only review go straight to section 9. For local repair and audit use the selected mode files for sections 7–8.

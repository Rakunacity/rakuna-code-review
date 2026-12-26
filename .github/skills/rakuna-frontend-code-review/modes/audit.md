## 8. Audit fixes and control convergence

Use a fresh read-only Fix Auditor independent of the writer whenever available.
First inspect the patch against original intent and consumers, then reconcile every accepted ID.
Compare original task changes, each fix delta and the cumulative final state.
Re-run decisive checks independently where feasible. Inspect test changes for reduced coverage.
Verify both the failing scenario and a neighboring case that used to work.
A fresh delegated auditor may complete an audit-only assignment directly without further delegation.
Record each ID as verified, partial, unresolved, regressed or unverified and cite evidence.
After a deletion, verify newly orphaned dependencies to a fixed point within budget.
Preserve shared dependencies and report unresolved candidates. Do not extend write scope.
After each patch check affected critical journeys and negative paths. Verify old request
keys, public aliases and serialized values still match contracts. When naming is enabled and the selected reviewer covers drift,
reassess stale names after behavior changes with the selected reviewer.
After EVERY writer batch compare changed behavior to its comments, JSDoc and examples,
even outside the diff. Check for new narration, stale guidance and deleted rationale.
Check removed symbols against entry points, registries and side effects. Reconcile
contract changes with the public API findings. Report discrepancies even if the optional
style pass is disabled. Preserve mode prohibits comment edits.
A passing test unrelated to the original trigger cannot close the finding.

Route repeat checks by impact. A local rename reaches imports, exports and dynamic consumers.
An effect change reaches async behavior, cleanup and relevant UI states.
Repeat all applicable reviews for broad or uncertain impact, shared contract changes,
dependency changes or conflicting evidence. Reassess extension triggers on newly touched files.
Always perform a final cumulative audit, even when repeat checks were targeted.

Reconcile audit checks using section 6 before closing any repair. Recovery never authorizes writes.

Count each writer batch as one round. Default cap is three, including the first batch.
Track open root causes, behavioral evidence and patch fingerprints.

- Stop on verified resolution. Never spend a round on optional suggestions alone.
- Stop a stalled branch if a patch repeats, a change oscillates or a round produces
  no measurable progress on the same cause. Explain the obstacle and next decision.
- Route new verified regressions through section 6 within the same budget.
- At the cap, perform the final audit and report remaining risks. Never reset the budget.
- If a repair worsens behavior, safely undo only that attributable edit when possible,
  preserving concurrent changes. Verify the restored state. Never claim an untested rollback.
- A later fresh auditor can be independent. A writer rechecking its own work
  cannot. Without an independent audit, report the self-check and leave repairs
  unverified. Use INCOMPLETE unless OPEN applies.

In audit-only mode report all outstanding work without performing edits or rollbacks.

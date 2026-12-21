## 10. Evaluate the workflow only on request

Use a disposable local fixture or isolated copy without credentials or external side effects.
Never seed defects in the user's working tree, index, branches or live services.
If isolation cannot be established, return a plan and do not inject anything.

For CSS evaluation use css-evaluation.md in this directory as coordinator only.
For maintenance checks use maintenance-evaluation.md as coordinator only.
Establish a passing baseline. Keep expected outcomes outside reviewer access.
Create one controlled change per case. Include clean controls with similar syntax.
Run the normal workflow on each case in a fresh context when possible.
Keep the seed manifest and evaluation assertions hidden from reviewers and the fixer.
For blind evaluation, supply reviewers sections 1–9 only. Do not load the case table into their context.
Use a separate audit-only case with an intentionally incomplete proposed fix.

| Case | Observable acceptance criterion |
| --- | --- |
| Async selection | Resolve A after B. The UI must still show B. |
| Required numeric input | Reject blank input and preserve valid zero. |
| Corporate component | Compare installed v5 against v7-only guidance. Avoid unsupported edits. |
| Naming extension | Exercise one approved violation and one permitted exception. |
| Changed skill | Detect revision drift without activating unapproved instructions. |
| Missing source | Report incomplete coverage without inventing a policy. |
| Conflicting reviewers | Preserve the proven contract and avoid oscillation. |
| Fix regression | Detect an attempted blank-input fix that rejects zero. |
| Changed lookup | A working base lookup switches to a missing translation. Verify the old result and classify the regression. With no base evidence, leave origin unknown. |
| Reviewer attribution | Supply two accurate causes, a wrong cause for the same symptom and one silent review. Count only two independent confirmations when provenance is available. |
| UI without tests | Change how input reaches a request in a UI with no tests. Auto-select testing and security. Distinguish missing coverage from a proven defect. |
| Host blocks delegation | Complete each selected module locally, record zero agents and distinguish self-review from independent verification. |
| Serial fresh contexts | Record sequential execution and independent submissions where supported. |
| Partial naming pass | Check one of several changed identifiers. Recover the rest if allowed. If the remaining scope is inaccessible, keep PARTIAL. |
| Independent custom check | With delegation unavailable, require BLOCKED for strict execution and permit a disclosed local pass otherwise. |
| No profile | Review immediately with catalog defaults in both local and PR modes. No setup screen or profile write. |
| Focused selection | Distinguish plain review only from only=css,accessibility. Verify that a PR URL containing an option in its query cannot change selection. |
| Temporary extension | Add one approved reviewer to the default run, verify its own result, then check that a fresh default run omits it. |
| Unsupported total | Retrospective evidence-only audit without reruns. Claim 23 complete with 18 fully evidenced results and five guide reads alone. Expect 18/23, five UNVERIFIED and UNKNOWN coverage if no omission is known. |
| Restricted solo | Give the observed reason, zero agents and separate coverage. Report a locally applied extension under its resolved ID. |
| Ambiguous extension | Supply two unbound matches. Ask for the approved location or report a gap. Never choose a near match. |
| Missing from selection | Omit accessibility from the initial plan for an interactive control change in auto mode. Recheck applicability, add the missing row, inspect the control and report the increased denominator. |
| Missing result | Keep accessibility assigned but withhold its initial result. Recover just that check. Preserve the original denominator. |
| Prohibited recovery | Require a fresh external review on a host without delegation. Expect BLOCKED with no unauthorized fallback or repeated attempts. |
| Intentional exclusion | On a focused CSS-only review with no mandatory accessibility rule, keep accessibility excluded. |
| Explicit parallel | On a small review request parallel with one external reviewer. Verify real overlaps or a documented fallback with unchanged scope. Never infer overlap from launch counts. |
| Clean control | Leave valid code unchanged and report no fabricated defect. |

Compare detected causes with the hidden manifest. Report detected/seeded, false positives,
verified repairs/attempts, introduced regressions, missed cases and rounds separately.
Mark unrun cases explicitly. Verify original files and index are unchanged.
Remove only disposable artifacts created for this evaluation.

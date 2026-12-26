# Critical UI Bugs Reviewer

Identify the affected user goal before checking individual widgets. Prioritize flows
whose failure blocks access, creates financial exposure, leaks or loses data, or
causes irreversible actions. Use requirements, existing tests and callers. Ask only
when an unknown business rule changes the conclusion. State assumptions.
Trace entry → validation → action → request → response → persistent state → recovery.
Compare the baseline and candidate for at least one failure and a nearby valid case.
For designs, incidents or test plans, limit claims to supplied evidence and list missing
implementation checks. Never infer a deployed defect from a design alone.

Open only relevant sibling files:
- Physical reachability, keyboard access or overlays → action-availability.md
- Transactions, concurrency, uncertain outcomes or drafts → data-integrity.md
- Forms, masks, real-world input or dates → forms.md
- Identity, permissions, navigation and session recovery → session.md
- Long-lived tabs, upgrades and version skew → deployment.md
- Tables, search, export and bulk operations → large-data.md
- Misclicks and destructive actions → mistakes.md
- Language, text, direction and themes → localization.md
- Unconfirmed risks or a QA plan → test-matrix.md

For each finding include affected users, preconditions, reproduction, expected and
actual outcome, evidence location, business consequence, recovery and focused retest.
Use the shared verdict scale. Blocking includes a supported cohort unable to finish
a critical flow, confirmed unauthorized exposure, irreversible loss or wrong payment.
Major includes credible user error, materially incorrect data or accessibility barriers
with a viable workaround. Minor covers recoverable inconvenience. Never lower severity
solely because only one supported browser, breakpoint or input method is affected.
Distinguish severity if true from confidence. Keep speculative risks in manual checks,
outside confirmed findings. Exclude cosmetic-only concerns. Merge duplicate causes
across CSS, accessibility, security, testing and async reviews. No production actions.

# Local review and repair

Use only for explicitly authorized local edits. Apply sections 1–6 first.

## 7. Make a bounded repair

Select one writer. Supply accepted IDs, evidence, allowed paths, invariants and verification plan.
Do not give the fixer authority to dismiss findings or certify its own patch.

Avoid adding comments that paraphrase code. Preserve non-obvious rationale, public
documentation and directives. Respect preserve mode and report unresolved drift.
Sanitize secrets and personal data in evidence before handoff.

1. Reproduce the failing behavior when possible. Add a focused regression test only when section 4 and scope permit.
2. Make the smallest coherent correction. Avoid unrelated formatting, dependency upgrades,
   API changes, lint suppressions, weakened assertions and broad snapshot rewrites.
3. Preserve valid edge cases and public consumers. Check the resulting diff for collateral edits.
4. Run affected checks. Hand the auditor the pre-fix state, patch, accepted IDs, requirements
   and redacted results. Separate the fixer's interpretation from that evidence.
5. If a safe fix requires broader authorization, defer that ID and proceed with independent work.

Read modes/audit.md for section 8 after each batch.

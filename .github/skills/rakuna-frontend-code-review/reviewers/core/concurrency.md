# Concurrency, cancellation and operation lifetime

- **CON-01 — Re-entry and coordination.** Trace repeated clicks, keyboard submission, programmatic entry and parallel requests. Prevent duplicates when operations are exclusive; a disabled-looking button or a render-delayed flag may be insufficient. Verify guards at callers and the authoritative operation boundary. Allowed independent operations must remain independent.
- **CON-02 — Request identity.** Check stale closures, identity changes, query keys, cache partitioning, out-of-order responses, unmount, cancel and close/reopen. Abort where supported; otherwise invalidate or ignore stale completions and protect a new session. Check shared loading counters against all in-flight work, not just the first promise to settle.
- **CON-03 — Lifetime and atomicity.** Trace the complete promised operation including required follow-up calls, acknowledgement and partial failures. Pending must not clear prematurely. Ensure retry, cleanup and failure paths do not repeat already committed non-idempotent effects; do not invent server guarantees.
- **CON-04 — State transitions.** Compare actual transitions with the requirements for loading, success, failure, cancellation and retry. Report realistic timelines, stale data or duplicate effects with a concrete interleaving. Separate a potential hazard requiring server evidence from a confirmed client issue.

Record the operations and interleaving inspected, results for applicable rules, and a valid case such as independent request identities or an existing guard.

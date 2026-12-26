# Error handling and recovery

Trace each changed operation and affected consumers across all failure exits and its successful path. Compare the baseline and the actual API contract.

- **ERR-01 — Failure coverage.** Inspect rejected promises, thrown errors, synchronous failures, non-success HTTP and application-level refusal, validation, parsing/decoding/body read, partial failures and timeouts. A handled transport result can still be a business rejection. Identify missing catch or silently swallowed errors and observable impact. Do not treat expected user cancellations or validation as unexpected incidents by default.
- **ERR-02 — Recovery.** Check busy/pending cleanup on all terminal paths and preserve useful error state, retry action, last confirmed results and user context. Ensure successful retry clears stale errors. Never report a failure or partial result as success.
- **ERR-03 — Diagnostic integrity.** Preserve error identity, stack and cause when needed; avoid replacing a useful failure with a vague message or exposing secrets. Identify current project reporting conventions and route reporting-specific rules to the telemetry reviewer when selected. If telemetry is absent, do not invent a vendor requirement.
- **ERR-04 — Isolation.** Ensure an optional subsystem failure does not unnecessarily take down the host or unrelated UI. Check error boundaries for rendering failures where appropriate, and explicit async/event error handling for paths boundaries cannot catch. Establish the intended boundary from actual user flow.

Return specific operation, failure trigger, expected and actual recovery, source of contract, and a valid nearby case. Record each applicable rule and its coverage.

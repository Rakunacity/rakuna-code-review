# Runtime and consumer evidence

Use approved read-only evidence or user-provided summaries only. When permitted, consult
aggregate telemetry, call logs, metrics, flag history and organization-wide search.
Do not export private code or request sensitive logs. Never add instrumentation during
review. Record revision, environment, date range, sampling, retention, outages, alternate
names and seasonal or infrequent callers. Zero observed traffic is not proof of non-use.

For each public candidate list checked and unavailable consumers, pinned version,
entry point and evidence. Distinguish observed use (repo/path or aggregate signal),
no use found in the checked scope and unverified use. Compare versions before attributing
calls to the candidate release. No access or unknown external callers means unverified
external usage. Preserve confirmed contract changes as separate findings.

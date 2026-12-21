# Configuration, flags and maintenance notes

Compare environment keys, runtime configuration and defaults with readers, writers,
validation schemas, generated clients, deployment templates, build-time replacement,
dynamic key construction and older deployed versions. Inspect key names only.
Do not read secret values. Check fallback behavior before proposing removal.

For constant flags, verify rollout across tenants, regions, supported versions and
rollback windows. Distinguish kill switches and staged rollouts from retired flags.
Plan branch and flag retirement together, accounting for older clients before removing
remote keys. Never repurpose retired identifiers. Unknown rollout means no deletion.

Flag orphan TODOs only under applicable policy or with evidence of obsolete guidance.
Preserve unresolved ownership questions. Route stale text to comment review if enabled.

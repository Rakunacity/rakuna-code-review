# Contract ownership

Preserve wire spelling including typos, case, abbreviations, query keys, enum values,
generated DTOs and serializer names. Never edit generated code. Accept exact pass-through,
destructuring and request round trips, including shelvLocaton if confirmed by schema.
Do not demand a comment, DTO or alias for cosmetic reasons. Respect existing adapters.
A masked label used as a payment ID is a correctness issue even if the spelling matches.

A client SDK may mirror its server. For a standalone library use its documented public
contract. Check aliases, package entry points, re-exports and known consumers before
suggesting changes. Route breaks to compatibility even when naming is off.
With preserveBackendNames or preservePublicApiNames false, allow discussion of local
aliases or a future compatible migration respectively, only for evidenced ambiguity.
With avoidRedundantMappings false, consider optional mappings with concrete benefit
and tested round trips. No setting authorizes cosmetic churn or external renames.

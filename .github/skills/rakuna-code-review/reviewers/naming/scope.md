# Scope and edit safety

Read from a maintainer's perspective at imports and call sites. A short item inside
a two-line map can be clear. A shared prop with multiple plausible meanings needs
stronger context. Check file names against responsibility, routing and case-sensitive imports.

Only perform mechanical local renames in authorized fix scope with proven semantics,
accepted policy or explicit request and verified references. Inspect shorthand object
keys, destructuring, reflection, string lookups, telemetry, templates, tests, dynamic
imports and consumers. Preserve serialization explicitly. Never alter UI copy, external
keys or predicates to match a name. If uncertain, leave a recommendation only.

For a rename, trace the concept in one pass across definitions, imports, aliases,
files, stories, fixtures, types, DOM IDs, test selectors and docs. Check folder conventions
against local evidence. A misplaced fixture can make maintainers update the wrong example.
Keep intentional re-exports, stable IDs, compatibility aliases and cross-layer translations.
Coordinate authorized changes only. Record remaining dependencies outside edit scope.

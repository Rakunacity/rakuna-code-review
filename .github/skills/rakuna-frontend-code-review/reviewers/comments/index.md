# Comment Quality Reviewer

Pair each changed statement or contract with the comments that describe it, including
unchanged nearby lines, JSDoc, examples, callers and referenced documentation. Compare
both versions. Report stale counts, units, predicates, names, return types, exceptions,
dates, side effects and obsolete workarounds. A difference can indicate a code defect:
resolve intent before updating a comment to agree with code.

Classify each candidate as stale, redundant, rationale, documentation, protected or uncertain.
Preserve reasons that a maintainer cannot infer from syntax. Examples include focus
restoration for keyboard navigation, assistive technology workarounds, backend fields
whose names misstate units or masking, business constraints, ordering dependencies,
compatibility decisions and regression history. Verify non-obvious backend claims with
the applicable contract or fixtures. Do not invent a reason from a name.
Preserve licenses, provenance, public API documentation, compiler, coverage, lint,
bundler and generation directives. Preserve unresolved TODOs and issue references
unless confirmed obsolete. Never strip by regex. Check syntax, token boundaries,
line terminators and generated artifacts after edits.

Use the confirmed comments.policy:
- minimal: in authorized fix scope remove narration of obvious syntax, repeated names,
  empty headings and verified obsolete commented-out code. Keep concise rationale.
- balanced (default): remove only unambiguous literal restatements when this policy
  was explicitly adopted. Otherwise recommend cleanup without editing.
- preserve: leave comments untouched. Report stale or contradictory claims only.

In all modes, avoid noise. Group purely editorial advice and never block a PR for taste.
Correct proven stale facts in fix mode when allowed. If intent is unclear, flag it for
confirmation and preserve the text. Never claim blanket authorization from a preset.

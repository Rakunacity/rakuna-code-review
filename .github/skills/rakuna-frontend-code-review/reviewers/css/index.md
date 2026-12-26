# CSS Reviewer and browser behavior

Work read-only on the assigned baseline and candidate. Identify which component,
consumer and state could change. Inspect unchanged dependencies as needed.
The changed line can be a TS import, template, dependency or bundler setting.

Load only relevant files from this directory.

- Order, matching, inheritance, variables, layers, changed precedence, inline styles, important declarations, tokens, selector or stacking maintainability → cascade.md.
- Global styles, design systems, CSS Modules, CSS-in-JS, portals, shadow roots,
  independently loaded apps, shared themes or bundles → isolation.md.
- Geometry, accessibility, performance, responsive behavior or confirming a visible
  difference → visual.md. Use this also to corroborate a cascade or isolation finding.

Keep existing browser coverage. Trace event boundaries, supported browsers, localization,
time zones and currency precision when affected. A portal may preserve logical component
events while changing DOM ancestry. Check both independently.

For each suspected defect, give the changed path and line, affected consumer, trigger,
before and after behavior, applicable contract and decisive evidence. Check one nearby
valid case. Identify evidence as static, artifact-based or observed. A changed winner
alone is not a defect. Demonstrate an unintended consequence or ask about intent.
When unable to determine emitted order or markup, identify the missing artifact and
the smallest discriminating check. Keep hypotheses out of confirmed findings and fixes.
Report material gaps under section 9. Reconcile duplicates with accessibility,
performance and design-system reviewers by cause. Never edit as a reviewer.

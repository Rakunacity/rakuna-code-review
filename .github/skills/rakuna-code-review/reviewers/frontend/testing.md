# Testing

When tests are absent, trace the changed UI path statically and propose a
minimal regression check with a trigger and observable assertion. Core coverage
does not replace this pass. Lack of tests alone is no product defect.

Exercise user-visible outcomes and failure paths. Avoid mocks that bypass the
  behavior under review. Run relevant browser checks only in an authorized test environment.

Compare the test double with the dependency it replaces. Identify exactly which
event, validation, layout or rendering contract the double bypasses. A stub that
always resolves cannot verify the retry UI. State the uncovered behavior and propose
one focused check against the actual boundary. Treat this as a coverage gap unless
a reachable defect or binding test requirement is demonstrated.

Look for production changes that hide runner limitations. A shortcut that skips
drawing a chart under test can hide real rendering failures. Check supported runtimes,
SSR and intentional fallback paths first. Prefer a faithful test adapter or browser
test when appropriate. Never weaken production guarantees to get a passing test.

For changed stories check request handlers, fixture versions and expected initial state.
A deliberate offline scenario is valid. For newly visible content verify the real
lookup path, not just literal stub output. Report which screens were actually observed.
Static checks alone cannot establish what a browser rendered.

Trace a concrete trigger and a nearby valid case. Return evidence under section 6, or record the scope checked and any gaps.

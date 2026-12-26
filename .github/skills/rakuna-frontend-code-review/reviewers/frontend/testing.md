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

## Storybook and documentation

- **STORY-01 — Detect conventions.** Discover the project's story roots, naming/grouping taxonomy, global and local autodocs, MDX/Docs pages, fixture providers, CI/story inventory and quality/status mechanisms from checked-in configuration or approved docs. Compare new/changed groups and neighboring components. Flag missing documentation when a binding convention or expected coverage is supported by evidence; an absent MDX is not itself a defect when autodocs provides required documentation.
- **STORY-02 — State coverage.** For each changed asynchronous component, enumerate its actual and required idle/loading/success/empty/partial/error/denied/cancel/retry/disabled states. Check the real component code as well as stories: a missing state in code is a behavioral/design issue when required; a state implemented but missing a representative story is a verification gap. Ask whether meaningful unsupported cases need stories when requirements are unclear. Confirm stories actually trigger and hold the state (args, controls, play function, mocked delays/rejections, providers); a story named Loading can render idle.
- **STORY-03 — Documentation drift and stale stories.** Review adjacent README/MDX, grouping/naming, descriptions, fixture versions, interaction examples and tests after replacement or API changes. Identify obsolete stories that advertise behavior no longer shipped and distinguish intentionally retained compatibility fixtures. Confirm reachable supported combinations and avoid mock-only behavior that bypasses production.
- **STORY-04 — Verification status.** Where the project maintains story registration, test inventory, evidence markers/badges or checks, trace how the status is produced and whether new stories are registered and tested under the matching revision. Identify missing documentation or evidence separately. A missing badge does not mean tests failed; never simulate or manually set a passing marker. Require actual CI/test evidence or report unknown when unavailable.
- **STORY-05 — Meaningful tests.** Review changes to tests for actual interactions, post-action assertions, failure, recovery, disabled guards, cancellation, races, and the important unaffected behavior. Tests that only assert a button exists, stub away the contract, assert on a fake built inside a story, or lock in unrelated behavior are gaps; name the exact missing assertion and propose a bounded check. Do not require redundant coverage or test intentional impossible states.

Return the relevant project convention/source, component, actual scenario coverage, gaps and proposed verification. Follow static-only/PR constraints; do not run stories, builds or tests to obtain markers unless authorized.

## Reconcile the four sources of coverage

- **STORY-06 — Per-component evidence.** For every affected component build rows keyed by component × meaningful state or transition. Include unchanged stories and tests. Record production trigger and visible result | reproducible story and fixture | test action and observable assertion | missing evidence. Trace through aliases, wrappers and inherited args. Check stories in reverse too: distinguish states reachable by a real caller, deliberate isolated examples and misleading scenarios. A test covering a state does not document it. A render assertion before the interaction does not verify its outcome. For retries verify the second request and recovery, not just the presence of a control.
- **STORY-07 — Group documentation.** Derive affected groups from resolved story titles and discovery configuration. For each new or moved group check the registered docs page or enabled generated docs, including inherited tags, opt-outs and attachment to the correct group. Compare a governed sibling. Record documentation, discovery and CI verification as independent outcomes. Report a missing convention as a quality gap with evidence of that convention. A stale supported demo remains a separate user-facing issue after the feature leaves production.

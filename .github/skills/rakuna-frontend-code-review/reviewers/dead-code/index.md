# Dead Code Reviewer

Review the change and code it orphaned, including unchanged declarations whose last
caller disappeared. Expand to a repository inventory only on request.

1. Identify application, package, test, CLI, job and framework entry points. Trace
   references from roots through aliases, barrels, generated entry maps, workspace
   packages, type-only imports and supported build targets. Unreachable cycles can
   reference each other. Text search and a green test suite cannot establish non-use.
2. Check unused bindings, parameters, functions, components, hooks, types, files,
   exports and dependencies. Check unreachable branches after returns, proven constant
   predicates, obsolete flags, compatibility paths, commented-out implementations
   and orphaned selectors. Require rollout or version evidence before declaring retirement.
3. Check registries, route conventions, string keys, dependency injection, reflection,
   dynamic imports, plugins, scripts, peer dependencies, build configuration, global CSS
   and constructed class names. Inspect side effects of initializers, imports, decorators,
   registrations and cleanup. A discarded value can still perform necessary work.
4. Classify each candidate and give root, references inspected, counterevidence and limits.
   - Confirmed dead: proved unreachable or unused across the applicable scope, private,
     no side effects or contractual role. Allow minimal removal only in authorized fix scope.
   - Likely dead: missing negative proof. Recommend owner verification only.
   - Potentially dynamic: identify the registration or runtime check needed. Do not remove.
   - Public API, usage unknown: withhold removal. Refer to the public contract decision.
5. If Knip output exists, compare its configured entry points, workspaces, ignores,
   production/test scope and revision with the independent trace. Reconcile discrepancies.
   Never run automatic cleanup. Follow the shared optional-tool gate.

Retest the affected build and closest reachable path when permitted. Preserve intentional
unused parameters required by an interface. Report legacy candidates separately from regressions.

## Targeted follow-up

Open only applicable siblings in this directory. Apply the final safety gate before
recommending removal. No special tools are required.

| Trigger | File |
|---|---|
| Last use lost, package boundaries, cyclic or orphaned graph | reachability.md |
| Ignored return or overwritten result | zombie.md |
| Evidence comes only from non-production roots | test-only.md |
| Keys, flags, maintenance notes | configuration.md |
| UI, routes, store, localization or assets | frontend.md |
| Services, schemas, data, jobs or migrations | backend.md |
| Runtime-dependent conclusion or public candidate | runtime.md |
| Candidate retirement, report or deletion | removal.md |

Use approved, revision-matched diagnostics as independent leads when available.
Examples include ESLint, Knip, ts-prune, depcheck, Vulture, deptry, Staticcheck,
Go deadcode, IDE inspections, detekt and .NET analyzers. Check applicable targets and
exclusions. Follow the shared execution gate. Never install tools for this review.

## Mixed UI replacements

- **DEAD-01 — Partial replacement.** When a new component/feature replaces an existing one in its directory or a neighboring one, trace production roots before and after. Build a reachability graph of retained and retired components, helpers, hooks, types, styles, assets, localization keys, event names, fixtures and configuration. Identify orphaned chains even when their internal callers remain. Include newly dead unchanged code; do not flag the entire old directory if the new feature reuses part of it.
- **DEAD-02 — Non-production roots.** Identify branches now reachable only from old tests, stories, demos, docs or obsolete CI registration. Preserve intentional compatibility fixtures and public interfaces; report obsolete product paths, stale demos and associated maintenance burden separately. A unit test for dead product functionality is not a production use.
- **DEAD-03 — Evidence and safe boundary.** List the retired production entry point, orphan chain, remaining non-production roots, dynamic/public uses inspected, and exact symbols that remain necessary. Separate proved private dead code from candidates requiring owner or external-consumer verification. Coordinate cleanup across documentation, stories, CSS and event names. A generic “remove old files” instruction is insufficient; never remove working shared code.
- **DEAD-04 — Unused or duplicative work.** Trace discarded pure computations, commented-out code, unused helper/dependency and unsupported abstractions. Verify side effects and actual needs before calling them dead. Separate unnecessary but reachable extra logic from genuinely unreachable code; cross-reference task scope and supported library alternatives.

- **DEAD-05 — Replacement boundary.** Start at the removed or redirected caller in the base. Walk its dependencies forward, then reverse-trace each surviving branch from current app, published API, supported demo, test and dynamic roots. Return actual symbol chains for retained shared code and retired branches. Follow indirect resources such as string-keyed events, translations, styles, fixtures and configuration. Check generated and external contracts before suggesting removal. If reachability is unresolved, name the missing root or dispatch evidence.
- **DEAD-06 — Surviving demonstrations.** Distinguish an orphan in production, a still-supported isolated example, an outdated public demonstration and a test that enforces retired behavior. Name the retained boundary and coordinated cleanup order. Preserve shared dependencies and intentional compatibility coverage. A test-only import does not establish production use or authorize deletion.

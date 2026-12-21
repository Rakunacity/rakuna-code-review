# Non-production usage

Separate production, test, Storybook, documentation, developer-tool and build-time
roots. Trace indirect production calls through generators, emitted code and shared
fixtures. Record the actual referring files and whether a consumer ships the result.
A test-only helper may be intentional. A production helper reachable solely from its
own tests is a retirement candidate, even at 100% coverage. Verify external consumers,
public contracts, supported versions and owner intent before recommending retirement.
Never delete tests merely to make a symbol appear unused. Preserve valid fixtures,
examples, contract tests, build tools and regression coverage.

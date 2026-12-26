> **Experimental - in progress**
> Review findings and coverage claims before relying on them. Parallel execution depends on the host.

# Rakuna Frontend Code Review

Review frontend changes in React, TypeScript and Next.js projects. Check component behavior, accessibility, CSS, design system usage and public APIs across local changes or a linked pull request. Request fixes separately to run a repair cycle with a follow-up audit. The agent selects relevant checks from 28 built-in checks. Parallel execution depends on the host.

## Install and try it

Upgrading from `rakuna-code-review`? Back up local customizations, replace the old skill folder with `rakuna-frontend-code-review` and use the new slash command below. Existing project profiles keep their original location.

Copy the entire `.github/skills/rakuna-frontend-code-review/` folder into the same location in your project. Preserve any existing customizations. Open the project root in a fresh agent session and try the following request.

```text
/rakuna-frontend-code-review review
Review main...HEAD for regressions only. Use static inspection.
If the skill is unavailable, stop and tell me.
```

Replace `main` with your base branch. To inspect uncommitted work, omit the range. Confirm the session loaded the skill. If discovery fails, check the workspace root and the installed folder name.

## Quick commands · 4.3 RC3

A review now checks for omissions when combining specialist reports. A trace shows which affected items still lack evidence, why a blocker survived review, and how the reviewer handled conflicting claims. Component reviews compare the implementation, stories, documentation and test assertions separately. The built-in reviewer roster and parallel defaults are unchanged.

No setup is required. A bare `/rakuna-frontend-code-review` starts a read-only local review with parallel scheduling by default, subject to the host. Eight core checks are enabled by default. Other checks follow the affected code and its consumers. A saved project profile can override these defaults.

| Request | Result |
|---|---|
| `/rakuna-frontend-code-review review parallel` | Explicitly request the default concurrent schedule. |
| `/rakuna-frontend-code-review review solo` | One reviewer context, no subagents. Reuse evidence across all applicable checks. |
| `/rakuna-frontend-code-review review solo trace` | Same scope with a private evidence appendix. |
| `/rakuna-frontend-code-review review sequential` | Request one reviewer at a time for this run. |
| `/rakuna-frontend-code-review review` | Review local changes without edits |
| `/rakuna-frontend-code-review review trace` | Include a private per-rule evidence and finding-disposition appendix |
| `/rakuna-frontend-code-review review add=team-naming` | Include one extra skill for this run |
| `/rakuna-frontend-code-review review add=team-naming,team-ui` | Include two extra skills |
| `/rakuna-frontend-code-review review skip=naming` | Omit optional naming checks this time |
| `/rakuna-frontend-code-review review replace=naming:team-naming` | Use your naming skill instead of the built-in check |
| `/rakuna-frontend-code-review review only=css,accessibility` | Limit the review to CSS and accessibility, retaining required safeguards |
| `/rakuna-frontend-code-review configure add=team-naming` | Preview a lasting change and confirm before saving |
| `/rakuna-frontend-code-review configure list` | Show the full catalog grouped by topic |

Use `solo` for a single context, or `sequential` to allow separate reviewers one at a time. For a linked PR use `review pr <URL> solo`. A check requiring a fresh independent reviewer stays blocked under solo. Schedule choices last one review. Solo can reduce duplicated input, but large reviews can exhaust one context. Check actual usage and coverage before drawing conclusions.

The options are Rakuna's chat conventions. The host passes text to the agent. Use a space between options and commas inside a list. Plain English works too, for example “Review only CSS and accessibility.” You can append review options after a PR URL, separated by a space. A URL query is never a command. Unavailable or unapproved skills require clarification or a reported gap.

For graphical editing, request `/rakuna-frontend-code-review configure export`, load the JSON in the offline form and choose **Prepare Copilot message**. The form starts with an example. Review the preview before saving. Ordinary runs never save one-time options.

Before reporting, the reviewer compares the plan with the actual changes, then checks each result against its scope. It retries missing work once per assignment within at most two recovery passes per round. The summary identifies recovered and unresolved checks. Intentional exclusions stay excluded. These are instructions for the agent, so an execution log remains useful for verification.

Check the execution summary for a reason when the reviewer works alone, a short evidence reference for each completed check and the identity and outcome of any extra skill. Ask for “module evidence” in the same session to see the underlying scope, check, result and gaps. These are agent reports. Compare them with tool history when assurance matters.

Review reports separate agent counts, execution order, independence and coverage. A single agent can cover all applicable checks sequentially. Parallelism depends on your host. A repair needs a fresh independent audit before it can be verified.

Custom reviewers, replacements and extensions prefer a fresh agent. Select **Require independent review** to block that assignment if the host cannot provide one. Otherwise a local pass can count toward coverage. A module counts as complete only when all applicable items have supporting evidence. Partial, skipped, blocked and unverified modules remain visible. Host support varies. If an unexpected setup dialog blocks review or the execution summary is missing, treat that run as unverified.

When upgrading, move the previous installation out of skill discovery after preserving local edits. Keep only the new folder active.

## Review evidence

Reviewers check previous behavior before classifying older defects. The final report uses one number per finding in a single pass. Ask for the **evidence matrix** to see which reviewers supported each finding and where they disagreed. Multiple passes in one context cannot establish independent agreement. Fresh isolated reviewers can work sequentially.

UI and Storybook state/coverage checks apply even without a test suite. Changes to browser input handling trigger security review in auto mode. Dependency resolution and corporate telemetry have dedicated auto-selected reviewers. Existing configuration files remain compatible; previous selections retain their existing settings and newly introduced IDs inherit Auto.

## Review a pull request

Paste this request into your agent chat, replacing the sample link with the full PR URL.

```text
review pr https://github.com/owner/repository/pull/123
```

This is a natural-language trigger. If the client does not select the skill automatically, explicitly invoke it with the same request.

```text
/rakuna-frontend-code-review review pr https://github.com/owner/repository/pull/123
```

The agent needs read access. If access is missing, provide a sanitized diff, description and base/head revisions. The report stays in chat. No checkout, fixes, publication or approval. The agent uses existing CI evidence and does not run code from the PR.

## Local commands

| Chat request | Action |
|---|---|
| `/rakuna-frontend-code-review review parallel` | Request independent concurrent reviewers even for small changes. If restricted, report the fallback and preserve coverage. |
| `/rakuna-frontend-code-review review` | Inspect local changes without edits |
| `/rakuna-frontend-code-review fix` | Review, repair and independently audit local changes |
| `/rakuna-frontend-code-review public-release-audit <path>` | Find private data and identify what to remove before publishing |
| `/rakuna-frontend-code-review configure` | Reopen all categories, recommendations and custom reviewers |
| `/rakuna-frontend-code-review configure save current` | Preview and persist confirmed session choices |
| `/rakuna-frontend-code-review show-config` | Inspect the current profile |
| `/rakuna-frontend-code-review configure find ada` | Find up to five matching reviewer folders |
| `/rakuna-frontend-code-review configure export` | Export a selection for the offline form |
| `/rakuna-frontend-code-review configure import` | Preview and confirm an attached or pasted selection |

These arguments belong to one skill. If slash commands are unavailable, name the skill and describe the action. Agent permissions, independent execution and profile persistence depend on the host. Configuration changes require confirmation. After 30 days a reminder may appear at the end of a review without pausing execution.

## Set up checks

Use configure list in the target workspace to inspect 28 checks across five groups. Recommended marks suggested checks. Request changes by name or edit the offline form.

| Mode | Behavior |
|---|---|
| Unchecked | Skip until re-enabled |
| Auto | Apply when relevant |
| On | Include in initial review |
| Replace | Use only the approved external reviewer for the category |
| Extend | Use both the built-in and the external reviewer |

Return to Auto or On to remove a replacement. Missing required reviewers produce a coverage gap. Mandatory project rules still apply. The routing table lives in configuration/catalog.md. Selected rule files and mode instructions load on demand.

## Offline checkboxes and custom reviewers

1. Export the current selection before editing. Open assets/configure.html locally and load the JSON file or paste its contents. Without an import, the form shows a sample React and TypeScript setup without Next.js.
2. Optionally choose a skills folder. Type two or more characters in a skill field. Suggestions show up to five paths relative to the selected folder. Pick the exact path when names overlap.
3. For Java, click **+ Add custom reviewer**. Enter a unique ID such as spring, a skill path such as spring-review/SKILL.md and a file pattern such as `**/*.java`. Add patterns on separate lines. Uncheck to suspend or click Remove to delete the binding.
4. Download the selection and use configure import with the same skills root. Verify the proposed changes, especially removals. Confirm to persist or use the settings for one run. The browser cannot update the project profile directly.

Search uses directory names containing SKILL.md. It does not parse descriptions or frontmatter. The browser uses local path metadata until the page closes. Manual entry remains available. Chat search requires Node.js and an approved folder. It skips symlinks, nested resources under existing skills, .git, node_modules and folders deeper than 12 levels. Ordinary reviews never search the catalog.

Configure corporate sources separately in chat. The exported selection omits credentials and trust decisions. Existing profiles retain standalone reviewers when importing older selections without a custom field.

## CSS Reviewer & Browser

Check 18 keeps the existing browser-css ID and all saved selections. Use configure to
set Auto, On, Replace, Extend or Off. Auto follows style impact through imports,
DOM changes, shared packages, bundling and micro-frontend mount order. No CSS file
needs to change. A separate read-only reviewer runs where delegation is supported.
Only relevant cascade, isolation and visual checks are loaded by the built-in reviewer.

Try “Review my changes for CSS regressions, including reordered imports. Show the
old and new winning declarations and explain any missing evidence.” For a linked PR,
provide the full PR URL and request a CSS review. PR analysis uses static evidence
and existing CI artifacts only. A green build alone does not establish visual coverage.
Ask for “Evaluate the CSS reviewer in isolation” to run the dedicated evaluation cases.

## Maintenance and libraries

Rows 22–24 use Auto independently of frontend settings. Each supports On, Off, Replace
and Extend. Import a previous 21-check selection and review the additional defaults.
Export the current profile before offline editing so the form has your current choices.

- Dead Code traces roots, orphaned helpers, dynamic registrations and side effects.
  Published exports with unknown external use stay protected.
- Comment Quality compares changed behavior with surrounding comments, even unchanged
  JSDoc. Select Minimal for terse code, Balanced for conservative cleanup or Preserve
  for reporting only. Confirm the policy before editing. Fix audits always check drift.
- Library & Public API compares old and new entry points, declaration and runtime contracts.
  Consumer analysis defaults to Public API only. Workspace traces local users.
  Explicit projects accepts one or more approved locations. Hybrid combines both.
  Consumer repositories stay read-only. Report the scope checked and remaining uncertainty.

Example chat request: “Configure Minimal comments, enable Dead Code and compare the
public API with the previous release. Use Hybrid with ../payments as a consumer.”
For a review without consumer access, choose Public API only. No extra npm dependencies
are required. Knip and API Extractor reports can corroborate independent checks when
available. Never install them as part of a review. See evaluation/maintenance-evaluation.md
for isolated evaluation cases.

## Dead code and safe retirement

Check 22 follows orphaned chains and distinguishes ignored results, non-production
usage, configuration, frontend assets and operational resources. It opens specialized
rules only when relevant. Private removal requires evidence and authorized scope.
Public contracts, operational assets and unresolved references stay protected.

Enable Require Consumer Discovery in configure or the offline form to ask for missing
consumer names, versions, external users and available usage evidence before public
retirement decisions. It defaults off and keeps the four existing access modes.
Missing answers leave consumer usage unverified. No telemetry is added automatically.

## User flows and naming

25. Critical UI Bugs follows a critical task from entry to recovery. In Auto it
   includes indirect changes such as a shared parser or release configuration.
   Request a focused QA matrix to see unverified scenarios and expected outcomes.
26. Naming respects server fields and the public API of libraries. Pass-through
   abbreviations are accepted. The reviewer checks derived names against actual
   meaning, units, predicates and effects. Potential Naming Issue is advisory only.
   Use Extend or Replace to add a team naming skill. The shared contract gate remains.

Previously exported 21-, 24- and 26-check profiles can be imported. Review the added
checks before saving. Run configure to revisit retained or disabled choices.

### Reading the report

Single-pass findings use display numbers. Repairs and follow-ups retain stable IDs across rounds. Only severity gets a colored circle. Naming concerns and unresolved material source-of-truth questions receive the separate 👺 and 🚨 markers, respectively. Plain text keeps the severity word. Only naming, security, accessibility, privacy, data-loss and financial
receive visible tags by default, at every severity. Other findings keep their severity
and display number. Tags describe the issue even when another reviewer discovered it.

```text
1) 🔴 BLOCKING (security) — auth.ts:41 — Production logs expose a live session token.
2) 🟠 MAJOR (accessibility) — Pay.tsx:18 — The payment button has no accessible name.
3) 🟠 MAJOR (financial) — totals.ts:12 — The total subtracts the second charge.
4) 🟠 MAJOR (security, privacy) — logs.ts:8 — Other tenants can read customer addresses.
5) 🟠 MAJOR (data-loss) — editor.ts:7 — Reconnecting discards unsaved edits.
6) 🟡 MINOR — search.ts:6 — Clearing a filter leaves the old result count.
7) 🔵 ADVISORY (naming) — garden.ts:9 — seedCount holds a list of packets. Consider seedPackets. A · high
```

Open Naming preferences in the offline form or use /rakuna-frontend-code-review configure.
Check 26 defaults to preserving backend and public names, preferring domain terms,
avoiding redundant mappings and checking for drift. Low-confidence questions are
off by default. These choices govern built-in advice only. Disabling preservation
permits discussion of a useful alias or migration. External keys remain protected.

## Test permissions

Choose Test permissions in the offline form or request explicit test permissions in
configure. The optional explicit policy separates requests to run tests from requests
to edit tests and related files. Standard keeps the existing scope and trust checks.
A linked PR remains read-only and its code is never executed.

## Public release audit — find private data before sharing

Run `/rakuna-frontend-code-review public-release-audit ./candidate` on an intended distribution.
The old `release-audit` alias still works. This read-only check lists what to remove,
rewrite or verify. It never deletes private data or produces a sanitized copy.
For example, ask it to compare a draft against approved local reference files kept
outside the candidate. Review the redacted findings, apply fixes separately and rerun.
Specify whether you will share a directory, package, installer or repository history.
The review covers disclosures in content and metadata. Include the final artifact
for comparison. Repeat after changes. No publication or automatic edits occur.

## How the skill is organized

Start with SKILL.md. It chooses the mode and lists the stages in order. Paths below
are relative to the installed directory. Keep the entire tree when moving the skill.

| Directory | Responsibility |
|---|---|
| modes/ | Local review, repair, PR review, fix audit and public release audit |
| orchestration/ | Scope, settings, execution limits, delegation and validation |
| configuration/ | Catalog, configuration workflow and profile format |
| knowledge/ | Source verification, version matching and freshness |
| reviewers/ | Scoped checks grouped by topic. A topic's index.md routes to relevant sibling guides |
| reporting/ | Verdict, severity, optional labels and output format |
| evaluation/ | Isolated regression exercises and expected results for the coordinator |
| assets/ and scripts/ | Offline configuration, local reviewer lookup and maintenance checks |

For maintainers, run `node scripts/check-layout.cjs` from the trusted skill directory
after editing. It verifies internal paths, catalog order, offline picker metadata and
reviewer reachability without loading project code. This check is separate from review.

## Enterprise frontend checks

The workflow now explicitly checks task requirements and undisclosed scope, effective library versions and conflicting sources, justified CSS choices, semantic markup, async UI states, partial component replacement, accessible themes and design-system reuse, Storybook documentation and verification evidence, public migrations, portable dependency resolution and corporate telemetry/error reporting. The telemetry reviewer compares the actual SDK contract with product interaction requirements and approval policy; no fixed vendor or organization is assumed. Supply private requirements and approved links or excerpts in the review request when needed, or configure sources for a workspace. For unresolved material source questions the report uses 🚨. Demonstrated naming concerns use 👺.

Reviewers return rule IDs, affected items, source and observations. Trace gives the private original-to-final finding mapping; the normal review validates these records as well. A trace ID or an agent's claim alone is not proof of execution. Verify against the actual tool history. Test this workflow on a representative project before relying on it.

27. Telemetry & Analytics compares installed SDK/wrapper semantics, failure and success paths, event policy, versioned APIs, safe data handling and organization-specific approvals.
28. Dependency Resolution & Versions traces manifests, locks and consumer resolution for local references, portability, registry provenance, pins, downgrades, peer ranges and supported alternatives. Both default to Auto and can be configured independently of frontend settings. The new private trace mode is optional.

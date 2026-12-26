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

## Configure your project

Run `/rakuna-frontend-code-review configure` to select checks or attach your own reviewers. The [offline form](.github/skills/rakuna-frontend-code-review/assets/configure.html) opens locally after download. Use the [full guide](.github/skills/rakuna-frontend-code-review/README.md) for configuration, fixes, audits and profile settings.

## Quick commands · 4.3 RC3

A review now checks for omissions when combining specialist reports. A trace shows which affected items still lack evidence, why a blocker survived review, and how the reviewer handled conflicting claims. Component reviews compare the implementation, stories, documentation and test assertions separately. The built-in reviewer roster and parallel defaults are unchanged.

No setup is required. A bare `/rakuna-frontend-code-review` starts a read-only local review. Local and PR reviews request parallel reviewers by default, even on small changes. The report distinguishes the requested schedule from observed execution. Eight core checks are enabled by default. Other checks follow the affected code and its consumers. A saved project profile can override these defaults.

| Request | Result |
|---|---|
| `/rakuna-frontend-code-review review parallel` | Explicitly request the default parallel schedule. |
| `/rakuna-frontend-code-review review solo` | One reviewer context, no subagents. Reuse evidence across all applicable checks. |
| `/rakuna-frontend-code-review review solo trace` | Same scope with a private evidence appendix. |
| `/rakuna-frontend-code-review review sequential` | Run reviewers one at a time for this review. For PRs append `sequential` after the URL. |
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


## Limits

This is an instruction-based workflow. A host may restrict delegation or omit checks. Inspect the reported coverage and verify important findings against source. Review-only mode requests no edits. Use host permissions to enforce read-only access.

## Verification before release

From the repository root run `node .github/skills/rakuna-frontend-code-review/scripts/check-layout.cjs`. Run `node tests/selection.cjs` for the data-contract smoke check. For the real offline picker browser test run `python3 tests/picker.py` with Python Playwright and Chromium installed. Set `CHROMIUM_PATH` if using a separate Chromium executable.

The browser test does not exercise Copilot. Test these cases separately in a disposable project before relying on the workflow.

1. Start a new session without a profile. Invoke a read-only review. Expect immediate review without a picker or writes. Repeat with `only=css,accessibility` and verify the limited scope.
2. Open configure, disable an irrelevant category and add a trusted custom reviewer. Check the preview and confirm. Verify the selection with show-config in a new session.
3. Compare bare invocation, `review` and `review parallel` on the same change with multiple applicable roles. Expect parallel dispatch when supported. Repeat with `review sequential` and verify no overlap. Repeat with `review solo trace` and verify zero delegate calls, one reviewer context and the same applicable checks. Check that any conflicting pair of schedules prompts for clarification.
4. Review a matching change. Compare the summary with tool history, including the custom reviewer's actual output. Check a solo run and, if supported, a delegated run.
5. Simulate a missing required reviewer. Expect a named gap and no VERIFIED verdict. Repeat with a clean PR in read-only mode.

## Project materials

[Benchmark prompts, notes and marketing materials](project/README.md)

## Enterprise frontend checks

The workflow now explicitly checks task requirements and undisclosed scope, effective library versions and conflicting sources, justified CSS choices, semantic markup, async UI states, partial component replacement, accessible themes and design-system reuse, Storybook documentation and verification evidence, public migrations, portable dependency resolution and corporate telemetry/error reporting. The telemetry reviewer compares the actual SDK contract with product interaction requirements and approval policy; no fixed vendor or organization is assumed. Supply private requirements and approved links or excerpts in the review request when needed, or configure sources for a workspace. For unresolved material source questions the report uses 🚨. Demonstrated naming concerns use 👺.

Reviewers return rule IDs, affected items, source and observations. Trace gives the private original-to-final finding mapping; the normal review validates these records as well. A trace ID or an agent's claim alone is not proof of execution. Verify against the actual tool history. Test this workflow on a representative project before relying on it.

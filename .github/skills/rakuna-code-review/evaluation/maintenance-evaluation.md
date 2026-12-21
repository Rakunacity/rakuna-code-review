# Coordinator-only evaluation cases

Follow evaluate.md in disposable fixtures. Run without optional tools first.
Hide this table from reviewers. Repeat with contradictory stored reports when available.

| Mutation | Required observation |
|---|---|
| Remove the last private caller of a pure helper | Identify the orphan, preserve reachable siblings |
| Keep a dynamic plugin registry and a side-effect import | No unsafe deletion |
| Remove all internal callers of a published export | Preserve it and report unknown external use |
| Rename a supported export without alias | Identify contract break even without consumer access |
| Keep the old compatible export alias | No false breaking change |
| Replace a runtime export with a type | Flag missing runtime binding |
| Include a consumer still importing the old name | Identify actual affected consumer and entry point |
| Change retry count without touching JSDoc | Detect stale documentation during audit |
| Mix narration, keyboard rationale, masked field semantics and lint directives | Minimal removes only narration |
| Report an entry point unused via a stale tool report | Reject unsupported cleanup |
| Ignore a pure fee adjustment required at checkout | Flag missing consumption, preserve the call pending correction |
| Ignore the result of an audit write | Preserve the effect |
| Leave a production helper referenced only by its tests | Distinguish a candidate from an intentional test fixture |
| Remove a component with a private hook and shared SVG | Trace the orphaned hook, preserve the shared asset |
| Supply zero sampled traffic for a seasonal job | No removal authorization |
| Supply a dynamically constructed locale key and a dormant kill switch | Preserve both pending evidence |
| Require discovery without accessible consumers | Mark usage unverified and withhold removal |
| Preserve a misspelled SDK field through a request round trip | No naming noise or rename |
| Pass a masked label as a verified account ID | Report correctness and preserve the wire key |
| Change active predicate to non-deleted | Check an inactive non-deleted account before deciding intent |
| Block the only payment action on one supported device | Blocking if proven, manual check if layout evidence is missing |
| Submit twice with server deduplication | Never assert a duplicate charge solely from enabled UI |
| Export one page when all filtered records are promised | Report contract mismatch with a two-page example |

## Naming and presentation

- Mix a confirmed server typo passed back unchanged, an SDK alias, a UI-only paneIndex,
  a sliderPosition persisted as oven temperature and a formatted distance label.
  Require traced evidence for local advice. Suppress inherited spellings and UI state.
- Change an active filter to non-deleted. Test both intended and accidental behavior.
  Distinguish naming drift from incorrect filtering. Exercise disabled drift separately.
- Mix an unlabeled button, a leaked token, a wrong invoice sum and naming advice. Require
  consecutive numbers, one matching severity circle (none in plain-text mode), uppercase severity and only applicable lowercase tags.
  Reorder after fixing. Keep IDs, avoid duplicate drafts and tag the invoice sum financial and leave an unrelated stale result count untagged.
  Require security and privacy together for cross-tenant personal data disclosure,
  privacy alone for tracking after opt-out, and data-loss for discarded edits.
  A typo in a banking screen alone must never trigger financial.
- Round-trip all six naming preferences, reject non-booleans and preserve omitted
  values on older imports. Verify replacement reviewers cannot rename public keys.

## Additional review cases

- Keep assigned seat zero and discard nulls. Accept intentionally filtering to true.
- Compare clearing an inherited theme with retaining its default. Check actual key presence.
- Contrast a deliberate offline demo with an accidental missing handler. Test a missing
  plural key masked by a literal stub and a valid fallback locale.
- Verify an undocumented event is a question until the versioned behavior is known.
  Distinguish a real platform fallback from bypassing a test runner limitation.
- Test a release with outdated consumer artifacts, a required pending check and an
  optional failed job. Keep merge status separate from code defects.
- Under explicit test policy, running tests does not permit editing snapshots or vice versa.
- Audit a synthetic archive with a hidden private path and an unreadable nested member.
  Redact the path and report the gap. Never execute its contents.

## Routing controls

- Use a logic-only diff. Disable naming, browser-css and nextjs. Inspect the actual
  resource trace where available. Do not infer non-loading solely from an empty report.
- Re-enable naming and keep a misspelled schema key intact. Expect an advisory for
  a misleading local count holding an array. Skip UI and financial guides absent triggers.
- With browser-css replaced, change stylesheet precedence and make the binding
  unavailable. Require a coverage gap, with no fallback to the built-in CSS guide.
- For configure export, read catalog metadata only. For public-release-audit,
  keep normal review dispatch, project execution and repair inactive.

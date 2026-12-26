# Visual and interaction verification

Choose the smallest matrix covering the affected states. Include one control case.

- Layout: inspect box sizing, intrinsic sizes, flex/grid minimums, wrapping, overflow,
  sticky/fixed positioning, containing blocks, scroll containers, viewport and container
  breakpoints. Compare narrow/wide widths, long labels, zoom and direction when relevant.
- Overlays: trace stacking contexts created by transforms, opacity, isolation or containment.
  Check clipping, hit targets, pointer events and top-layer behavior. Larger z-index values
  cannot escape ancestor stacking contexts.
- Accessibility: check keyboard-visible focus, focus clipping, disabled/invalid states,
  contrast against actual backgrounds, forced colors, motion preferences and hidden
  controls. Verify equivalent replacement indicators before reporting an outline reset.
- Performance and compatibility: inspect unsupported features and fallbacks, layout shifts,
  costly repeated style/layout reads and writes, animations and duplicate sheets. Require
  evidence before asserting a performance regression.
- Only in an authorized isolated local browser with trusted inputs, no credentials and
  no external side effects, compare baseline and candidate under identical data, fonts,
  viewport, theme, device scale and interaction sequence. Wait for relevant fonts and
  lazy styles. Capture matched declarations, getComputedStyle for decisive properties,
  geometry, focus or hit testing, and cropped screenshots where allowed. Exclude sensitive
  content. Compare stable states separately from intended motion. Test a neighboring state.
- For linked PRs use only static evidence and available trusted artifacts. Never execute
  the PR, start a preview, install tools or update snapshots. Distinguish the tested head
  from a merge build. Check relevant job identity, outcome, skips and artifact revision.
  Green unrelated CI cannot prove visual coverage. If the relevant evidence is absent,
  state which check remains manual. Never approve screenshot changes automatically.

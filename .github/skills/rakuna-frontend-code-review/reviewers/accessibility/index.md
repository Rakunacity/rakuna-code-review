# Accessibility

test names, roles, keyboard operation, focus entry, containment and
  restoration, visible focus, error association and announcements as applicable.
  Distinguish static inspection from browser, keyboard and assistive technology checks.

Trace a concrete trigger and a nearby valid case. Return evidence under section 6, or record the scope checked and any gaps.

## Structure and interaction

- **A11Y-01 — Semantic markup.** Compare native headings, landmarks, links, buttons, lists, tables and form controls before and after. Inspect rendered semantics, navigation, keyboard operation, native behaviors such as link context menu/open-in-new-tab, and assistive technology. Prefer appropriate native elements over custom interactive div/span and recreate semantics only where a justified contract requires it. Avoid redundant roles or replacing valid project-prescribed native controls.
- **A11Y-02 — Lifecycle states.** Check dialog naming, focus entry/containment/restoration, focus after dynamic removal, busy/disabled state, live messages, error association, keyboard alternate activation and meaningful recovery. Trace pending/error states even where CSS or shared components changed indirectly.
- **A11Y-03 — Theming.** Check contrast and focus indicators in supported themes and states, including portal, style overrides and custom design-system wrappers. Distinguish static evidence from observations; do not claim measured contrast or a browser run without evidence.

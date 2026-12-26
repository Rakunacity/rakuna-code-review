# Style ownership and isolation

- Locate the owner of global resets, theme roots, font declarations, keyframes,
  custom properties and layer names. Check whether changes affect a sibling app,
  another route or an embedded widget. A global rule may be intentional.
- For CSS Modules inspect generated mappings, composition, :global escapes and
  descendants. Check CSS-in-JS insertion points, provider ordering, server extraction,
  client hydration, duplicated caches and theme changes. Compare cold load, lazy
  navigation and remount. Distinguish styles appended at runtime from static assets.
- For micro-frontends trace host and remote style lifetimes, shared dependencies,
  mount/unmount cleanup and both mount orders. Check residual rules after navigation.
  For shadow roots inspect inherited properties, variables, slots, exposed parts,
  host selectors and adopted stylesheets. Do not assume document selectors penetrate.
- Follow portals to the actual DOM container. Check lost theme variables, inherited
  direction, parent-dependent selectors, clipping and event boundaries.
- Check design-system upgrades against resolved versions, required tokens, variants
  and supported overrides. Verify any policy before flagging a literal or reuse choice.
  Evaluate duplication, fragile descendant selectors and specificity escalation by
  concrete maintenance or regression risk. Keep style preferences advisory.

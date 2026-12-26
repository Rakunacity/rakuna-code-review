# Trace the cascade

1. Reconstruct the old and new style order for the affected route. Follow component
   and side-effect imports, re-exports, entry points, HTML link/style order, CSS @import,
   Sass output, extracted chunks and runtime insertion. Prefer matched production
   artifacts or a documented build guarantee. JS import order alone may be insufficient.
   Do not infer precedence from network completion time or class attribute token order.
2. Establish the actual element, pseudo-element and state on each side. Check ancestry,
   siblings, attributes, :is(), :where(), :has(), nesting, generated class names,
   media, container and support conditions, disabled stylesheets and theme.
3. Trace declarations to competing longhands. Include shorthand resets, logical versus
   physical properties, inline styles, inherited values, CSS-wide keywords and custom
   property chains. Check missing, cyclic or invalid variables and computed-value
   validity. An inherited ancestor value does not compete by ancestor specificity
   against a directly specified child value.
4. Resolve relevant declarations under applicable cascade rules. Account for origin,
   importance, animations and transitions, encapsulation, inline precedence and layers
   before selector specificity. For normal author stylesheet rules, later layers outrank
   earlier layers and unlayered rules outrank layered rules. Important declarations
   reverse layer order. Check layer registration order, including declarations without
   blocks. Compare specificity, then applicable scope proximity, then order of appearance.
   A later source wins only a remaining tie. Verify unusual cases against the supported
   browser and applicable specification. Reference https://www.w3.org/TR/css-cascade-5/
5. Record old and new winning selector, property, value and source location. Follow the
   computed value through inheritance, variables and layout before asserting user impact.
   Compare both routes and unaffected control elements where relevant.
6. Suggest a narrow repair consistent with the architecture. Preserve intentional import
   order or restore the documented layer contract. Avoid reflexive !important, higher
   specificity, global selector rewrites and import sorting. Never change layer order
   without checking other consumers and important rules.

Clean controls include disjoint selector matches, unchanged computed values, higher
priority rules that still win, or a build emitting identical order despite source edits.

## Property-level maintainability

- **CSS-01 — Unjustified inline styling.** Review inline styles property by property, including fixed properties mixed with dynamic ones. Prefer existing classes/variants/design tokens for constant layout, spacing, typography, colors, radius and finite state variants when consistent with project conventions. Runtime-computed pixel geometry, pointer position, user-selected color or width, third-party style-prop APIs and other genuinely unbounded values can justify an inline value or CSS custom property; preserve their dynamic behavior. Do not report inline styling categorically or demand one class per runtime value. Identify specific properties and concrete alternatives, along with legitimate nearby cases.
- **CSS-02 — Unnecessary priority.** Examine each changed !important declaration and the actual matching competitors and layering/origin. Distinguish a redundant priority from a narrow required override of a vendor/inline style under an applicable constraint. If removing an important declaration simply reveals a later wrong winner, correct the underlying conflict and preserve intended appearance. Report unnecessary important as maintainability; assert a visual regression only with evidence.
- **CSS-03 — Selector and stacking hygiene.** Identify overly specific or structure-dependent selectors, unnecessary global scope, hardcoded values bypassing theme or spacing tokens and arbitrary z-index values bypassing the established overlay scale. Show how this increases coupling or prevents safe overrides; do not invent an observed visual defect. Prefer scoped simpler selectors and project tokens. Verify theme variants, exceptional vendor selectors and isolation before recommending changes.

- **CSS-04 — Verify the proposed change.** For a proposed priority or specificity reduction identify the winning declaration now, the winner after the proposed removal and the intended value in each affected state. Include relevant file order, layer, media or theme condition. If removing priority changes the required value, identify the conflicting declaration and propose a change that preserves the intended appearance. Record uncertain ordering as a verification gap.

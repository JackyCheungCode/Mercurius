# Frontend Design Rules

These rules are mandatory for all Mercurius frontend work.

## 1. Design-system source of truth

- Porsche Design System (PDS) v4 is the only approved visual design system.
- Use official PDS React components for all available UI primitives and patterns.
- Use only official PDS design tokens and documented component properties.
- Follow the installed PDS version and its official documentation. Do not invent unsupported component props or token names.

## 2. Prohibited styling

The following are prohibited:

- Custom CSS, CSS modules, styled-components, emotion, Sass, or inline style objects for application UI.
- Tailwind CSS is permitted only for layout composition (flex, grid, gap, alignment, and responsive layout utilities) using the official PDS Tailwind theme. Arbitrary values, visual styling utilities, custom design tokens, and other styling frameworks remain prohibited.
- Custom colors, spacing scales, typography, shadows, borders, radii, animations, or responsive rules.
- Overriding PDS component internals, shadow DOM styles, or global PDS styles.
- Rebuilding a PDS component with native HTML/CSS when an equivalent PDS component exists.

## 3. Components and composition

- Use PDS-native components for UI controls, content typography, and visual elements.
- Do not create custom-styled buttons, inputs, cards, dialogs, navigation, tables, or other UI primitives.
- Feature-level React components are allowed only as unstyled composition/behavior containers around PDS components. They must not define their own visual system or introduce styling.
- Native HTML elements may be used for semantic document structure and accessibility when PDS does not provide a corresponding semantic element; they must not be styled.
- If PDS has no suitable component or documented pattern, do not invent one. Raise the gap for an explicit design decision before implementation.

## 4. Allowed global setup

Only the minimum official PDS initialization is allowed: importing the PDS package stylesheet, mounting `PorscheDesignSystemProvider`, and adding official PDS-required head partials. The documented `:not(:defined)` visibility rule may be used solely to prevent flash of unregistered custom elements. No other application CSS is permitted without an explicit architecture decision.

## 5. Enforcement

`npm run check:pds` runs in the standard quality-check pipeline. It rejects custom class/style attributes, Tailwind imports/dependencies, and unapproved CSS files or declarations.

## 6. Site-wide filter and sort interaction

All current and future listing/search pages must use the shared Porsche Finder-inspired interaction pattern:

- Place the Filter action on the left and the independent Sort control on the right.
- Open filters in a PDS Flyout from the start side; use its fullscreen breakpoint behavior on small screens.
- Keep filter criteria grouped and searchable inside the panel. Use PDS-native controls and preserve keyboard and screen-reader behavior.
- Stage filter edits in draft state. Apply them through a clear result-count action; dismissing the panel discards un-applied changes.
- Provide a reset action and keep sorting independent from selected filters.
- Use multi-select where the data model supports it. Within one group, selected values are OR-matched; across groups, groups are AND-matched.
- Do not render the full set of filter controls inline above the results list.

Every frontend change must satisfy all of the following:

- [ ] UI is composed from official PDS components wherever available.
- [ ] No custom component styling, arbitrary utility classes, or visual overrides were added.
- [ ] Accessibility semantics and keyboard behavior are preserved.
- [ ] Any PDS capability gap is documented and escalated instead of silently filled with custom CSS.

A change that violates this policy must not be merged.

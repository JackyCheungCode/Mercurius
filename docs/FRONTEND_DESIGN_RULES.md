# Frontend Design Rules

These rules are mandatory for all Mercurius frontend work.

## 1. Design-system source of truth

- Porsche Design System (PDS) v4 is the only approved visual design system.
- Use official PDS React components for all available UI primitives and patterns.
- Use only official PDS design tokens, typography, spacing, colors, breakpoints, and documented component properties.
- Follow the installed PDS version and its official documentation. Do not invent unsupported component props or token names.

## 2. Prohibited styling

The following are prohibited:

- Custom CSS, CSS modules, styled-components, emotion, Sass, or inline style objects for application UI.
- Tailwind utility classes or arbitrary values used to create or alter visual presentation.
- Custom colors, spacing scales, typography, shadows, borders, radii, animations, or responsive rules.
- Overriding PDS component internals, shadow DOM styles, or global PDS styles.
- Rebuilding a PDS component with native HTML/CSS when an equivalent PDS component exists.

## 3. Components and composition

- Prefer PDS-native components over custom UI components.
- Do not create custom-styled buttons, inputs, cards, dialogs, navigation, tables, or other UI primitives.
- Feature-level React components are allowed only as unstyled composition/behavior containers around PDS components. They must not define their own visual system or introduce styling.
- If PDS has no suitable component or documented pattern, do not invent one. Raise the gap for an explicit design decision before implementation.

## 4. Allowed global setup

Only the minimum official PDS initialization is allowed, such as importing the PDS package stylesheet, mounting `PorscheDesignSystemProvider`, and adding official PDS-required head partials. Any additional global CSS must be justified as a technical reset required by the runtime, must not define visual design, and must be reviewed.

## 5. Review checklist

Every frontend change must satisfy all of the following:

- [ ] UI is composed from official PDS components wherever available.
- [ ] Visual values come from PDS tokens or documented PDS component APIs.
- [ ] No custom component styling, arbitrary Tailwind styling, or visual overrides were added.
- [ ] Accessibility semantics and keyboard behavior are preserved.
- [ ] Any PDS capability gap is documented and escalated instead of silently filled with custom CSS.

A change that violates this policy must not be merged.

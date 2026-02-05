# Palette's Journal

## UX Learnings & Insights

This journal tracks critical UX and accessibility learnings specific to this project.
Only add entries for novel discoveries, patterns, or specific constraint handling.

Format:
`## YYYY-MM-DD - [Title]`
`**Learning:** [UX/a11y insight]`
`**Action:** [How to apply next time]`

## 2024-05-23 - Custom Filter Chips Accessibility
**Learning:** Toggle buttons implemented as generic buttons lack state communication to screen readers. Visual "active" classes are insufficient.
**Action:** Use `aria-pressed` attribute for toggle buttons to semantically communicate their on/off state.

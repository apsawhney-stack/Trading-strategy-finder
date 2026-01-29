# Palette's Journal 🎨

## 2024-05-23 - Custom Dropdown Accessibility
**Learning:** Custom dropdowns built with `div`s and `button`s (like in `FilterChips.tsx`) often miss semantic roles, making them invisible or confusing to screen reader users. The "select one" pattern is best represented as a `listbox` rather than just a bag of buttons.
**Action:** When encountering custom dropdowns, always ensure the container has `role="listbox"`, the trigger has `aria-haspopup="listbox"` and `aria-expanded`, and options have `role="option"` and `aria-selected`.

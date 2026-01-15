## 2024-05-22 - [Accessibility] Filter Chips as Toggles
**Learning:** Filter chips that toggle state (active/inactive) are essentially toggle buttons. They must use `aria-pressed` to communicate their state to screen readers, rather than just relying on visual color changes or class names.
**Action:** When implementing filter chips or toggle buttons, always add `aria-pressed={isActive}`.

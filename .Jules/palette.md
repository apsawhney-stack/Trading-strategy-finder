## 2025-02-14 - Toggle Button Accessibility
**Learning:** Toggle buttons (like filter chips) should use `aria-pressed` to communicate state, not just a visual class.
**Action:** Always check interactive "on/off" elements for `aria-pressed` attribute.

## 2025-02-14 - Custom Dropdown Accessibility
**Learning:** Custom dropdowns need `aria-haspopup`, `aria-expanded`, and `role="listbox"` (or menu) to be accessible. Visual state is not enough.
**Action:** Use native `<select>` when possible, or implement full ARIA pattern for custom dropdowns.

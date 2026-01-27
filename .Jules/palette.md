## 2025-10-26 - [Interaction]
**Learning:** Toggle buttons (like filter chips) must use `aria-pressed` to communicate state to screen readers. Relying on visual classes like `.active` is insufficient.
**Action:** Always add `aria-pressed={isActive}` to toggle buttons.

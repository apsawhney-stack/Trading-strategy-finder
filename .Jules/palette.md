## 2026-01-30 - Custom Dropdown Accessibility
**Learning:** The app uses custom `div`-based dropdowns (e.g., in FilterChips) which lack semantic roles, making them invisible or confusing to screen readers.
**Action:** When encountering custom dropdowns, always ensure `role="listbox"`, `aria-haspopup`, `aria-expanded`, and `role="option"` are applied.

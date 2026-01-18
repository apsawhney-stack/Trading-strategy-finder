## 2024-05-22 - Accessibility Patterns in Filter Chips
**Learning:** Filter chips implemented as toggle buttons were missing `aria-pressed`, making their state invisible to screen readers. Custom dropdowns using `div`s lacked ARIA roles entirely.
**Action:** Always check `aria-pressed` for toggle buttons and implement full `listbox` pattern (role="listbox", role="option", aria-selected) for custom select dropdowns.

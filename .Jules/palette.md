## 2025-02-14 - Accessible Custom Dropdowns
**Learning:** Custom dropdowns implemented with `div`s and `button`s (like in `FilterChips`) lack semantic meaning for screen readers. They require manual management of `role="listbox"`, `role="option"`, `aria-haspopup`, `aria-expanded`, and `aria-selected` to function like native selects.
**Action:** When creating custom selects, always explicitly define these roles and manage `aria-selected` state, or prefer native `<select>` where possible. For toggle groups, use `aria-pressed`.

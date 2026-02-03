## 2024-05-23 - Custom Dropdown Accessibility Pattern
**Learning:** Custom dropdowns (like `FilterChips` sort menu) are implemented as `div`s with `button` children, lacking native semantics. They require manual implementation of the `listbox` pattern: `aria-haspopup`, `aria-expanded` on trigger, and `role="listbox"`/`role="option"` on the menu/items.
**Action:** When encountering or building dropdowns in this codebase, ensure the `listbox` ARIA pattern is fully implemented to support screen readers, as `eslint-plugin-jsx-a11y` is missing/not catching these.

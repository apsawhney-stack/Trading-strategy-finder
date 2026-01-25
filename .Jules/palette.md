## 2025-10-26 - Custom Dropdown Accessibility
**Learning:** Custom dropdowns (using divs) completely lack implicit accessibility semantics. They require manual implementation of the ARIA Listbox pattern (`role="listbox"`, `aria-haspopup`, `aria-expanded`, `aria-selected`) to be usable by screen readers.
**Action:** Always wrap custom dropdown logic in a reusable component that enforces these ARIA attributes, or audit them strictly using Playwright `toHaveAttribute` checks.

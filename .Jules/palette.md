## 2024-10-18 - Accessibility State Management in React Chips
**Learning:** Custom filter chips implemented as buttons need explicit state communication. Visual activation (changing background color) is insufficient for screen readers. The `aria-pressed` attribute is the standard way to communicate toggle state on button elements.
**Action:** Always add `aria-pressed={isActive}` to toggle buttons, and test with `toHaveAttribute('aria-pressed', ...)` to verify.

## 2024-10-18 - Accessible Custom Dropdowns
**Learning:** Custom dropdowns built with divs/buttons need a complete ARIA role set to behave like native selects. A button trigger needs `aria-haspopup="listbox"` and `aria-expanded`. The container needs `role="listbox"`, and options need `role="option"` with `aria-selected`.
**Action:** When building custom selects, map the component state (isOpen, selectedValue) directly to these ARIA attributes.

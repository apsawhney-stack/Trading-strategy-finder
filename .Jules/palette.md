## 2025-02-18 - [Accessibility for Custom Controls]
**Learning:** Custom interactive elements like filter chips and dropdowns require explicit ARIA attributes (`aria-pressed`, `aria-haspopup`, `role="listbox"`) to communicate state and purpose to screen readers, as visual cues (CSS classes) are insufficient.
**Action:** Always inspect custom interactive components and verify they expose their state (active/pressed/expanded) programmatically via ARIA attributes, not just via CSS classes.

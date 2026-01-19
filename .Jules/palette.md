## 2024-05-22 - [Accessiblity for Filter Chips]
**Learning:** Custom toggle buttons and dropdowns need explicit ARIA states (`aria-pressed`, `aria-expanded`) to communicate their behavior to screen readers. Visual indicators (like color changes or icons) are not enough.
**Action:** When implementing custom interactive elements, always verify if a native HTML element (like `<select>`) can be used. If not, manually manage ARIA attributes (`aria-pressed`, `role="listbox"`, `aria-selected`, etc.) to match the visual state.

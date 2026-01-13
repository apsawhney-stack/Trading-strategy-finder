## 2025-05-23 - Accessibility Patterns in Filter Components
**Learning:** The filter system uses `<button>` elements as toggle chips. Without `aria-pressed`, screen readers announce them merely as buttons, hiding their selected state.
**Action:** When using buttons as toggles, always pair with `aria-pressed={isActive}`. For single-select groups (like sort), ensure `aria-selected` or similar state is communicated if not using standard radio inputs.

## 2025-05-23 - Form Inputs and Labels
**Learning:** Minimalist designs often skip visible labels for inputs (using placeholders instead). This breaks accessibility for screen readers.
**Action:** Always include `aria-label` for inputs that lack a visible `<label>` element.

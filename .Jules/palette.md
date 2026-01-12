## 2026-01-12 - Accessibility in Custom Components
**Learning:** Custom UI components like Toasts and specific Input fields (URLInput) in this codebase often lack native accessibility attributes because they prioritize visual design (glassmorphism). Specifically, Toasts were completely silent to screen readers.
**Action:** Always verify `role` and `aria-label` attributes on custom interactive components, especially those that appear dynamically or lack visible labels.

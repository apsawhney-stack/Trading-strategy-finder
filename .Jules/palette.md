## 2024-05-22 - Toast Notification Accessibility
**Learning:** Custom Toast components often fail to announce updates to screen readers if they lack `role` and `aria-live` attributes. In this app, the `Toast` component was completely silent to assistive technology.
**Action:** When auditing notification systems, prioritize checking for `role="alert"` (errors) or `role="status"` (success/info) and `aria-live` regions.

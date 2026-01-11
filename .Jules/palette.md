# Palette's Journal

## 2025-02-09 - Making Toasts Heard
**Learning:** Feedback mechanisms like Toasts are useless to screen reader users if they don't announce themselves. Adding `role="alert"` (for errors) and `role="status"` (for success) combined with `aria-live` regions makes the application "speak" its status without disrupting the visual flow.
**Action:** Always wrap transient notifications in an appropriate `aria-live` region or use specific roles.

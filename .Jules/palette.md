# 2025-01-23 - URL Input UX & A11y
**Learning:** Decorative emojis in badges (like 📹 for video) can be confusing for screen reader users if not hidden.
**Action:** Always wrap decorative icons/emojis in `<span aria-hidden="true">` while ensuring the text content remains accessible.

# 2025-01-23 - Input Accessibility
**Learning:** Inputs without visible labels are common in modern "clean" UIs but fail accessibility checks.
**Action:** Use `aria-label` on the input element itself when a visual label is design-prohibited. Also, ensure interactive "clear" buttons inside inputs are keyboard accessible and labeled.

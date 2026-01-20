## 2025-01-20 - Accessibility in Custom Dropdowns
**Learning:** Custom dropdowns implemented with `div`s and `button`s (like the sort menu in `FilterChips`) are often invisible to screen readers without explicit ARIA roles.
**Action:** Always add `role="listbox"` to the container, `role="option"` to items, and `aria-expanded`/`aria-haspopup` to the trigger.

## 2025-01-20 - Toggle Buttons State
**Learning:** Filter chips that toggle state need `aria-pressed` to communicate their active status to assistive technology. Relying on visual class changes (like `.active`) is insufficient.
**Action:** Ensure all toggle-style buttons include `aria-pressed={isActive}`.
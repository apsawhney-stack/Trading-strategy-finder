## 2024-05-22 - Custom Dropdowns and Accessibility
**Learning:** Custom dropdowns implemented with `div`s and `button`s (like in `FilterChips.tsx`) often miss semantic roles. Users navigating with screen readers see "buttons" but don't know they are part of a selection menu.
**Action:** When creating or modifying custom dropdowns, always add `role="listbox"`, `role="option"`, `aria-haspopup="listbox"`, `aria-expanded`, and `aria-selected` to ensure they are perceivable as menus.

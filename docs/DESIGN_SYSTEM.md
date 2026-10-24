# Design system — Aulia's academy

## Brand
- Product name: **Aulia's academy**; subtitle `Academic life, beautifully organized.`
- Feel: pastel pink, minimalis, elegan, readable; no heavy gradients/animations.
- Visual starting point: existing prototype screenshots & HTML in `prototype/`.

## Tokens (starting point; adjust for WCAG contrast)
- bg `#FFF9FC`; surface `#FFFFFF`; subtle `#FBE8F0`
- primary `#B35F83`; primary-hover `#974A6B`; accent `#E7A2BF`
- blush `#F8C8DC`; ink `#713F55`; muted-text `#865E73`
- success and warning must be distinguishable by both icon and text, not color alone.
- Font: `Plus Jakarta Sans` / system fallback (do not need remote font for offline shell).
- radius: 12px buttons, 16px cards, 20px dialogs; soft 1px borders.
- Mobile viewport starts 320px wide; safe-area padding for iPhone notch/home indicator; bottom navigation 4 primary tabs + More.
- Desktop sidebar + content 2-column (calendar and task panel) when wide enough.

## Pages
Auth/Onboarding, Dashboard, Calendar (day/week/month), Courses, Tasks, Presentations, My Files, Focus, Study Insights, Aulia AI, Notifications, Settings/Profile.

## Interaction rules
- All create/edit forms support validation, cancel, save-in-progress, keyboard accessible; errors per field, not silent toast.
- Delete and destructive reset require confirmation; warn if unsaved changes.
- Buttons working or disabled with accurate explanation; no inert decorative call to action.
- Loading skeleton, empty state (with obvious Add action), offline state, permission denied state, quota reached state, expired Google authorization, conflicts, overdue tasks.
- Status chips: To Do/In Progress/Done/Overdue; presentation Upcoming/Prepared/Presented.
- Distinguish live integration status from demo; e.g. `Google Drive: Not connected`.
- Use dynamic timezone / dates from real system settings, never hardcode example 'today'.
- Accessibility: keyboard focus visible; contrast for critical text ≥4.5:1, touch targets at least ~44 CSS px.

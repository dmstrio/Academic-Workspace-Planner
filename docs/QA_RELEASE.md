# QA & Release Gates

## Automated
- Typecheck (`tsc --noEmit`), eslint, unit tests for input validation, recurrence daylight/timezone edge cases, reminder cancellations, due-date logic, analytics numerator/denominator.
- API tests: unauthorized / spoofed `user_id` / cross-account ID forbidden, validation errors, optimistic concurrency, idempotent requests.
- Browser e2e (Playwright) for create/edit/complete task, recurring schedule exception, presentation checklist, calendar switches, data reload.
- Migrations up/down strategy, backup restore dry run; fallback if roll-back migration cannot undo safely.
- Gemini adapter test mocked for 429, permission denied, free tier unavailability; no paid model fallback.
- OAuth mocked + controlled manual integration test for consent errors and token expiry; no permanent credentials in logs.

## Device physical UAT
- iPhone 16 iOS 26.6: add HTTPS PWA to Home Screen, standalone launch, bottom nav/safe area, enable permission via user gesture, real push after closing app and locking screen; denied permission handling; notification click deep link.
- Android: install PWA, tests for permissions, push, calendar/task CRUD.
- Desktop: Chrome/Edge + Safari macOS if possible; responsive sidebar; keyboard-only input.
- Multi-device: create on desktop, access after refresh on phone, conflict behavior, sign out & re-authenticate.
- Offline: shell cached where configured, never present stale data as freshly synced; recover on reconnection.

## Go/no-go
- Critical gates: no cross-account data leaks; real persistence, backup; overdue reminders not duplicated; auth/OAuth stable enough for intended use; privacy consent; zero paid resources.
- Do not silently label Google Calendar 'synced' unless two-way sync is proven, nor AI 'live' if account missing free eligibility.
- Must have deployment notes, known limitations, changelog, recovery steps.

## User acceptance
User personally validates iPhone notifications, Google authorization and file opening; agent may not infer these from desktop tests.

# Implementation Plan — Antigravity milestone gates

## Process rules
- One milestone at a time; agent summarizes changed files, commands and test evidence, remaining blockers.
- Commit when green; don't use 'DONE' if only UI demo.
- External admin actions (Google Cloud consent screen, Worker production secrets, deployment, account billing) require user action or explicit approval.
- At every milestone, re-check zero-cost and iPhone support.

### M0 Audit & feasibility probes — BEFORE code rewrite
- Verify supplied prototype source can be opened, list page/features and reusable assets.
- Probe Cloudflare Free Worker 10ms CPU with chosen auth library and Web Push cryptography (local wrangler/test worker without production deploy).
- Verify current Gemini Free Tier model availability in user's project once credentials are set locally; do not claim it works before test.
- Verify Google OAuth minimal-scope flow and feasibility without owned paid domain. If not feasible, spec fallback Drive link + ICS export clearly.
- Record risk register and updated ADRs before stack lock.

### M1 Project setup
- New React + Vite TS frontend; Tailwind; routing; Hono Worker and D1 migrations; Vitest, lint, typecheck; Git repo private; cloudflare configs free tier.
- Definition of done: local Worker serves SPA + `/api/health`, build/test green, not yet live.

### M2 Design conversion
- 12+ navigable UI screens reflecting prototype, mobile/desktop; accessible forms and states.
- No raw `app.js` monolith copied verbatim to React.
- DoD: 320px and desktop screenshots, navigation test green, no fake backend status.

### M3 Accounts and database
- Auth reviewed and implemented, D1 schema, ownership, CRUD academic entities, repeat occurrence generator/exception overlay.
- DoD: authenticated CRUD works persistently, user separation tests.

### M4 Academic features
- Dashboard, classes, tasks, presentations, calendar integration; deadlines and filters.
- DoD: cross-page data consistent, navigation and recurrence tests green.

### M5 Productivity & Files
- Focus sessions, stats; file link first; Google Picker/upload only after OAuth gate green.
- DoD: file accessible from second device via same Google account; stats consistent.

### M6 Reminder engine
- Push subscription, job materialization, cron processing, cancel/reschedule, dedupe, retry.
- DoD: real iPhone Home Screen push when app closed; verify errors after permissions denied, offline, token expired.

### M7 External calendar & Gemini
- Google Calendar two-way sync if auth gate green; otherwise ICS fallback clearly labeled.
- Gemini Free Tier backend secret, plan suggestions, opt-in shared docs, 429 graceful.
- DoD: authenticated staging test, no paid fallback, usage remains free.

### M8 Quality, migration & backups
- e2e tests, threat model, a11y, performance, iOS PWA, Android PWA, desktop, backup/export/import, rollback script.
- DoD: all critical QA checks pass, zero-cost checks verified.

### M9 Private Production
- User-approved deploy with Cloudflare secret configuration, real OAuth consent configs (if eligible), limited private user access, smoke tests, alerts/backup.
- DoD: reliable academic CRUD and reminders; all external feature statuses reflect reality.

## Critical risk choices
R1 Workers Free CPU 10ms insufficient for auth/Web Push cryptography → evaluate compatibility or alternate compliant free mechanism, escalate.
R2 OAuth testing tokens expire, owned-domain/verification required → retain Drive link + ICS export until legitimately resolved.
R3 Gemini Free Tier not eligible / model unavailable → show AI unavailable, do not enable billing.
R4 No free durable file storage beyond personal Drive → keep metadata in D1 and user-owned Drive as single source of file bytes.
R5 Reminder delivery is best effort, not hard real-time → show scheduler/log/notification delivery distinction.

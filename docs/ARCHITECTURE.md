# Architecture — PWA + Cloudflare Workers

## High-level flow
```
iPhone / Android / Desktop PWA (React + Vite)
  ├── HTTPS API requests → Cloudflare Worker (Hono)
  │   ├── auth/session boundary
  │   ├── D1 (academic entities + notification jobs)
  │   ├── Gemini API (backend secret, free tier verified)
  │   └── Google Calendar/Drive OAuth bridges (only granted scopes)
  ├── web push subscription ↔ Worker (/api/push/subscriptions)
  └── Google Picker/Drive UI (user-granted, limited scope)
Cron Trigger (1 min if eligible) → Worker scheduled() → due jobs (D1)
  → Web Push services (VAPID + encrypted payload) → Service Worker → iPhone lockscreen
```

## Core decisions
- Frontend single React SPA bundled as Worker Static Assets. Use `@cloudflare/vite-plugin` if supported; verify version and build setup before lock-in.
- API hosted same origin `/api/*`, to simplify cookie/CORS, secure headers, production HTTPS.
- Hono handlers with input validation (Zod), server-side auth/ownership, pagination.
- D1 + Drizzle migrations: local → staging → production; never run destructive migrations production without snapshot/approval.
- Only one Service Worker registration; PWA `manifest.webmanifest` with proper icons and display=standalone.
- Cloudflare Workers Free 10ms CPU per invocation is **a real constraint**. Benchmark authentication crypto, Web Push VAPID/crypto and Gemini adapter. If a feature cannot fit, report blockers; NEVER switch to paid silently.

## API rough draft (authenticated unless noted)
`GET/POST /api/semesters`; `GET/POST/PATCH/DELETE /api/courses`; `/api/class-schedules`; `/api/class-exceptions`; `/api/tasks`; `/api/presentations`; `/api/presentation-checklist`; `/api/focus-sessions`; `/api/dashboard`; `/api/stats`; `/api/notifications`; `/api/push/subscriptions`; `/api/settings`; `/api/files`; `/api/integrations/drive`; `/api/integrations/google-calendar`; `/api/ai/chat`. All foreign keys validated against logged-in user.

## Web Push reliability rules
- Server uses UTC instants for job due_at; schedule recurrence uses local civil time + IANA timezone.
- On event update, version reminders and invalidate old jobs; unique key `(user_id, target_type, target_id, occurrence_at, offset_minutes, device_id)` for idempotency.
- Cron selects due not-sent jobs, claims before attempting send, tracks delivery acceptance; do not falsely claim displayed to device.
- Retry with backoff and max attempts; handle expired subscription 404/410.
- iPhone: actual Home Screen web app + user-gesture permission required; Lock Screen behavior follows iOS settings.

## Google Drive architecture
**Phase A:** user pastes a Google Drive file link. Store provider, file ID (if parseable), title, mime, associated course/presentation, owner_user_id, url and timestamps in D1. Open original link. This is cross-device with same Google account and appropriate permissions, *not in-app upload*.
**Phase B:** implement Google OAuth and Picker with least privilege `drive.file` for files created/opened via app. Browser-assisted direct upload to Drive API is preferable to proxying large file through Cloudflare Worker. Refresh token encrypted at rest if needed. The `drive.file` scope cannot crawl all Drive contents automatically; user selects files. If Google OAuth testing tokens expire (7-day rule), do not claim persistent sync until resolved.

## Google Calendar
- Decide source of truth: D1 internal. Maintain external Google event ID, calendar ID, etag, last_sync_token, last write source, updated_at.
- On first connect, initial import, then incremental sync with token; if token invalid, full resync. User controls which classes/tasks/presentations export.
- Conflict resolution: preserve both histories, present conflict dialog or consistent explicit precedence. Do not silently erase.
- Fallback ICS export for no OAuth. Label fallback as export, not sync.

## AI adapter
- Model in configuration (default `gemini-3.5-flash-lite`) only if project displays Free Tier eligibility. Higher model optional if free tier eligible, no forced fallback to paid model.
- Worker secret `GEMINI_API_KEY`, size/throughput caps, per-user request limiter, prompt text sanitization, no secrets in prompts.
- Default structured context = minimum necessary course/task metadata. Sending full private PDFs requires explicit consent per submission; avoid automatic Drive scraping.
- AI replies are advisory; all changes to task/deadline require user confirmation followed by validated API action.

## Event schemas
Keep core data stable and version migrations rather than tying UI state directly to localStorage prototype; migrate existing local data only via opt-in import.

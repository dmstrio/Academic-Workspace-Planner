# Data Model v1 — Cloudflare D1 / SQLite

## Rules
All user-owned entities carry `user_id TEXT NOT NULL`, foreign keys and indexes; use UUID/ULID string IDs. UTC timestamp as integer epoch ms or ISO UTC; choose one consistently. Civil recurring start/end times need `HH:mm` + `timezone` (default `Asia/Jakarta`). Every mutation has `updated_at`; restore/export includes schema version. Server validates cross-table user ownership before writes.

## Tables
- `users(id, email UNIQUE, display_name, created_at, updated_at)` (extend auth library schema)
- `sessions(id, user_id, expires_at, token_hash, created_at)` / provider-specific auth tables per validated lib
- `settings(user_id PK, timezone, theme, class_remind_offsets_json, task_remind_offsets_json, presentation_remind_offsets_json, consent_ai_docs_at)`
- `semesters(id, user_id, label, start_date, end_date, active, created_at, updated_at)`
- `courses(id, user_id, semester_id, name, code, lecturer, location, color, archived_at, created_at, updated_at)`
- `class_schedules(id, user_id, course_id, weekday 0..6, start_local, end_local, timezone, effective_from, effective_until, online_link, room, created_at, updated_at)`
- `class_exceptions(id, user_id, schedule_id, occurrence_date, kind CANCELLED|RESCHEDULED|ONLINE, start_at_utc, end_at_utc, room_override, note, created_at, updated_at)`; unique(schedule_id,occurrence_date)
- `tasks(id, user_id, course_id, title, description, due_at_utc, timezone, priority, status, completed_at_utc, created_at, updated_at)`
- `task_checklist(id, user_id, task_id, title, is_done, sort_order, updated_at)`
- `presentations(id, user_id, course_id, title, topic, format INDIVIDUAL|GROUP, members_json, start_at_utc, end_at_utc, location, status, notes, created_at, updated_at)`
- `presentation_checklist(id, user_id, presentation_id, title, is_done, sort_order, updated_at)`
- `drive_files(id, user_id, course_id NULL, presentation_id NULL, provider_file_id, title, mime_type, drive_url, file_size NULL, source LINK|PICKER|UPLOAD, created_at, updated_at)`; DO NOT store raw binaries.
- `focus_sessions(id, user_id, course_id NULL, started_at_utc, ended_at_utc, duration_sec, mode, completed, client_session_id UNIQUE, created_at)`
- `reminder_rules(id, user_id, target_type CLASS|TASK|PRESENTATION, target_id, offset_minutes, enabled, updated_at)`; validation guards targeted user ownership
- `push_subscriptions(id, user_id, device_label, endpoint_unique, p256dh, auth_secret_encrypted, user_agent, enabled, last_success_at, created_at, updated_at)`
- `notification_jobs(id, user_id, reminder_rule_id, occurrence_utc, scheduled_at_utc, status, attempts, claimed_at, sent_at, last_error, unique_job_key UNIQUE, created_at, updated_at)`
- `notifications(id, user_id, job_id NULL, title, body, opened_at, created_at)`
- `external_connections(id, user_id, provider GOOGLE, scope_set, token_ciphertext, refresh_expiry NULL, status, created_at, updated_at)`
- `calendar_sync_state(id, user_id, calendar_id, sync_token_ciphertext NULL, last_sync_at, status)`
- `external_event_mappings(id, user_id, target_type, target_id, google_event_id, calendar_id, etag, last_sync_at)`
- `audit_events(id, user_id, action, entity, entity_id, created_at)` (avoid sensitive raw request contents)

## Indexes and constraints
- Courses by `(user_id, semester_id)`; tasks by `(user_id, due_at_utc, status)`; presentations by `(user_id, start_at_utc)`; schedules by `(user_id, weekday)`; notifications by `(user_id, created_at)`; jobs by `(status, scheduled_at_utc)`.
- Transactions when changing activity and reminder job generation; avoid multi-step inconsistency. D1 SQLite foreign keys enabled; verify actual migration behavior.
- Keep data retention manageable, e.g. job logs expire after 60–90 days (configurable).

## Data portability
JSON export: users excluded secrets, semesters, courses, schedules/exceptions, tasks, presentations/checklists, focus sessions, file references, settings. Never export OAuth tokens or subscription secrets in normal backup. Document manual Drive file copy (not in JSON backup).

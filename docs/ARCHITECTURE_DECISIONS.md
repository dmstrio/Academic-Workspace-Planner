# Architectural Decision Records (ADR) — Aulia's academy

**Project Name:** Aulia's academy  
**Date:** 24 October 2026  
**Status:** In Progress / Milestone 0 & 1  
**Budget & Constraint:** Rp0 / Zero-paid services, fail-closed, Cloudflare Workers Free (10ms CPU), D1 Free, Gemini Free Tier only.

---

## ADR-001: Authentication Strategy under Cloudflare Workers Free 10ms CPU

### Context
Cloudflare Workers Free enforces a hard limit of **10ms CPU time per request**. CPU time measures active CPU execution (not waiting on network/I/O).
Standard server-side password hashing libraries (such as `scrypt` with $N=16384, r=16, p=1$ used by default in libraries like Better Auth or `argon2id`) require between 30ms to 250ms of pure CPU time, which immediately triggers Cloudflare **Error 1102 (Worker Exceeded Resource Limit)** on the Free tier. Furthermore, workerd natively caps WebCrypto PBKDF2 iterations to 100,000, and PBKDF2 at 100k-210k iterations hovers around 15ms-40ms CPU in edge isolates.

### Decision
1. **Primary Authentication:** **WebAuthn Passkeys (FIDO2 / TouchID / FaceID / Windows Hello)** + **HttpOnly Session Cookies** backed by D1.
   - Verification of P-256 / ES256 signatures in WebCrypto takes **< 0.5ms CPU**, perfectly within the 10ms ceiling.
   - Provides phishing-resistant authentication natively supported on iOS 16+ (iPhone 16 iOS 26.6), Android, and desktop browsers.
2. **Alternative / Account Recovery:** **HMAC-signed Email Magic Link / OTP** or **Google Sign-In (OAuth 2.0 / OpenID Connect)**.
   - Verification of Google ID tokens / userinfo or HMAC magic links requires < 1ms CPU.
3. **Session Management:** Cryptographically secure 32-byte session tokens generated via `crypto.getRandomValues`, stored as SHA-256 hashes in Cloudflare D1 `sessions` table. SHA-256 digest takes **< 0.05ms CPU**.
4. **Rejection of Heavy Password Hashing:** Classical password authentication with `argon2` or `scrypt` is rejected on Workers Free to prevent Error 1102 crashes. No downgrade to insecure algorithms (like MD5 or unsalted SHA) will ever be used.

---

## ADR-002: Cloudflare Workers Free & D1 Storage and Compute Bounds

### Context
The application must run indefinitely at **Rp0** cost without risk of auto-billing or account suspension.

### Decision
1. **Compute Limits:**
   - Worker HTTP requests: 100,000 requests/day, 10ms CPU limit.
   - Cron Triggers: 5 triggers per account, 10ms CPU limit per scheduled invocation.
   - Static Assets: Bundled via Vite and served through Cloudflare Workers Static Assets (max 25 MiB per file, up to 20,000 files).
2. **D1 Database Limits:**
   - 5 Million rows read / day.
   - 100,000 rows written / day.
   - 5 GB total SQLite storage.
   - **Optimization:** Every foreign key and frequently filtered column (`user_id`, `course_id`, `due_at_utc`, `status`) must have an explicit B-tree index to prevent full table scans that exhaust read quota.
3. **Fail-Closed Policy:**
   - If Cloudflare quota thresholds are approached, the system logs warnings and gracefully serves cached static assets with read-only indicators. No automatic tier upgrade or card attachment.

---

## ADR-003: Google Drive & Google Calendar Integration Feasibility

### Context
User requires academic file references and calendar integration without external paid object storage (e.g., AWS S3 or Cloudflare R2).

### Decision
1. **Google Drive Storage (Phase A & B):**
   - **Zero Binary Storage in D1/Workers:** Cloudflare D1 will never store raw file binaries or PDFs.
   - **Phase A (Immediate):** User-provided Google Drive URL parser. The app stores URL, file ID, MIME type, and metadata in D1. Opening files delegates to Google Drive with user's Google session permissions.
   - **Phase B (OAuth):** Minimal scope `https://www.googleapis.com/auth/drive.file` combined with Google Picker API. `drive.file` is classified by Google as a **non-sensitive scope** (no full CASA / third-party security assessment required). The app only accesses files explicitly picked or created by the user.
2. **Google Calendar Sync vs. Fallback:**
   - Scope `https://www.googleapis.com/auth/calendar.events` is classified as **sensitive**.
   - Under Google Cloud "Testing" publishing status with external users, refresh tokens expire every **7 days** (`invalid_grant`), requiring weekly re-authentication.
   - **Honesty Rule:** Until the user sets the Google Cloud project status to "Production" (or uses internal workspace), two-way background sync cannot be labeled as permanent `LIVE`.
   - **Fallback:** Standard `.ics` (iCalendar) feed / export for calendar imports, clearly labeled as `EXPORT / MANUAL`, not `LIVE SYNC`.

---

## ADR-004: Gemini AI Free Tier & Academic Privacy Protocol

### Context
Aulia AI provides study planning, task prioritization, and timetable assistance. Must be strictly zero-cost and preserve academic privacy.

### Decision
1. **Model & Endpoint:**
   - Use only Google AI Studio Free Tier endpoint. Default candidate: `gemini-3.5-flash-lite`.
   - Rate limit handling: Gemini Free Tier provides 15 RPM / 1M TPM / 1500 RPD. On HTTP 429, fail closed and display user-friendly cooldown notice; never fall back to paid API endpoints.
2. **Privacy & Content Consent:**
   - Google Terms state that inputs to Gemini Free Tier may be reviewed by human reviewers and used to train Google products.
   - **Strict Opt-In:** Full academic documents, private PDF lecture slides, or sensitive personal texts will NEVER be sent to Gemini without explicit user toggle/consent per document.
   - Default AI context contains only high-level sanitized metadata (course name, task title, deadline timestamp).
3. **Advisory Role:**
   - Gemini cannot mutate the database directly. It provides structured JSON recommendations; the user must click "Accept / Add to Schedule" which triggers a validated client/server mutation.

---

## ADR-005: Web Push Architecture & Offline PWA Capabilities

### Context
Timely reminders for classes and deadlines must reach the user on iPhone 16 (iOS 26.6), Android, and desktop when the PWA is closed.

### Decision
1. **Apple Web Push on iOS:**
   - iOS 16.4+ requires the web app to be added to the **Home Screen** (standalone mode) and notification permission requested via an explicit **user gesture** (button click).
2. **VAPID & Payload Encryption:**
   - Uses Web Push standard (RFC 8291 aes128gcm with P-256 ECDH + HKDF).
   - In Cloudflare Workers, WebCrypto handles ephemeral ECDH and AES-GCM in **~0.4ms CPU**, enabling Cloudflare Cron Triggers to process due reminders within the 10ms CPU budget.
3. **PWA Single Service Worker:**
   - Exactly one Service Worker registered via Workbox / Vite PWA plugin. No conflicting prototype `sw.js` and production `sw.js`.
4. **Data Sync & Offline:**
   - Application shell and static assets cached for offline viewing.
   - Offline mutations display `PENDING SYNC` until connection restored to prevent silent merge conflicts.

---

## ADR-006: Toolchain & Node.js Engine Compatibility Pinning

### Context
The user's local development environment runs **Node.js v22.11.0**.
Latest releases of Vite 7/8 and Vitest 5 strictly require `Node >= 22.12.0`, and TypeScript 7 / ESLint 10 have breaking peer-dependency conflicts with current Cloudflare Worker toolchains.

### Decision
1. **Pinned Toolchain for Node 22.11 Compatibility:**
   - `vite`: `^6.4.5` (supports Node 22.11)
   - `@vitejs/plugin-react`: `^5.2.0`
   - `vitest`: `^3.2.7`
   - `typescript`: `~5.9.3` (compatible with `typescript-eslint` 8.x)
   - `react-router`: `^7.18.4` (Node >= 20.0.0)
   - `@cloudflare/vite-plugin`: `^1.65.0`
   - `wrangler`: `^4.152.0`
   - `tailwindcss`: `^4.3.3` with `@tailwindcss/vite`
2. **Upgrade Path:**
   - When the user upgrades Node.js to `>= 22.12.0`, Vite and Vitest can be upgraded to major versions seamlessly.

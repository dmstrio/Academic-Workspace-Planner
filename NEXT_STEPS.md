# Next Steps & Milestone Execution Plan — Aulia's academy

## Milestone M1: Production Scaffolding & Foundation

### Objective
Scaffold the production-oriented architecture (`React + Vite + TypeScript + Tailwind CSS + Hono + Cloudflare D1 + PWA Service Worker`), integrate shared design primitives matching the static prototype, and verify all development/build/test scripts pass locally with zero external paid services.

---

### Task Breakdown & Sequence

#### 1. Dependency Installation & Lockfile
- **Command:** `npm install`
- **Acceptance:** `node_modules` populated without engine warnings; compatible with Node v22.11.0.

#### 2. Project & Build Configuration
- **Files:**
  - `tsconfig.json`, `tsconfig.app.json`, `tsconfig.node.json`, `tsconfig.worker.json`
  - `vite.config.ts` (with `@cloudflare/vite-plugin`, `@tailwindcss/vite`, `@vitejs/plugin-react`, `vite-plugin-pwa`)
  - `wrangler.jsonc` (D1 binding `DB`, compatibility date `2026-10-23`, assets directory `./dist/client`)
  - `drizzle.config.ts` (SQLite/D1 dialect pointing to `./src/server/db/schema.ts`)
  - `eslint.config.js`
- **Acceptance:** Vite builds client bundle and Worker bundle seamlessly into unified assets.

#### 3. Backend Foundation (Hono + D1 + Health Endpoint)
- **Files:**
  - `src/server/index.ts` (Hono app entry point for Cloudflare Worker)
  - `src/server/routes/health.ts` (`GET /api/health` returning system status, timestamp, environment, database connectivity indicator)
  - `src/server/db/schema.ts` (Initial D1 Drizzle schema for users, sessions, courses, tasks)
  - `drizzle/migrations/0000_init.sql` (Initial migration DDL)
- **Acceptance:** `GET /api/health` responds with HTTP 200 `{ status: "ok", app: "Aulia's academy", version: "0.1.0" }`.

#### 4. Design System & Frontend Primitives
- **Files:**
  - `src/client/index.html` (PWA meta tags, viewport with `viewport-fit=cover`, theme-color `#fff8fb`, fonts)
  - `src/client/main.tsx` (React 19 root mounting)
  - `src/client/App.tsx` (Main layout with Aulia's academy branding, pastel pink design tokens, sidebar + bottom nav)
  - `src/client/index.css` (Tailwind CSS v4 `@import "tailwindcss";` with custom theme variables matching prototype: `--color-primary`, `--color-blush`, `--color-surface`, etc.)
  - `src/client/components/Brand.tsx`
  - `src/client/components/Sidebar.tsx`
  - `src/client/components/BottomNav.tsx`
  - `src/client/components/StatusBadge.tsx` (distinguishing `DEMO`, `LOCAL`, `PENDING SETUP`, `LIVE`)
- **Acceptance:** Visual identity strictly mirrors the interactive prototype: pastel pink palette, 16px cards, 12px pill buttons, safe area insets for iPhone 16.

#### 5. PWA Manifest & Service Worker
- **Files:**
  - `src/client/manifest.webmanifest`
  - Icons linked from `prototype/aulias_academy_prototype/icon-*.png`
  - Single unified service worker registration with offline fallback.
- **Acceptance:** Manifest validates in browser, displays standalone mode, zero console errors regarding duplicate service workers.

#### 6. Verification & Automated Test Suite
- **Commands:**
  - `npm run typecheck` (`tsc -b`)
  - `npm run lint` (`eslint .`)
  - `npm test` (`vitest run` testing `/api/health` and basic rendering)
  - `npm run build` (Client + Worker output verified)
  - `npm run dev` (Local server verified on `http://localhost:5173` or `http://localhost:8787`)
- **Acceptance:** All tests green, zero TypeScript errors, build completes cleanly under 10 seconds.

---

### Subsequent Milestones (Preview)
- **M2: UI Screens & Prototype Conversion** (12+ responsive pages converted from prototype to modular React components).
- **M3: Accounts & Persistent Database** (WebAuthn Passkey + D1 sessions, user-scoped CRUD).
- **M4: Academic Core** (Dashboard, class recurrences, task deadlines, presentations).
- **M5: Productivity, Files & Drive Integration** (Focus Pomodoro timer, Google Drive Phase A link parser & Phase B Picker).
- **M6: Reminders & Cloudflare Cron Web Push** (VAPID encryption, iPhone Home Screen notifications).
- **M7: Calendar Sync & Gemini AI Free Tier** (Google Calendar fallback ICS + OAuth sync, Gemini Free Tier assistant).
- **M8: Quality, Security & Zero-Cost Audit** (End-to-end tests, a11y, backup/export).
- **M9: Production Deployment** (Cloudflare Workers deploy only with explicit user permission).

# MASTER PROMPT — Google Antigravity / Aulia's academy

Act as a senior full-stack engineer, cloud architect, product designer, application security reviewer, and QA automation engineer. Work **inside the opened repository** with terminal, code editor and browser tools available to you. This is an existing product with a supplied static prototype. Do not start from blank design without inspecting the prototype.

## Source of truth
Read `README_START_HERE.md` and **every document** inside `docs/` BEFORE writing code. Treat these project specs as constraints. Maintain an accurate milestone tracker and create concise Architectural Decision Records (ADR) for deviations. Project name is exactly **Aulia's academy**.

## Goals
A private academic organizer with 13 v1 features: login & sync; dashboard; recurring classes; courses; tasks; presentations; push notifications; day/week/month calendar; Google Calendar sync; Drive file references/select/upload; Pomodoro; analytics; Aulia AI on free Gemini; on installable PWA for iPhone 16 iOS 26.6, Android, desktop.

## Tech direction
TypeScript, React, Vite, Tailwind CSS, Hono, Cloudflare Workers Free+Static Assets, Cloudflare D1 Free, Drizzle, PWA+Service Worker, Cloudflare Cron/Web Push. Google Drive personal storage and Google Calendar via minimal OAuth as permitted. Gemini API Free Tier only, no billable fallback. Authentication approach must pass Free Worker CPU/cryptography and OAuth compliance checks before finalizing. No R2, Firebase Blaze, paid domains, paid API or any auto-billing.

## Strict controls
- **Zero paid services:** never activate billing, attach a card, pay for resources, deploy to production, or modify credentials without asking for explicit user permission first.
- No secrets in git, frontend bundle, screenshots or output. Do not ask for account passwords; use local environment examples and cloud secret injection.
- Never fake feature availability. Label demos vs real integration. Do not imply `Google Calendar Sync` or Drive upload works if only link/ICS export exists.
- No broad Drive access. Default `drive.file`+Google Picker or user-provided Drive link.
- Never send private PDFs, academic data or file contents to Gemini without user opt-in; prefer minimal context.
- Do not use Google AI/Gemini paid tier, even after free quota exhausted. Fail closed with appropriate UI message.
- No data destruction or remote deployment without explicit review.

## FIRST RESPONSE / STAGE 0 (do now)
1. Audit prototype source files and list reusable layout/components/behavior and known simulation-only features.
2. Read all product documents. Create `docs/ARCHITECTURE_DECISIONS.md` to record chosen auth solution, free-tier limitations, and Google OAuth/Drive feasibility.
3. Check Node/TypeScript/cloudflare tooling and official docs for compatibility. Run local spike for Worker Free 10ms CPU suitability with auth and Web Push crypto, without any remote paid resources. Mark unresolved if real staging not possible.
4. Write detailed `NEXT_STEPS.md` containing ordered tasks for milestone M1, with acceptance and commands. Show the user your audit/findings and proposed files; then start M1 (scaffold code) if it requires no external approval.

## M1 IMPLEMENTATION (after audit)
Scaffold a production-oriented project (React+Vite TS + Tailwind + Hono Worker + D1 migration starter) and begin converting shared design primitives. Keep original static prototype untouched in `prototype/` for reference. Add `npm run dev`, `npm run build`, `npm run typecheck`, `npm run test`. Create `/api/health` and PWA manifest/one service worker; make the default screen show Aulia's academy branding. Verify local dev app responds and builds.

## Report format after every milestone
- Changed/created file paths
- Screens and endpoints actually working (DEMO or LIVE)
- Commands/tests run + pass/fail output summary
- Cost/secret/security changes (ideally none)
- External setup blockers requiring user action
- Next milestone and open risks

No promises of background delivery. Work to the extent possible in the current session with files/tests; ask for explicit approval only for sensitive external operations.

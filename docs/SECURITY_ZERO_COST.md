# Security, Privacy & Zero-Billing Policy (binding for agents)

## Hard prohibitions
1. Never turn on billing, upgrade tiers, attach payment method, buy domain, create paid resources or deploy a paid third-party service without explicit user approval.
2. Never ask the user to paste passwords, OAuth refresh tokens, API keys, or private keys in the chat/code repository. Store in Cloudflare secrets, local `.dev.vars` (gitignored), or provider secret management.
3. No public access to other users' data; enforce auth and ownership on **every** API endpoint and mutating operation.
4. Never read all private Google Drive files using broad Drive scope. Use minimal `drive.file` and Google Picker for user-selected files, or simple Drive links.
5. Never imply production push, Google sync, authentication or Gemini availability when simulated.

## Free tier first & fail-closed
- Cloudflare Workers Free: current docs ~100k requests/day, 10ms CPU per invocation, 5 Cron Triggers/account. Keep within limits; benchmark Web Push crypto and auth hash CPU.
- Cloudflare D1 Free: current docs 5M rows read/day, 100k rows written/day, total 5GB; can reject operations above limits.
- Gemini API: use only a project **confirmed Free Tier** in Google AI Studio. Default model candidate `gemini-3.5-flash-lite`; actual models and limits queried/configured, not assumed. Free Tier may use contents to improve Google products. Explicit consent for documents and highly private text. 429 → notify and stop; no billed fallback.
- Google Drive: use user's existing account storage, no app-owned R2/S3 bucket. Private links preserve Drive permissions; cross-device access depends on Google account authorizations.
- Google OAuth: External 'Testing' refresh token may expire after 7 days. Do not ship claiming durable background sync without testing and verifying publishing/consent requirements.
- Free domains `workers.dev` may be fine for PWA HTTPS, but Google OAuth branding/verification or some production configs may demand domain ownership. Stop and report if custom domain/billing becomes necessary. Do not claim unrestricted Google OAuth is guaranteed free for this setup.
- Backup: D1 export and user-downloadable academic JSON data. Backup excludes secrets; Drive files stay in Drive.

## Baseline security controls
- HTTPS only; strict CORS/same-origin; cookie Secure/HttpOnly/SameSite; CSRF protections for session mutations.
- Server-side Zod validation; sanitize output; no arbitrary HTML injection.
- Auth rate limiting; anti-bruteforce strategy; secure password hashing reviewed for Workers Free CPU. Avoid rolling own crypto. If safe auth cannot run within free CPU, do not downgrade protections; evaluate different free auth pathway, document decision.
- Google OAuth: PKCE, state/nonce, callback validation; token encryption at rest, restricted logs; revocation/disconnect.
- Web Push: VAPID private key in secret store; encrypt payload; remove expired endpoints; per-user subscriptions.
- Handle AI prompt injection in linked documents: treat external content as untrusted; never let Gemini autonomously mutate calendar/tasks without confirmation.
- CI secret scanning, dependency audit, no real secrets in screenshots or error logs.
- Required status labels: `SIMULATED`, `LOCAL`, `CONNECTED`, `UNAVAILABLE`, `RATE-LIMITED`.

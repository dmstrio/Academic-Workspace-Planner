# Sources / Decisions to verify at implementation

Date checked: 24 October 2026. Official sources, not dependency pins:
- Cloudflare Workers limits: https://developers.cloudflare.com/workers/platform/limits/
- Cloudflare D1 pricing: https://developers.cloudflare.com/d1/platform/pricing/
- Gemini pricing: https://ai.google.dev/gemini-api/docs/pricing
- Gemini rate limits: https://ai.google.dev/gemini-api/docs/rate-limits
- Gemini troubleshooting (Free Tier eligibility, 429): https://ai.google.dev/gemini-api/docs/troubleshooting
- Google Drive scopes: https://developers.google.com/workspace/drive/api/guides/api-specific-auth
- Google Drive JS upload: https://developers.google.com/workspace/drive/api/guides/manage-uploads
- Google OAuth token expiration: https://developers.google.com/identity/protocols/oauth2/
- Apple Web Push: https://developer.apple.com/documentation/usernotifications/sending-web-push-notifications-in-web-apps-and-browsers

## Decisions pending feasibility — DO NOT ASSUME
1. **Auth mechanism**: Better Auth + Cloudflare D1 is candidate; validate secure password hashing under Workers Free 10ms CPU and OAuth requirements. No unsafe downgrade.
2. **Google Drive**: Basic link open can ship immediately. Direct in-app upload/Picker requires authorized OAuth/Drive API and consent configuration; test project restrictions. Open files across devices depends on Drive account permission.
3. **Google Calendar**: Two-way sync subject to OAuth consent/publishing; explicit export ICS fallback not equivalent to sync.
4. **Gemini**: Default model `gemini-3.5-flash-lite` only while explicitly shown as free for user's project; verify availability/limits. Alternative optional model free tier e.g. `gemini-3.8-flash` if eligible. Free tier may process prompts for service improvement; opt-in before private file contents sent.
5. **Workers Cron/Web Push**: free CPU and encryption compatibility benchmark required; schedule cron via UTC.
6. **Private hosting**: `workers.dev` offers no App Store requirement, but third-party OAuth/publishing rules may require extra verification/domain control.

No external service has yet been connected, tested using real credentials, or deployed as production by these documents.

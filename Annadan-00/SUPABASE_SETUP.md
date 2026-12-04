# Annadan — Supabase-connected build

This version removes the old Python/FastAPI dependency from this frontend build. Authentication and the core food workflow use the existing Supabase project directly.

## Open locally

1. Extract this folder.
2. Open the `Annadan` folder in VS Code.
3. Open the VS Code terminal in this folder and run:

   ```powershell
   py -m http.server 5500
   ```

4. Visit `http://localhost:5500/login.html` or `http://localhost:5500/register.html`.
5. Do not open the HTML files with `file://`; the app uses ES modules and Supabase.

## Supabase project

- Project: `AnnaDan`
- Project ref: `dimzrlhahnjvryklrauv`
- Project URL: `https://dimzrlhahnjvryklrauv.supabase.co`
- Browser key: publishable key (`sb_publishable_...`) is configured in `js/supabase-client.js`.

The publishable key is designed for browser use. Never add a Supabase secret/service-role key to HTML, JavaScript, Git, or this folder.

The SQL changes have already been applied to the connected Supabase project. Matching migration files are kept under `supabase/migrations/` for source tracking.

## Gemini Assistant setup

The authenticated `gemini-assistant` Supabase Edge Function is deployed. It answers questions using Annadan project knowledge and tries Google Search grounding for wider/current questions. If Search grounding returns a quota/tier error, it retries once without Search so ordinary Gemini answers can still work. To enable responses:

1. Create a Gemini API key in [Google AI Studio](https://aistudio.google.com/apikey).
2. Open [Supabase Edge Function Secrets](https://supabase.com/dashboard/project/dimzrlhahnjvryklrauv/functions/secrets).
3. Add `GEMINI_API_KEY` with your API key.
4. `GEMINI_MODEL` is optional; the current default is `gemini-3.8-flash`. Do not add it unless you intentionally need to override the default.
5. Never send the API key in chat or place it in browser code.

The function uses Google's Interactions API. Current Gemini API documentation describes Interactions as the default API for new integrations: https://ai.google.dev/gemini-api/docs/get-started. Google's pricing page currently lists Google Search grounding for Gemini 3.8 Flash as unavailable on the Free tier; without Search grounding, basic text responses may still be available. Check https://ai.dev/rate-limit and https://aistudio.google.com/billing if Google returns HTTP 429. A quota error means the key reached Google; it is not a Supabase attachment error: https://ai.google.dev/gemini-api/docs/pricing

## Authentication redirect URLs

In Supabase Dashboard → Authentication → URL Configuration, allow these URLs for local development and the current deployed frontend:

- `http://localhost:5500/**`
- `http://127.0.0.1:5500/**`
- `https://annadan-sepia.vercel.app/**`
- `https://annadan-sepia.vercel.app/auth-callback.html`

Set the Supabase **Site URL** to `https://annadan-sepia.vercel.app` and ensure the HTTPS callback URL above is in the Redirect URL allow list. Registration now requests this fixed HTTPS callback, so a confirmation email opened on a phone does not redirect to a laptop's `localhost` address. The callback page consumes the Supabase Auth session and returns the user to the dashboard.

The signup confirmation email template should use Supabase's `{{ .ConfirmationURL }}` variable so the redirect requested by `signUp()` is respected. If you changed the template to a hard-coded `{{ .SiteURL }}` link, change it back to the Confirmation URL version. If an older confirmation link was generated before deploying this fix, request a fresh confirmation email from the registration page.

For mobile troubleshooting: open the email link in the same phone browser used during registration; ensure the Vercel site loads over HTTPS; allow cookies/site data; and request a new link if the old one expired or was pre-opened by a mail security scanner. Supabase documents that a confirmation link can be consumed by email-link prefetching; a token-code email flow is an alternative if the mail provider keeps scanning links: https://supabase.com/docs/guides/auth/auth-email-templates.

## Role behavior

- **Donor:** can publish food listings; can see and manage incoming requests.
- **Receiver / NGO:** can browse food and request available quantities; can see and cancel their own requests.
- **Volunteer:** can browse food but does not see food-request actions or request navigation.
- **Admin:** governed by the existing admin profile and RLS functions.

These controls are enforced in the database as well as in the interface. Users cannot change their profile role through the normal profile-update policy. Only the receiver/NGO role can invoke the food-claim operation.

## Community partners

The three partner packages (₹499, ₹1,499 and ₹4,999 monthly) are proposed display prices. The Join Us form creates a partner application. It does **not** charge money or activate a paid subscription. A database trigger sets the package price and forces every new application to `pending` / `not_started`; a real payment gateway and approved commercial terms are still required before collecting money.

The hero sponsor ticker and sponsor directory display only active sponsor records. No sponsor identities have been fabricated; the ticker shows an invitation until approved sponsors are entered by an administrator.

## What is connected vs not yet live

Connected: Supabase Auth, role profiles, food listing create/read, receiver food claims, donor claim review, partner applications, sponsor directory, feedback persistence, account activity/profile metrics and Gemini Edge Function deployment.

Not yet implemented/configured: real partner payments (Razorpay or another gateway), food-image upload/storage, transactional email/SMS notifications, volunteer assignment and GPS delivery tracking, audited global impact reporting, and admin screens for approving partner/sponsor records. The More Tools map now shows the current phone/browser location on OpenStreetMap after permission is granted; it does not yet plot donation listings because the current listing schema stores pickup addresses as text rather than coordinates. The More Tools tracking view is explicitly a preview, not a live courier-tracking system.

## Safety

Food listing fields and workflow checks are not official food-safety certification. A human operator should inspect donations and apply applicable local food-safety rules. Do not publish private personal data or precise pickup details more widely than necessary.

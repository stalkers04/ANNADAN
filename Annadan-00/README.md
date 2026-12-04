# Annadan

Annadan is a role-based food-rescue application. This build uses Supabase Auth and Postgres for account access, food listings, food requests, feedback and community-partner applications.

## Start here

Read [`SUPABASE_SETUP.md`](SUPABASE_SETUP.md) for the local launch steps, Supabase configuration, Gemini secret setup, role permissions and current feature limitations.

## Main screens

- `login.html` / `register.html` — Supabase authentication
- `index.html` — role-aware dashboard, food search and active sponsor ticker
- `create-donation.html` — donor-only food publishing
- `donations.html` — food browsing; request action is receiver/NGO-only
- `requests.html` — donor incoming requests / receiver's own requests
- `community-partners.html` — proposed partner packages and Join Us application
- `gemini-assistant.html` — authenticated Gemini assistant search/chat
- `feedback.html` — feedback stored in Supabase
- `features.html` — More Tools, without Gemini or Rate Experience tiles

## Security notes

The browser includes only the Supabase publishable key. Keep all secret keys in Supabase Edge Function Secrets. Database Row Level Security and role checks are required; client-side visibility is only a user-interface convenience, not an authorization boundary.


## Latest fixes (30 Nov 2026)
- Mobile email confirmation returns to the HTTPS Vercel auth callback page.
- Registration includes a resend-confirmation action.
- Gemini Assistant uses Annadan workflow context, Google Search grounding, and clickable citations.
- More Tools shows an OpenStreetMap Leaflet map centered on the user's GPS location, including a lower-accuracy mobile fallback.

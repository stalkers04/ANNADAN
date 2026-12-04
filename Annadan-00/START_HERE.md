# Annadan — complete updated project

This ZIP contains the complete Supabase-based Annadan project, not only the two changed Gemini files.

## 1) Open the project

1. Extract the ZIP.
2. Open the extracted `Annadan` folder in VS Code.
3. Open VS Code Terminal (make sure the terminal's current directory is the `Annadan` folder).
4. Run:

   ```powershell
   py -m http.server 5500 --bind 127.0.0.1
   ```

5. Open `http://127.0.0.1:5500/login.html`.

If the server was started one folder above `Annadan`, use `http://127.0.0.1:5500/Annadan/login.html` instead.

Do not open HTML files using `file://`; this project uses JavaScript modules.

## 2) Gemini API key

The `GEMINI_API_KEY` must stay in the existing Supabase project's Edge Function Secrets. It is intentionally **not** included in this ZIP and must not be pasted into frontend JavaScript or committed to GitHub.

Supabase project: `AnnaDan` (`dimzrlhahnjvryklrauv`)

Secrets page: https://supabase.com/dashboard/project/dimzrlhahnjvryklrauv/functions/secrets

Secret name: `GEMINI_API_KEY`

The Gemini Edge Function is deployed to this project (version 6). It attempts Google Search grounding first and retries without Search if the Search-grounded request is rate-limited. If the basic model request also receives HTTP 429, Google has exhausted the current project's model quota/rate limit. That cannot be fixed by changing folders, re-uploading the key, or pushing to GitHub. Check:

- https://ai.dev/rate-limit
- https://aistudio.google.com/billing

Google Search grounding may require an eligible paid tier. Do not enable billing unless you understand and accept potential charges.

## 3) Email confirmation

The registration flow uses the HTTPS callback page `auth-callback.html`. In Supabase → Authentication → URL Configuration, allow:

- `http://localhost:5500/**`
- `http://127.0.0.1:5500/**`
- `https://annadan-sepia.vercel.app/**`
- `https://annadan-sepia.vercel.app/auth-callback.html`

The deployed HTTPS site is needed for phone email-link confirmation to work independently of the user's laptop/local server.

## 4) Current project scope

The project includes Supabase Auth, profile roles, food listings, receiver claims, donor request management, Community Partner applications, sponsor directory, feedback, Gemini Assistant, and the location map. See `SUPABASE_SETUP.md` for details and limitations.

No private Gemini key, Supabase secret key, or service-role key is stored in this archive.


## Auth email delivery

Read `AUTH_EMAIL_RATE_LIMIT_FIX.md` if sign-up or confirmation shows `email rate limit exceeded`. Configure custom SMTP; repeated retries will not bypass Supabase built-in email limits.

# Annadan Auth Email Rate-Limit Fix

## What the error means

The AnnaDan Supabase Auth logs show `429: email rate limit exceeded` (`over_email_send_rate_limit`) on the sign-up confirmation endpoint. This is not a CSS or frontend connection error. Supabase's built-in email sender currently allows only **2 Auth emails per hour across the whole project**. Repeated sign-ups and Resend clicks consume that shared quota.

The logs also show `400: Invalid login credentials` on a password sign-in attempt. That is a separate issue: the email/password pair did not match, or the user is attempting to sign in before email confirmation. Do not create duplicate accounts.

## Permanent solution: configure custom SMTP

1. Create or use an email delivery provider account such as Resend.
2. Add a sender domain that you own to the provider and complete the provider's DNS verification (SPF/DKIM). A Vercel subdomain is not a domain you control for DNS verification.
3. In Supabase Dashboard, open **Authentication → Emails → SMTP Settings** (or **Authentication → SMTP Settings**). Enable custom SMTP.
4. For Resend, enter:
   - Host: `smtp.resend.com`
   - Port: `465` (SSL)
   - Username: `resend`
   - Password: your Resend API key
   - Sender email: a verified address on your verified domain, e.g. `no-reply@your-domain`
   - Sender name: `Annadan`
5. Save the SMTP settings.
6. Open **Authentication → Rate Limits** and set the Auth email rate limit to a value appropriate for your Resend plan and sending reputation. Supabase applies a conservative initial rate limit after custom SMTP is enabled.
7. Test with one account. Click the newest confirmation link only once.

Never put the Resend API key in frontend JavaScript, HTML, GitHub, or this ZIP. Keep it only in the Supabase SMTP password field.

## Immediate testing guidance

- Stop clicking Create account or Resend while the built-in quota is exhausted. Wait for the hourly quota to refill or finish custom SMTP setup.
- If a user already exists, use **Sign in**; do not sign up again.
- If the account is unconfirmed, resend one confirmation only after email delivery works.
- If login reports `Invalid login credentials`, verify the exact email/password. If the password is forgotten, use password recovery after SMTP has been configured.
- Do not disable email confirmation for a public/production app. Turning it off means people can register with email addresses they do not own.

## Frontend handling added in this ZIP

`js/auth.js` now prevents an accidental repeated sign-up/resend in the same browser for 60 seconds and displays a specific explanation for `over_email_send_rate_limit` and `invalid login credentials`. This helps avoid accidental repeated requests; it does not increase Supabase's provider quota.

import { supabase } from './supabase-client.js';

// A fixed HTTPS callback means a confirmation link opened from a phone's mail app
// returns to the deployed site, not to a laptop-only localhost address.
const AUTH_CONFIRM_REDIRECT = 'https://annadan-sepia.vercel.app/auth-callback.html';
let pendingConfirmationEmail = '';

// The Supabase built-in email sender has a project-wide limit. Prevent accidental
// repeat clicks in this browser and show the actual provider error to the user.
const AUTH_EMAIL_COOLDOWN_MS = 60_000;
function cooldownKey(action, email) {
  return `annadan-auth-${action}-${String(email || '').trim().toLowerCase()}`;
}
function cooldownRemaining(key) {
  try {
    const last = Number(localStorage.getItem(key) || 0);
    return Math.max(0, AUTH_EMAIL_COOLDOWN_MS - (Date.now() - last));
  } catch { return 0; }
}
function markCooldown(key) {
  try { localStorage.setItem(key, String(Date.now())); } catch { /* storage may be unavailable */ }
}
function friendlyAuthError(error, context = 'signup') {
  const code = error?.code || error?.name || '';
  const message = String(error?.message || '');
  if (code === 'over_email_send_rate_limit' || /email rate limit exceeded/i.test(message)) {
    return 'Supabase has reached its built-in email limit: 2 Auth emails per hour for the entire project. Stop retrying Sign up/Resend. Configure custom SMTP (for example Resend) in Supabase Auth → SMTP Settings, or wait for the hourly limit to refill.';
  }
  if (/user already registered|already been registered|already exists/i.test(message)) {
    return 'An account may already exist for this email. Do not create another account. Use Sign in with the original password; if you cannot remember it, set up Auth email delivery first, then use password recovery.';
  }
  if (context === 'login' && /invalid login credentials/i.test(message)) {
    return 'Email/password did not match. Check the exact email and password. If this account was created but its email was never confirmed, it must be confirmed before sign-in.';
  }
  if (/not confirmed|email_not_confirmed/i.test(message)) {
    return 'This email is not confirmed yet. Use the latest confirmation email only. If no email arrived, do not keep resending; configure custom SMTP first.';
  }
  return message || 'The request failed. Please try again later.';
}

const registerForm = document.querySelector('#register-form');
if (registerForm) {
  const message = document.querySelector('#register-message');
  const password = document.querySelector('#password');
  const confirmPassword = document.querySelector('#confirm-password');
  const resendButton = document.querySelector('#resend-confirmation');

  const checkPasswords = () => confirmPassword.setCustomValidity(
    confirmPassword.value && confirmPassword.value !== password.value ? 'The passwords do not match.' : ''
  );
  password.addEventListener('input', checkPasswords);
  confirmPassword.addEventListener('input', checkPasswords);

  resendButton?.addEventListener('click', async () => {
    if (!pendingConfirmationEmail) return;
    const key = cooldownKey('resend', pendingConfirmationEmail);
    const remaining = cooldownRemaining(key);
    if (remaining > 0) {
      message.textContent = 'Please wait a minute before trying another confirmation email. Repeated requests can trigger the project-wide email limit.';
      return;
    }
    resendButton.disabled = true;
    resendButton.textContent = 'Sending…';
    markCooldown(key);
    try {
      const { error } = await supabase.auth.resend({
        type: 'signup',
        email: pendingConfirmationEmail,
        options: { emailRedirectTo: AUTH_CONFIRM_REDIRECT }
      });
      if (error) throw error;
      message.textContent = `A confirmation email request was accepted for ${pendingConfirmationEmail}. Open only the newest email and click its link once.`;
    } catch (error) {
      message.textContent = friendlyAuthError(error, 'resend');
    } finally {
      resendButton.textContent = 'Wait 60 seconds before resending';
      window.setTimeout(() => {
        resendButton.disabled = false;
        resendButton.textContent = 'Resend confirmation email';
      }, AUTH_EMAIL_COOLDOWN_MS);
    }
  });

  registerForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    checkPasswords();
    if (!registerForm.reportValidity()) return;
    const form = new FormData(registerForm);
    const email = String(form.get('email')).trim().toLowerCase();
    const signUpKey = cooldownKey('signup', email);
    if (cooldownRemaining(signUpKey) > 0) {
      message.textContent = 'A sign-up/confirmation request was just made for this email. Wait before trying again; do not repeatedly press Create account.';
      return;
    }
    const submit = registerForm.querySelector('button[type="submit"]');
    submit.disabled = true;
    submit.textContent = 'Creating account…';
    message.textContent = '';
    if (resendButton) resendButton.hidden = true;
    try {
      pendingConfirmationEmail = email;
      markCooldown(signUpKey);
      const { data, error } = await supabase.auth.signUp({
        email: pendingConfirmationEmail,
        password: String(form.get('password')),
        options: {
          emailRedirectTo: AUTH_CONFIRM_REDIRECT,
          data: {
            full_name: String(form.get('fullName')).trim(),
            phone: String(form.get('phone')).trim(),
            role: String(form.get('role'))
          }
        }
      });
      if (error) throw error;
      if (data.session) {
        location.replace('index.html');
      } else {
        message.textContent = `Account created. A confirmation email was sent to ${pendingConfirmationEmail}. On your phone, open that email and tap Confirm email. The link will open Annadan securely.`;
        if (resendButton) resendButton.hidden = false;
      }
    } catch (error) {
      message.textContent = friendlyAuthError(error, 'signup');
    } finally {
      submit.disabled = false;
      submit.textContent = 'Create account';
    }
  });
}

const loginForm = document.querySelector('#login-form');
if (loginForm) {
  const message = document.querySelector('#login-message');
  loginForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!loginForm.reportValidity()) return;
    const form = new FormData(loginForm);
    const submit = loginForm.querySelector('button[type="submit"]');
    submit.disabled = true;
    submit.textContent = 'Signing in…';
    message.textContent = '';
    try {
      const { error } = await supabase.auth.signInWithPassword({
        email: String(form.get('email')).trim().toLowerCase(),
        password: String(form.get('password'))
      });
      if (error) throw error;
      const params = new URLSearchParams(location.search);
      const target = params.get('returnTo');
      location.replace(target && /^[a-z0-9-]+\.html$/i.test(target) ? target : 'index.html');
    } catch (error) {
      message.textContent = friendlyAuthError(error, 'login');
    } finally {
      submit.disabled = false;
      submit.textContent = 'Sign in';
    }
  });
}

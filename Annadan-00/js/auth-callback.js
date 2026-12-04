import { supabase } from './supabase-client.js';

const status = document.querySelector('#confirmation-status');
const actions = document.querySelector('#confirmation-actions');
const resendForm = document.querySelector('#resend-confirmation-form');
const resendStatus = document.querySelector('#resend-confirmation-status');

function showFailure(message) {
  status.textContent = message;
  actions.hidden = false;
  resendForm.hidden = false;
}

resendForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (!resendForm.reportValidity()) return;
  const email = new FormData(resendForm).get('email').toString().trim().toLowerCase();
  const button = resendForm.querySelector('button');
  button.disabled = true;
  button.textContent = 'Sending…';
  resendStatus.textContent = '';
  try {
    const { error } = await supabase.auth.resend({
      type: 'signup',
      email,
      options: { emailRedirectTo: 'https://annadan-sepia.vercel.app/auth-callback.html' }
    });
    if (error) throw error;
    resendStatus.textContent = `A fresh confirmation email was requested for ${email}. Open the newest email on this phone and tap its confirmation link.`;
  } catch (error) {
    resendStatus.textContent = error.message || 'Could not resend the confirmation email. Wait briefly and try again.';
  } finally {
    button.disabled = false;
    button.textContent = 'Send a new confirmation email';
  }
});

async function finishConfirmation() {
  try {
    const query = new URLSearchParams(location.search);
    const hash = new URLSearchParams(location.hash.replace(/^#/, ''));

    const errorDescription = hash.get('error_description') || query.get('error_description');
    const errorCode = hash.get('error_code') || query.get('error_code');
    if (errorDescription || errorCode) {
      showFailure(`${(errorDescription || errorCode).replace(/\+/g, ' ')} You can request a fresh confirmation email below.`);
      return;
    }

    const code = query.get('code');
    if (code) {
      const { error } = await supabase.auth.exchangeCodeForSession(code);
      if (error) throw error;
    } else if (query.get('token_hash')) {
      const type = query.get('type') || 'signup';
      const { error } = await supabase.auth.verifyOtp({ token_hash: query.get('token_hash'), type });
      if (error) throw error;
    }

    const { data, error } = await supabase.auth.getSession();
    if (error) throw error;
    if (!data.session) {
      showFailure('This confirmation link did not complete in this browser. Request a fresh email below, then open its newest link in the same phone browser used during registration.');
      return;
    }

    status.textContent = 'Your email is confirmed. Opening your Annadan dashboard…';
    location.replace('index.html?confirmed=1');
  } catch (error) {
    console.error('Email confirmation failed:', error);
    showFailure(error.message || 'This confirmation link is invalid or expired. Request a new confirmation email below.');
  }
}

finishConfirmation();

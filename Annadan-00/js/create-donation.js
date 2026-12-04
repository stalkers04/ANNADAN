import { supabase, escapeHtml } from './supabase-client.js';
const app = await window.AnnadanReady;
if (app?.profile?.role === 'donor') {
  const form = document.querySelector('#donation-form');
  const status = document.querySelector('#donation-status');
  const deadline = form.elements.pickup_deadline;
  const localNow = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0,16);
  deadline.min = localNow;
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const submit = form.querySelector('button[type="submit"]');
    submit.disabled = true; submit.textContent = 'Publishing…'; status.textContent = '';
    const data = new FormData(form);
    try {
      const payload = Object.fromEntries(data.entries());
      payload.quantity = Number(payload.quantity);
      payload.pickup_deadline = new Date(payload.pickup_deadline).toISOString();
      const { error } = await supabase.from('food_listings').insert(payload);
      if (error) throw error;
      form.reset(); status.textContent = 'Donation published successfully. Receivers can now view it.';
    } catch (error) { status.textContent = error.message || 'Could not publish this donation.'; }
    finally { submit.disabled = false; submit.textContent = 'Publish donation'; }
  });
}

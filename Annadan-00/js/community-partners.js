import { supabase, escapeHtml } from './supabase-client.js';
const app = await window.AnnadanReady;
if (app) {
  const plansRoot = document.querySelector('#partner-plans');
  const formWrap = document.querySelector('#partner-application');
  const form = document.querySelector('#partner-form');
  const status = document.querySelector('#partner-status');
  let selectedPlan = null;
  const { data: plans, error } = await supabase.from('partner_packages')
    .select('code,name,price_inr,billing_period,summary,benefits').eq('is_active', true).order('display_order');
  if (error) plansRoot.innerHTML = `<p class="empty-message">Unable to load packages: ${escapeHtml(error.message)}</p>`;
  else plansRoot.innerHTML = (plans || []).map((plan) => `<article class="partner-plan ${plan.code === 'impact' ? 'featured-plan' : ''}">
    <p class="plan-eyebrow">ANNADAN PARTNER</p><h2>${escapeHtml(plan.name)}</h2><p class="plan-price">₹${Number(plan.price_inr).toLocaleString('en-IN')}<small> / ${escapeHtml(plan.billing_period.replace('_',' '))}</small></p>
    <p class="plan-summary">${escapeHtml(plan.summary)}</p><ul>${(plan.benefits || []).map((item) => `<li><i class="fa-solid fa-check"></i>${escapeHtml(item)}</li>`).join('')}</ul>
    <button type="button" class="feature-action" data-plan="${escapeHtml(plan.code)}">Join Us</button></article>`).join('');

  plansRoot.addEventListener('click', (event) => {
    const button = event.target.closest('[data-plan]');
    if (!button) return;
    selectedPlan = plans.find((plan) => plan.code === button.dataset.plan);
    if (!selectedPlan) return;
    document.querySelector('#selected-package-label').textContent = `${selectedPlan.name} — ₹${Number(selectedPlan.price_inr).toLocaleString('en-IN')} / ${selectedPlan.billing_period}`;
    formWrap.hidden = false;
    formWrap.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!selectedPlan || !form.reportValidity()) return;
    const submit = form.querySelector('button[type="submit"]');
    submit.disabled = true; submit.textContent = 'Submitting…'; status.textContent = '';
    const values = Object.fromEntries(new FormData(form).entries());
    try {
      const { error: insertError } = await supabase.from('partner_applications').insert({
        user_id: app.profile.id, package_code: selectedPlan.code,
        organization_name: values.organization_name.trim(), contact_name: values.contact_name.trim(),
        contact_email: values.contact_email.trim(), contact_phone: values.contact_phone.trim(),
        website: values.website.trim(), message: values.message.trim(), agreed_price_inr: selectedPlan.price_inr
      });
      if (insertError) throw insertError;
      status.textContent = 'Your partner interest has been recorded as pending. The Annadan team will contact you after review.';
      form.reset();
    } catch (error) { status.textContent = error.message || 'Application could not be submitted.'; }
    finally { submit.disabled = false; submit.textContent = 'Submit partner interest'; }
  });

  const sponsorRoot = document.querySelector('#sponsor-directory-list');
  const { data: sponsors, error: sponsorError } = await supabase.from('community_sponsors')
    .select('name,tagline,logo_url,website_url').eq('is_active', true).order('display_order');
  if (sponsorError) sponsorRoot.innerHTML = `<p class="empty-message">Sponsor directory is not available right now.</p>`;
  else if (!sponsors?.length) sponsorRoot.innerHTML = '<p class="empty-message">No approved sponsor profiles have been published yet. Your organisation can apply to become an early community partner.</p>';
  else sponsorRoot.innerHTML = sponsors.map((sponsor) => `<article class="sponsor-card">${sponsor.logo_url ? `<img src="${escapeHtml(sponsor.logo_url)}" alt="${escapeHtml(sponsor.name)} logo">` : '<span class="sponsor-mark"><i class="fa-solid fa-handshake"></i></span>'}<div><h3>${escapeHtml(sponsor.name)}</h3><p>${escapeHtml(sponsor.tagline)}</p>${sponsor.website_url ? `<a href="${escapeHtml(sponsor.website_url)}" target="_blank" rel="noopener noreferrer">Visit website</a>` : ''}</div></article>`).join('');
}

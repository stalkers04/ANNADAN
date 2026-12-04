import { supabase, escapeHtml, formatDate } from './supabase-client.js';
const app = await window.AnnadanReady;
if (app && app.profile.role !== 'volunteer') {
  const root = document.querySelector('#request-list');
  const isDonor = app.profile.role === 'donor';
  document.querySelector('#request-page-title').textContent = isDonor ? 'Incoming food claims' : 'My food requests';
  document.querySelector('#request-page-subtitle').textContent = isDonor ? 'Approve or reject receiver requests for your food listings.' : 'Track requests you have sent to food donors.';
  let query = supabase.from('food_claims').select('id,listing_id,requester_id,quantity_requested,message,status,created_at,food_listings(title,pickup_address,donor_id)').order('created_at', { ascending: false });
  if (!isDonor) query = query.eq('requester_id', app.profile.id);
  const { data, error } = await query;
  if (error) root.innerHTML = `<p class="empty-message">Could not load requests: ${escapeHtml(error.message)}</p>`;
  else if (!data?.length) root.innerHTML = '<div class="activity-panel"><h2>No food requests yet</h2><p>When a receiver requests a donation, the record will appear here.</p><a href="donations.html">Browse food listings →</a></div>';
  else root.innerHTML = data.map((claim) => {
    const listing = claim.food_listings || {};
    let actions = '';
    if (isDonor && claim.status === 'pending') actions = `<button class="small-action" data-action="approve" data-id="${claim.id}">Approve</button><button class="small-action danger" data-action="reject" data-id="${claim.id}">Reject</button>`;
    if (!isDonor && ['pending','approved'].includes(claim.status)) actions = `<button class="small-action danger" data-action="cancel" data-id="${claim.id}">Cancel request</button>`;
    if (isDonor && claim.status === 'approved') actions = `<button class="small-action" data-action="complete" data-id="${claim.id}">Mark completed</button>`;
    return `<article class="request-card"><div class="request-card-top"><div><h2>${escapeHtml(listing.title || 'Food listing')}</h2><p>${escapeHtml(listing.pickup_address || '')}</p></div><span class="status-pill status-${escapeHtml(claim.status)}">${escapeHtml(claim.status)}</span></div><div class="request-meta"><span>Quantity: ${Number(claim.quantity_requested)}</span><span>${escapeHtml(formatDate(claim.created_at))}</span></div><p class="request-message">${escapeHtml(claim.message || 'No additional message.')}</p><div class="request-actions">${actions}</div></article>`;
  }).join('');

  root.addEventListener('click', async (event) => {
    const button = event.target.closest('[data-action]');
    if (!button) return;
    button.disabled = true;
    const original = button.textContent;
    button.textContent = 'Updating…';
    try {
      const { error: actionError } = await supabase.rpc('manage_food_claim', { p_claim_id: button.dataset.id, p_action: button.dataset.action });
      if (actionError) throw actionError;
      location.reload();
    } catch (error) { button.textContent = original; button.disabled = false; alert(error.message || 'Could not update request.'); }
  });
}

import { supabase, escapeHtml, formatDate } from './supabase-client.js';
const app = await window.AnnadanReady;
if (app) {
  const root = document.querySelector('#live-listings');
  const dialog = document.querySelector('#claim-dialog');
  const form = document.querySelector('#claim-form');
  const isReceiver = ['ngo', 'requester'].includes(app.profile.role);
  let selectedListing = null;
  document.querySelector('#role-note').textContent = isReceiver
    ? 'You are signed in as a receiver. You can request an available quantity; your request will be sent to the donor.'
    : app.profile.role === 'volunteer'
      ? 'Volunteer accounts can browse food listings, but the request action is intentionally unavailable.'
      : 'Donor accounts publish food and review incoming requests. Use “Publish Donation” to share food.';

  const { data, error } = await supabase.from('food_listings')
    .select('id,donor_id,title,description,food_category,quantity,quantity_unit,source_name,pickup_address,pickup_instructions,pickup_deadline,reserved_quantity,status,created_at')
    .eq('status', 'available').gt('pickup_deadline', new Date().toISOString())
    .order('created_at', { ascending: false });
  if (error) root.innerHTML = `<p class="empty-message">Unable to load listings: ${escapeHtml(error.message)}</p>`;
  else if (!data?.length) root.innerHTML = '<div class="activity-panel"><h2>No active donations</h2><p>New donations will appear here when a donor publishes them.</p></div>';
  else root.innerHTML = data.map((item) => {
    const remaining = Number(item.quantity) - Number(item.reserved_quantity);
    const button = isReceiver && item.donor_id !== app.profile.id && remaining > 0
      ? `<button class="offer-request" type="button" data-listing-id="${item.id}" data-title="${escapeHtml(item.title)}" data-remaining="${remaining}">Request food</button>`
      : `<span class="role-hint">${app.profile.role === 'volunteer' ? 'Volunteer view' : 'Listing information'}</span>`;
    return `<article class="offer-card"><div class="offer-icon">${item.food_category === 'bakery' ? '🥖' : item.food_category === 'groceries' ? '🥬' : '🍱'}</div><div class="offer-main">
      <div class="offer-heading"><h2>${escapeHtml(item.title)}</h2><span>${remaining} ${escapeHtml(item.quantity_unit)} left</span></div>
      <p class="offer-place"><i class="fa-solid fa-location-dot"></i> ${escapeHtml(item.pickup_address)}</p>
      <p>${escapeHtml(item.description || 'Food shared by an Annadan donor.')}</p>
      ${item.pickup_instructions ? `<p><strong>Pickup details:</strong> ${escapeHtml(item.pickup_instructions)}</p>` : ''}
      <div class="offer-meta"><span>Pickup by ${escapeHtml(formatDate(item.pickup_deadline))}</span><span>${escapeHtml(item.source_name || 'Community donor')}</span></div>${button}
    </div></article>`;
  }).join('');

  root.addEventListener('click', (event) => {
    const button = event.target.closest('[data-listing-id]');
    if (!button || !isReceiver) return;
    selectedListing = { id: button.dataset.listingId, title: button.dataset.title, remaining: Number(button.dataset.remaining) };
    document.querySelector('#claim-listing-title').textContent = selectedListing.title;
    form.elements.quantity.max = String(selectedListing.remaining);
    form.elements.quantity.value = '1';
    document.querySelector('#claim-status').textContent = '';
    dialog.showModal();
  });
  document.querySelector('#close-claim').addEventListener('click', () => dialog.close());
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!selectedListing || !form.reportValidity()) return;
    const button = form.querySelector('button[type="submit"]');
    button.disabled = true; button.textContent = 'Sending…';
    const quantity = Number(form.elements.quantity.value);
    try {
      const { error: claimError } = await supabase.rpc('claim_food_listing', {
        p_listing_id: selectedListing.id,
        p_quantity_requested: quantity,
        p_message: form.elements.message.value.trim()
      });
      if (claimError) throw claimError;
      document.querySelector('#claim-status').textContent = 'Request submitted. The donor can now review it.';
      setTimeout(() => location.reload(), 900);
    } catch (error) { document.querySelector('#claim-status').textContent = error.message || 'Request could not be sent.'; }
    finally { button.disabled = false; button.textContent = 'Send food request'; }
  });
}

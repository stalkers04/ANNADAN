import { supabase, escapeHtml, formatDate } from './supabase-client.js';
const app = await window.AnnadanReady;
if (app) {
  const { profile } = app;
  const [donations, claims] = await Promise.all([
    supabase.from('food_listings').select('id,title,quantity,quantity_unit,status,created_at,pickup_deadline').eq('donor_id', profile.id).order('created_at', { ascending: false }).limit(40),
    supabase.from('food_claims').select('id,quantity_requested,status,created_at,food_listings(title)').eq('requester_id', profile.id).order('created_at', { ascending: false }).limit(40)
  ]);
  const donationRows = donations.data || [];
  const claimRows = claims.data || [];
  document.querySelector('#activity-donations').textContent = donations.error ? '—' : String(donationRows.length);
  document.querySelector('#activity-requests').textContent = claims.error ? '—' : String(claimRows.length);
  document.querySelector('#activity-meals').textContent = donations.error ? '—' : String(donationRows.reduce((sum, row) => sum + Number(row.quantity || 0), 0));
  const feed = document.querySelector('#activity-feed');
  const items = [
    ...donationRows.map((row) => ({ title: row.title, type: 'Donation published', status: row.status, quantity: `${row.quantity} ${row.quantity_unit}`, date: row.created_at })),
    ...claimRows.map((row) => ({ title: row.food_listings?.title || 'Food listing', type: 'Food request', status: row.status, quantity: `${row.quantity_requested} requested`, date: row.created_at }))
  ].sort((a,b) => new Date(b.date) - new Date(a.date));
  document.querySelector('#activity-empty-title').textContent = items.length ? 'Your recent activity' : 'No activity yet';
  document.querySelector('#activity-empty-text').textContent = items.length ? 'These records are loaded from your Annadan account.' : claims.error || donations.error ? 'Some activity could not be loaded. Check your account permissions and try again.' : 'Your published donations and food requests will appear here.';
  feed.innerHTML = items.map((item) => `<article class="request-card activity-feed-card"><div class="request-card-top"><div><span class="plan-eyebrow">${escapeHtml(item.type)}</span><h2>${escapeHtml(item.title)}</h2></div><span class="status-pill status-${escapeHtml(item.status)}">${escapeHtml(item.status)}</span></div><div class="request-meta"><span>${escapeHtml(item.quantity)}</span><span>${escapeHtml(formatDate(item.date))}</span></div></article>`).join('');
}

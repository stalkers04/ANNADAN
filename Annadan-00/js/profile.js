import { supabase, escapeHtml, roleLabel } from './supabase-client.js';
const app = await window.AnnadanReady;
if (app) {
  const { profile, user } = app;
  const name = profile.full_name || user.email || 'Annadan member';
  document.querySelector('#profile-name').textContent = name;
  document.querySelector('#profile-avatar').textContent = name.trim().charAt(0).toUpperCase();
  document.querySelector('#profile-role').textContent = roleLabel(profile.role);
  document.querySelector('#profile-full-name').textContent = profile.full_name || 'Not provided';
  document.querySelector('#profile-email').textContent = user.email || 'Not available';
  document.querySelector('#profile-phone').textContent = profile.phone || 'Not provided';
  document.querySelector('#profile-account-type').textContent = roleLabel(profile.role);

  const [donations, requests] = await Promise.all([
    supabase.from('food_listings').select('id,quantity').eq('donor_id', profile.id),
    supabase.from('food_claims').select('id,status,quantity_requested').eq('requester_id', profile.id)
  ]);
  const donationRows = donations.data || [];
  const requestRows = requests.data || [];
  const units = donationRows.reduce((sum, item) => sum + Number(item.quantity || 0), 0);
  document.querySelector('#profile-donations').textContent = donations.error ? '—' : String(donationRows.length);
  document.querySelector('#profile-requests').textContent = requests.error ? '—' : String(requestRows.length);
  document.querySelector('#profile-meals').textContent = donations.error ? '—' : String(units);
  const recentCount = donationRows.length + requestRows.length;
  document.querySelector('#profile-activity-summary').textContent = recentCount
    ? `${donationRows.length} donations and ${requestRows.length} food requests are linked to this account.`
    : 'No donations or food requests are linked to this account yet.';
}

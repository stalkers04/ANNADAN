import { supabase, escapeHtml, formatDate } from './supabase-client.js';

const app = await window.AnnadanReady;
if (!app) { /* session guard is handling navigation */ }
else {
  const profile = app.profile;
  const list = document.querySelector('#dashboard-listings');
  let listings = [];
  const search = document.querySelector('#dashboard-search');

  function render() {
    const query = search.value.trim().toLowerCase();
    const filtered = listings.filter((item) => `${item.title} ${item.description} ${item.pickup_address} ${item.source_name}`.toLowerCase().includes(query));
    if (!filtered.length) {
      list.innerHTML = `<p class="empty-message">${listings.length ? 'No donations match your search.' : 'No active food donations yet.'}</p>`;
      return;
    }
    list.innerHTML = filtered.slice(0, 5).map((item) => `
      <article class="food-item live-food-item">
        <div class="food-item-icon">${item.food_category === 'bakery' ? '🥖' : item.food_category === 'groceries' ? '🥬' : '🍱'}</div>
        <div class="food-details"><h3>${escapeHtml(item.title)}</h3>
          <p><i class="fa-solid fa-location-dot"></i> ${escapeHtml(item.pickup_address)}</p>
          <p><i class="fa-regular fa-clock"></i> Pickup by ${escapeHtml(formatDate(item.pickup_deadline))}</p>
          <p class="food-quantity">${Number(item.quantity - item.reserved_quantity)} ${escapeHtml(item.quantity_unit)} remaining</p>
        </div>
        <span class="food-source">${escapeHtml(item.source_name || 'Community donor')}</span>
      </article>`).join('');
  }

  const { data, error } = await supabase.from('food_listings')
    .select('id,title,description,food_category,quantity,quantity_unit,source_name,pickup_address,pickup_deadline,reserved_quantity,status')
    .eq('status', 'available').gt('pickup_deadline', new Date().toISOString())
    .order('created_at', { ascending: false }).limit(30);
  if (error) list.innerHTML = `<p class="empty-message">Could not load donations: ${escapeHtml(error.message)}</p>`;
  else { listings = data || []; render(); }
  search.addEventListener('input', render);

  const ticker = document.querySelector('#sponsor-track');
  const { data: sponsorRows } = await supabase.from('community_sponsors')
    .select('name,tagline').eq('is_active', true).order('display_order').limit(12);
  if (ticker && sponsorRows?.length) {
    const visible = sponsorRows.map((sponsor) => `<b>${escapeHtml(sponsor.name)}</b>`).join('');
    ticker.innerHTML = `<span>COMMUNITY SPONSORS</span>${visible}${visible}`;
  }

  const [donations, claims, partnerships] = await Promise.all([
    supabase.from('food_listings').select('id', { count: 'exact', head: true }).eq('donor_id', profile.id),
    supabase.from('food_claims').select('id', { count: 'exact', head: true }).eq('requester_id', profile.id),
    supabase.from('partner_applications').select('id', { count: 'exact', head: true }).eq('user_id', profile.id)
  ]);
  document.querySelector('#my-donations-count').textContent = String(donations.count ?? 0);
  document.querySelector('#my-claims-count').textContent = String(claims.count ?? 0);
  document.querySelector('#community-count').textContent = String(partnerships.count ?? 0);

  const params = new URLSearchParams(location.search);
  if (params.get('notice') === 'volunteer-no-requests') {
    const notice = document.createElement('p');
    notice.className = 'page-note';
    notice.textContent = 'Volunteer accounts do not have food-request actions. You can browse listings and support pickup coordination.';
    document.querySelector('.main-content').prepend(notice);
  }
}

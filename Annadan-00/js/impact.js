import { supabase } from './supabase-client.js';
const app = await window.AnnadanReady;
if (app) {
  const [available, mine, completed] = await Promise.all([
    supabase.from('food_listings').select('id', { count: 'exact', head: true }).eq('status', 'available').gt('pickup_deadline', new Date().toISOString()),
    supabase.from('food_listings').select('id', { count: 'exact', head: true }).eq('donor_id', app.profile.id),
    supabase.from('food_claims').select('id', { count: 'exact', head: true }).eq('requester_id', app.profile.id).eq('status', 'completed')
  ]);
  document.querySelector('#impact-available').textContent = available.error ? '—' : String(available.count ?? 0);
  document.querySelector('#impact-donated').textContent = mine.error ? '—' : String(mine.count ?? 0);
  document.querySelector('#impact-completed').textContent = completed.error ? '—' : String(completed.count ?? 0);
}

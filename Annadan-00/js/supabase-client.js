import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.95.0';

// Publishable key: safe for browser use. Never place a Supabase secret/service-role key here.
export const SUPABASE_URL = 'https://dimzrlhahnjvryklrauv.supabase.co';
export const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_odiKGrFzrh6iZntpeoIp5w_L-a8TEiq';

export const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
  auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, flowType: 'implicit' }
});

export function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[character]);
}

export function roleLabel(role) {
  return ({ donor: 'Food Donor', volunteer: 'Volunteer', ngo: 'Receiver / NGO', requester: 'Receiver', admin: 'Administrator' })[role] || 'Member';
}

export function formatDate(value) {
  if (!value) return 'No pickup deadline';
  return new Intl.DateTimeFormat('en-IN', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(value));
}

export async function loadCurrentProfile() {
  const { data: { session }, error: sessionError } = await supabase.auth.getSession();
  if (sessionError) throw sessionError;
  if (!session) return null;
  const { data: profile, error } = await supabase
    .from('profiles')
    .select('id, full_name, phone, role, avatar_url')
    .eq('id', session.user.id)
    .single();
  if (error) throw error;
  return { session, user: session.user, profile };
}

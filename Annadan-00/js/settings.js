import { roleLabel } from './supabase-client.js';

const settingsForm = document.querySelector('#settings-form');
const settingsMessage = document.querySelector('#settings-message');
let savedSettings = {};
try {
  const stored = JSON.parse(localStorage.getItem('annadanSettings') || '{}');
  if (stored && typeof stored === 'object' && !Array.isArray(stored)) savedSettings = stored;
} catch { /* damaged browser preferences are ignored */ }

settingsForm.elements.donationUpdates.checked = savedSettings.donationUpdates !== false;
settingsForm.elements.requestUpdates.checked = savedSettings.requestUpdates !== false;

settingsForm.addEventListener('submit', (event) => {
  event.preventDefault();
  try {
    localStorage.setItem('annadanSettings', JSON.stringify({
      donationUpdates: settingsForm.elements.donationUpdates.checked,
      requestUpdates: settingsForm.elements.requestUpdates.checked
    }));
    settingsMessage.textContent = 'Notification preferences saved in this browser.';
  } catch { settingsMessage.textContent = 'Browser storage is unavailable. Preferences were not saved.'; }
});

window.addEventListener('annadan:profile-ready', (event) => {
  const role = document.querySelector('#settings-role-label');
  if (role) role.textContent = roleLabel(event.detail.profile.role);
});

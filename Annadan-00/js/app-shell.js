import { supabase, loadCurrentProfile, roleLabel, escapeHtml } from './supabase-client.js';

async function initializeApp() {
  try {
    const context = await loadCurrentProfile();
    if (!context) {
      const returnTo = encodeURIComponent(location.pathname.split('/').pop() || 'index.html');
      location.replace(`login.html?returnTo=${returnTo}`);
      return null;
    }

    const { profile, user } = context;
    window.ANNADAN_PROFILE = profile;
    window.ANNADAN_USER = user;
    window.dispatchEvent(new CustomEvent('annadan:profile-ready', { detail: { profile, user } }));
    const label = roleLabel(profile.role);

    const roleHeading = document.querySelector('.account h4');
    if (roleHeading) roleHeading.textContent = label;
    const profileLabel = document.querySelector('.profile-info span');
    if (profileLabel) profileLabel.textContent = label;
    const avatar = document.querySelector('.avatar');
    if (avatar) avatar.textContent = (profile.full_name || user.email || 'A').trim().charAt(0).toUpperCase();

    const nav = document.querySelector('.sidebar nav');
    if (nav) {
      const links = [
        ['index.html', 'fa-house', 'Home'],
        ['donations.html', 'fa-bowl-food', 'Browse Food'],
        ...(profile.role === 'donor' ? [['create-donation.html', 'fa-circle-plus', 'Publish Donation'], ['requests.html', 'fa-inbox', 'Incoming Requests']] : []),
        ...(['ngo', 'requester'].includes(profile.role) ? [['requests.html', 'fa-heart', 'My Requests']] : []),
        ['community-partners.html', 'fa-handshake', 'Community Partner'],
        ['gemini-assistant.html', 'fa-wand-magic-sparkles', 'Gemini Assistant'],
        ['activity.html', 'fa-clock-rotate-left', 'My Activity'],
        ['impact.html', 'fa-chart-simple', 'Impact'],
        ['features.html', 'fa-toolbox', 'More tools'],
        ['feedback.html', 'fa-star', 'Rate Experience'],
        ['profile.html', 'fa-user', 'Profile'],
        ['settings.html', 'fa-gear', 'Settings']
      ];
      const current = location.pathname.split('/').pop() || 'index.html';
      nav.innerHTML = links.map(([href, icon, title]) =>
        `<a href="${href}" class="${current === href ? 'active' : ''}"><i class="fa-solid ${icon}"></i>${title}</a>`
      ).join('');
    }

    const sidebar = document.querySelector('.sidebar');
    if (sidebar) {
      const toggle = document.createElement('button');
      toggle.className = 'nav-toggle';
      toggle.type = 'button';
      toggle.setAttribute('aria-label', 'Open navigation');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
      document.body.appendChild(toggle);

      const overlay = document.createElement('button');
      overlay.className = 'nav-overlay';
      overlay.type = 'button';
      overlay.setAttribute('aria-label', 'Close navigation');
      document.body.appendChild(overlay);

      const setOpen = (open) => {
        sidebar.classList.toggle('is-open', open);
        overlay.classList.toggle('is-visible', open);
        toggle.setAttribute('aria-expanded', String(open));
        toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
        toggle.innerHTML = open ? '<i class="fa-solid fa-xmark"></i>' : '<i class="fa-solid fa-bars"></i>';
      };
      toggle.addEventListener('click', () => setOpen(!sidebar.classList.contains('is-open')));
      overlay.addEventListener('click', () => setOpen(false));
      sidebar.querySelectorAll('nav a').forEach((link) => link.addEventListener('click', () => setOpen(false)));
      document.addEventListener('keydown', (event) => { if (event.key === 'Escape') setOpen(false); });

      const logout = sidebar.querySelector('.logout');
      if (logout) {
        logout.href = '#logout';
        logout.addEventListener('click', async (event) => {
          event.preventDefault();
          await supabase.auth.signOut();
          location.replace('login.html');
        });
      }
    }

    document.querySelectorAll('[data-roles]').forEach((element) => {
      const allowed = element.dataset.roles.split(',').map((value) => value.trim());
      element.hidden = !allowed.includes(profile.role);
    });

    const requiredRole = document.body.dataset.requiresRole;
    if (requiredRole && !requiredRole.split(',').includes(profile.role)) {
      const target = profile.role === 'donor' ? 'index.html' : 'donations.html';
      location.replace(`${target}?notice=not-authorized`);
      return null;
    }
    if (document.body.dataset.page === 'requests' && profile.role === 'volunteer') {
      location.replace('index.html?notice=volunteer-no-requests');
      return null;
    }

    document.querySelectorAll('[data-user-name]').forEach((element) => {
      element.textContent = profile.full_name || user.email || 'Annadan member';
    });

    return context;
  } catch (error) {
    console.error('Annadan session initialization failed:', error);
    location.replace('login.html?error=profile');
    return null;
  }
}

window.AnnadanReady = initializeApp();

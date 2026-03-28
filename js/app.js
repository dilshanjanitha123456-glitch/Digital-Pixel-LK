// ================================================================
//  DIGITAL PIXEL LK — MAIN APP (Router + UI)
// ================================================================

/* ── Page Registry ── */
const Pages = {};

/* ── Current state ── */
let currentPage = 'home';
let mobileMenuOpen = false;

/* ── Toast ── */
function showToast(msg, type = 'info') {
  const c = document.getElementById('toast-container');
  const t = document.createElement('div');
  t.className = `toast ${type}`;
  const icons = { success: '✅', error: '❌', info: '💡' };
  t.innerHTML = `<span>${icons[type] || '💡'}</span><span>${msg}</span>`;
  c.appendChild(t);
  setTimeout(() => t.remove(), 3500);
}

/* ── Auth-gated pages (require login) ── */
const PROTECTED_PAGES = ['discover', 'categories', 'guides', 'dashboard'];

function navigateTo(page, pushState = true) {
  // Close mobile menu
  closeMobileMenu();

  // Auth gate: redirect to signup if not logged in
  if (PROTECTED_PAGES.includes(page) && !UserState.isLoggedIn) {
    showToast('Please sign in to access this feature.', 'info');
    page = 'signup';
  }

  // If page container exists already, swap
  const existing = document.getElementById(`page-${page}`);
  if (!existing) { renderPage(page); }

  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const target = document.getElementById(`page-${page}`);
  if (target) { target.classList.add('active'); }

  // Update nav links
  document.querySelectorAll('[data-page]').forEach(el => {
    el.classList.toggle('active', el.dataset.page === page);
  });

  currentPage = page;
  window.scrollTo({ top: 0, behavior: 'smooth' });

  // Update mobile bottom nav
  document.querySelectorAll('.mobile-bottom-nav a').forEach(a => {
    a.classList.toggle('active', a.dataset.page === page);
  });

  if (pushState) history.pushState({ page }, '', `#${page}`);
  initReveal();
}

window.navigateTo = navigateTo;

/* ── Build page HTML and inject into #main-content ── */
function renderPage(page) {
  const main = document.getElementById('main-content');
  const div = document.createElement('div');
  div.className = 'page';
  div.id = `page-${page}`;
  div.innerHTML = getPageHTML(page);
  main.appendChild(div);
  // run page-specific init
  setTimeout(() => { initPage(page); }, 50);
}

function initPage(page) {
  if (page === 'home') { initHome(); }
  else if (page === 'discover') { initDiscover(); }
  else if (page === 'categories') { initCategories(); }
  else if (page === 'guides') { initGuides(); }
  else if (page === 'dashboard') { initDashboard(); }
  else if (page === 'contact') { initContact(); }
  else if (page === 'about') { initAbout(); }
  else if (page === 'login') { initAuth('login'); }
  else if (page === 'signup') { initAuth('signup'); }
}

/* ── Page HTML templates ── */
function getPageHTML(page) {
  switch (page) {
    case 'discover': return buildDiscover();
    case 'categories': return buildCategories();
    case 'guides': return buildGuides();
    case 'dashboard': return buildDashboard();
    case 'contact': return buildContact();
    case 'about': return buildAbout();
    case 'login': return buildLogin();
    case 'signup': return buildSignup();
    default: return '<div class="container section"><h2>Page not found</h2></div>';
  }
}

/* ── Hamburger / Mobile menu ── */
function closeMobileMenu() {
  mobileMenuOpen = false;
  document.getElementById('mobile-menu').classList.remove('open');
  const btn = document.getElementById('hamburger-btn');
  btn.classList.remove('open');
  btn.setAttribute('aria-expanded', 'false');
}

document.getElementById('hamburger-btn').addEventListener('click', function () {
  mobileMenuOpen = !mobileMenuOpen;
  document.getElementById('mobile-menu').classList.toggle('open', mobileMenuOpen);
  this.classList.toggle('open', mobileMenuOpen);
  this.setAttribute('aria-expanded', mobileMenuOpen);
});

/* ── Navbar scroll ── */
window.addEventListener('scroll', () => {
  document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 20);
}, { passive: true });

/* ── Global link delegation ── */
document.addEventListener('click', function (e) {
  const el = e.target.closest('[data-page]');
  if (el) {
    e.preventDefault();
    navigateTo(el.dataset.page);
  }
});

/* ── Browser back/forward ── */
window.addEventListener('popstate', e => {
  if (e.state?.page) navigateTo(e.state.page, false);
});

/* ── Language modal ── */
document.getElementById('lang-btn').addEventListener('click', () => {
  document.getElementById('lang-modal').classList.add('open');
});
document.getElementById('lang-modal').addEventListener('click', e => {
  if (e.target === e.currentTarget) closeLangModal();
});
window.closeLangModal = () => document.getElementById('lang-modal').classList.remove('open');
window.setLang = function (code) {
  const labels = { en: 'EN', si: 'සි', ta: 'த', ar: 'ع' };
  document.getElementById('lang-label').textContent = labels[code] || 'EN';
  closeLangModal();
  showToast(`Language set to ${code.toUpperCase()}. Full localization coming soon!`, 'info');
};

/* ── Scroll Reveal ── */
function initReveal() {
  const els = document.querySelectorAll('.reveal:not(.revealed)');
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('revealed'); obs.unobserve(e.target); } });
  }, { threshold: 0.12 });
  els.forEach(el => obs.observe(el));
}

/* ── Method Card HTML — All content free, auth-gated ── */
function methodCard(m) {
  return `
  <div class="earning-card reveal" id="card-${m.id}">
    <div class="earning-card-header">
      <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:12px;flex-wrap:wrap;">
        <div style="display:flex;align-items:center;gap:12px;">
          <div class="cat-icon" style="background:var(--grad-card);border:1px solid rgba(79,140,255,0.2);">${m.icon}</div>
          <div>
            <div class="badge badge-${m.badgeType} mb-sm">${m.badge}</div>
            <h3 style="font-size:1rem;margin:0;">${m.title}</h3>
            <div style="font-size:0.75rem;color:#64748b;margin-top:3px;">${m.subcategory}</div>
          </div>
        </div>
        <div style="text-align:right;flex-shrink:0;">
          <div style="font-size:1rem;font-weight:800;color:#39ff14;">${m.earning}</div>
          <div style="font-size:0.7rem;color:#475569;">per month est.</div>
        </div>
      </div>
    </div>
    <div class="earning-card-body">
      <p style="font-size:0.875rem;color:#94a3b8;line-height:1.7;margin-bottom:var(--space-md);">${m.description}</p>
      <div style="display:flex;align-items:center;gap:var(--space-lg);flex-wrap:wrap;margin-bottom:var(--space-md);">
        ${getDifficultyDots(m.difficulty)}
        <span style="font-size:0.78rem;color:#64748b;">${m.difficultyLabel}</span>
        ${getStars(m.rating)}
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:6px;">
        ${m.tags.slice(0, 3).map(t => `<span class="tag">${t}</span>`).join('')}
      </div>
    </div>
    <div class="earning-card-footer">
      <div style="font-size:0.75rem;color:#475569;">💳 ${m.paymentMethods[0]} · ${m.paymentFrequency}</div>
      <button class="btn btn-primary btn-sm" onclick="openGuide('${m.id}')">View Guide →</button>
    </div>
  </div>`;
}

window.openGuide = function (id) {
  if (!UserState.isLoggedIn) {
    showToast('Sign in to access full guides — it\'s free!', 'info');
    navigateTo('signup');
    return;
  }
  navigateTo('guides');
  setTimeout(() => { loadGuide(id); }, 200);
};

/* ── Home Init (method tabs) ── */
function initHome() {
  renderHomeMethods('all');
  document.querySelectorAll('.method-tab').forEach(btn => {
    btn.addEventListener('click', function () {
      document.querySelectorAll('.method-tab').forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      renderHomeMethods(this.dataset.filter);
    });
  });
}

function renderHomeMethods(filter) {
  const map = { all: null, freelance: 'online-business', mobile: 'mobile-apps', social: 'social-media', writing: 'writing' };
  const catFilter = map[filter];
  let methods = EARNING_METHODS.filter(m => m.featured);
  if (catFilter) methods = EARNING_METHODS.filter(m => m.category === catFilter).slice(0, 6);
  else methods = EARNING_METHODS.filter(m => m.featured).slice(0, 6);
  const grid = document.getElementById('home-methods-grid');
  if (grid) grid.innerHTML = methods.map(m => methodCard(m)).join('');
  initReveal();
}

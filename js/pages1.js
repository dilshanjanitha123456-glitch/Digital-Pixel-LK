// ================================================================
//  DIGITAL PIXEL LK — PAGE BUILDERS Part 1
// ================================================================

/* ── DISCOVER PAGE ── */
function buildDiscover() {
  return `
  <div class="discover-hero page-top-offset">
    <div class="container">
      <div class="section-label">🔍 Discover</div>
      <h1>Find Your Perfect <span class="gradient-text">Earning Method</span></h1>
      <p>Browse all verified online earning opportunities, filtered by category, difficulty, or earning potential.</p>
      <div class="search-bar">
        <input type="search" id="discover-search" placeholder="Search methods, platforms, skills…" aria-label="Search earning methods"/>
        <button class="btn btn-primary" onclick="runSearch()">Search</button>
      </div>
    </div>
  </div>
  <div class="container">
    <div class="discover-filters" role="group" aria-label="Category filters" id="discover-filter-row">
      ${CATEGORIES.map(c => `<button class="filter-chip${c.id === 'all' ? ' active' : ''}" data-cat="${c.id}">${c.icon} ${c.label} <span class="sidebar-count">${c.count}</span></button>`).join('')}
    </div>
    <div class="discover-layout">
      <aside class="discover-sidebar">
        <div class="sidebar-section">
          <div class="sidebar-title">Difficulty</div>
          <div class="sidebar-option active" data-diff="all">All Levels</div>
          <div class="sidebar-option" data-diff="easy">🟢 Beginner</div>
          <div class="sidebar-option" data-diff="medium">🟡 Intermediate</div>
          <div class="sidebar-option" data-diff="hard">🔴 Advanced</div>
        </div>
        <div class="sidebar-section">
          <div class="sidebar-title">Earning Potential</div>
          <div class="sidebar-option active">All Ranges</div>
          <div class="sidebar-option">Under $100/mo</div>
          <div class="sidebar-option">$100–$500/mo</div>
          <div class="sidebar-option">$500+/mo</div>
        </div>
      </aside>
      <div>
        <div class="discover-results-header">
          <div class="results-count" id="results-count">${EARNING_METHODS.length} methods found</div>
          <select class="sort-select" id="sort-select" aria-label="Sort results">
            <option value="featured">Featured First</option>
            <option value="earning-high">Highest Earning</option>
            <option value="earning-low">Lowest Earning</option>
            <option value="rating">Top Rated</option>
            <option value="easy">Easiest First</option>
          </select>
        </div>
        <div class="discover-grid" id="discover-grid"></div>
      </div>
    </div>
  </div>`;
}

function initDiscover() {
  renderDiscover(EARNING_METHODS);
  // Filter chips
  document.querySelectorAll('.filter-chip').forEach(btn => {
    btn.addEventListener('click', function () {
      document.querySelectorAll('.filter-chip').forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      filterDiscover();
    });
  });
  // Sort
  const sortSel = document.getElementById('sort-select');
  if (sortSel) sortSel.addEventListener('change', filterDiscover);
  // Search
  const si = document.getElementById('discover-search');
  if (si) si.addEventListener('input', filterDiscover);
}

function filterDiscover() {
  const cat = document.querySelector('.filter-chip.active')?.dataset.cat || 'all';
  const sort = document.getElementById('sort-select')?.value || 'featured';
  const q = (document.getElementById('discover-search')?.value || '').toLowerCase();
  let list = [...EARNING_METHODS];
  if (cat && cat !== 'all') list = list.filter(m => m.category === cat);
  if (q) list = list.filter(m =>
    m.title.toLowerCase().includes(q) ||
    m.description.toLowerCase().includes(q) ||
    m.tags.some(t => t.includes(q))
  );
  if (sort === 'earning-high') list.sort((a, b) => b.earningMax - a.earningMax);
  else if (sort === 'earning-low') list.sort((a, b) => a.earningMin - b.earningMin);
  else if (sort === 'rating') list.sort((a, b) => b.rating - a.rating);
  else if (sort === 'easy') list.sort((a, b) => ({ 'easy': 0, 'medium': 1, 'hard': 2 }[a.difficulty]) - ({ 'easy': 0, 'medium': 1, 'hard': 2 }[b.difficulty]));
  else list.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
  document.getElementById('results-count').textContent = `${list.length} method${list.length !== 1 ? 's' : ''} found`;
  renderDiscover(list);
}

window.runSearch = filterDiscover;

function renderDiscover(list) {
  const g = document.getElementById('discover-grid');
  if (!g) return;
  g.innerHTML = list.length
    ? list.map(m => methodCard(m)).join('')
    : `<div style="grid-column:1/-1;text-align:center;padding:var(--space-3xl);color:#475569;">
         <div style="font-size:3rem;margin-bottom:var(--space-md);">🔍</div>
         <h3>No methods found</h3><p>Try a different search or filter.</p>
       </div>`;
  initReveal();
}

/* ── CATEGORIES PAGE ── */
function buildCategories() {
  const cats = [
    { id: 'online-jobs', icon: '💼', label: 'Online Jobs', desc: 'Foreign & Sri Lankan project platforms' },
    { id: 'mobile-apps', icon: '📱', label: 'Mobile App Earning', desc: 'Earn from your smartphone daily' },
    { id: 'social-media', icon: '📘', label: 'Social Media', desc: 'Facebook, YouTube monetization' },
    { id: 'online-business', icon: '🛒', label: 'Online Business', desc: 'E-commerce, freelancing, courses' },
    { id: 'google-earning', icon: '🌐', label: 'Google Earning', desc: 'AdSense, Blogging, AdMob, Maps' },
    { id: 'writing', icon: '✍️', label: 'Writing Income', desc: 'Articles, eBooks, copywriting' },
  ];
  return `
  <div class="categories-page">
    <div class="category-hero" style="padding-top:calc(var(--nav-height) + var(--space-xl));">
      <div class="container">
        <div class="section-label">📂 Categories</div>
        <h1>All Earning <span class="gradient-text">Categories</span></h1>
        <p style="color:#94a3b8;margin-top:var(--space-md);">Explore every method organized by type. Each includes step-by-step guides and withdrawal instructions for Sri Lanka.</p>
      </div>
    </div>
    <div class="container">
      <div class="category-tabs" role="tablist" id="cat-tabs">
        <button class="cat-tab-btn active" role="tab" data-catid="all">🗂️ All Categories</button>
        ${cats.map(c => `<button class="cat-tab-btn" role="tab" data-catid="${c.id}">${c.icon} ${c.label}</button>`).join('')}
      </div>
      <div class="category-content" id="cat-content"></div>
    </div>
  </div>`;
}

function initCategories() {
  renderCategory('all');
  document.querySelectorAll('.cat-tab-btn').forEach(btn => {
    btn.addEventListener('click', function () {
      document.querySelectorAll('.cat-tab-btn').forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      renderCategory(this.dataset.catid);
    });
  });
}

function renderCategory(catId) {
  const content = document.getElementById('cat-content');
  if (!catId || catId === 'all') {
    // Show all categories with their methods
    const grouped = {};
    EARNING_METHODS.forEach(m => { if (!grouped[m.category]) grouped[m.category] = []; grouped[m.category].push(m); });
    content.innerHTML = Object.entries(grouped).map(([cat, methods]) => `
      <div class="platform-section reveal">
        <div class="platform-section-title">
          <span style="font-size:1.5rem;">${CATEGORIES.find(c => c.id === cat)?.icon || '📌'}</span>
          ${getCategoryLabel(cat)}
          <span class="badge badge-blue">${methods.length} methods</span>
        </div>
        <div class="platform-grid">${methods.map(m => methodCard(m, false)).join('')}</div>
      </div>`).join('');
  } else {
    const methods = EARNING_METHODS.filter(m => m.category === catId);
    const cat = CATEGORIES.find(c => c.id === catId);
    content.innerHTML = `
      <div class="platform-section reveal">
        <div style="margin-bottom:var(--space-xl);">
          <div class="badge badge-blue mb-md">${cat?.icon} ${cat?.label}</div>
          <h2 style="font-size:1.5rem;">${methods.length} Methods in this Category</h2>
        </div>
        <div class="platform-grid">${methods.map(m => methodCard(m, false)).join('')}</div>
      </div>`;
  }
  initReveal();
}

/* ── GUIDES PAGE ── */
function buildGuides() {
  const featured = EARNING_METHODS.filter(m => m.featured).slice(0, 4);
  return `
  <div class="guides-page">
    <div class="guide-hero" style="padding-top:calc(var(--nav-height) + var(--space-xl));">
      <div class="container">
        <div class="section-label">📘 Step-by-Step Guides</div>
        <h1>Complete <span class="gradient-text">Earning Guides</span></h1>
        <p style="color:#94a3b8;margin-top:var(--space-md);">Every guide includes registration steps, withdrawal methods for Sri Lanka, difficulty rating, and earning potential.</p>
      </div>
    </div>
    <div class="container">
      <div class="guides-layout">
        <div id="guide-main">
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:var(--space-md);" id="guide-list">
            ${featured.map(m => `
            <div class="card reveal" style="cursor:pointer;" onclick="loadGuide('${m.id}')">
              <div style="display:flex;align-items:center;gap:12px;margin-bottom:var(--space-md);">
                <span style="font-size:1.8rem;">${m.icon}</span>
                <div>
                  <div class="badge badge-${m.badgeType} mb-sm">${m.badge}</div>
                  <h3 style="font-size:0.95rem;">${m.title}</h3>
                </div>
              </div>
              <p style="font-size:0.82rem;color:#64748b;margin-bottom:var(--space-md);">${m.description.substring(0, 90)}…</p>
              <div style="display:flex;align-items:center;justify-content:space-between;">
                ${getDifficultyDots(m.difficulty)}
                <span style="font-size:0.78rem;color:#39ff14;font-weight:700;">${m.earning}</span>
              </div>
            </div>`).join('')}
          </div>
        </div>
        <aside class="guide-sidebar">
          <div class="guide-sidebar-card">
            <h4>📂 All Categories</h4>
            <div class="guide-list-sm">
              ${CATEGORIES.filter(c => c.id !== 'all').map(c => `
              <a href="#" onclick="event.preventDefault();filterGuidesByCat('${c.id}')">${c.icon} ${c.label} <span style="margin-left:auto;font-size:0.7rem;color:#475569;">${c.count}</span></a>`).join('')}
            </div>
          </div>
          <div class="guide-sidebar-card" style="background:linear-gradient(135deg,rgba(79,140,255,0.08),rgba(124,92,252,0.08));border-color:rgba(79,140,255,0.25);">
            <h4>🎉 100% Free Access</h4>
            <p style="font-size:0.82rem;color:#64748b;margin-bottom:var(--space-md);">All guides, withdrawal tutorials, and Sri Lanka-specific tips are completely free. Just sign in to unlock everything.</p>
            <button class="btn btn-primary w-full" onclick="navigateTo('signup')">Get Started Free →</button>
          </div>
          <div class="guide-sidebar-card">
            <h4>🌟 Most Popular</h4>
            <div class="guide-list-sm">
              ${EARNING_METHODS.sort((a, b) => b.members - a.members).slice(0, 5).map(m => `
              <a href="#" onclick="event.preventDefault();loadGuide('${m.id}')">${m.icon} ${m.title}</a>`).join('')}
            </div>
          </div>
        </aside>
      </div>
    </div>
  </div>`;
}

function initGuides() { initReveal(); }

window.filterGuidesByCat = function (catId) {
  const methods = EARNING_METHODS.filter(m => m.category === catId);
  const list = document.getElementById('guide-list');
  if (!list) return;
  list.innerHTML = methods.map(m => `
    <div class="card reveal" style="cursor:pointer;" onclick="loadGuide('${m.id}')">
      <div style="display:flex;align-items:center;gap:12px;margin-bottom:var(--space-md);">
        <span style="font-size:1.8rem;">${m.icon}</span>
        <div>
          <div class="badge badge-${m.badgeType} mb-sm">${m.badge}</div>
          <h3 style="font-size:0.95rem;">${m.title}</h3>
        </div>
      </div>
      <p style="font-size:0.82rem;color:#64748b;margin-bottom:var(--space-md);">${m.description.substring(0, 90)}…</p>
      <div style="display:flex;align-items:center;justify-content:space-between;">
        ${getDifficultyDots(m.difficulty)}
        <span style="font-size:0.78rem;color:#39ff14;font-weight:700;">${m.earning}</span>
      </div>
    </div>`).join('');
  initReveal();
};

window.loadGuide = function (id) {
  const m = EARNING_METHODS.find(x => x.id === id);
  if (!m) return;
  if (!UserState.isLoggedIn) { navigateTo('signup'); return; }
  const main = document.getElementById('guide-main');
  if (!main) return;
  const stepsHTML = m.registrationSteps.map((s, i) => `
    <div class="step-item">
      <div class="step-num">${i + 1}</div>
      <div class="step-content">
        <h4>${s.step}</h4>
        <p>${s.detail}</p>
      </div>
    </div>`).join('');
  const skillsHTML = (m.skills || []).map(s => `<li>${s}</li>`).join('');
  const reqHTML = (m.requirements || []).map(r => `<li>${r}</li>`).join('');
  main.innerHTML = `
    <div class="guide-article reveal">
      <div class="guide-article-header">
        <div class="guide-meta">
          <div class="badge badge-${m.badgeType}">${m.badge}</div>
          <div class="guide-meta-item">📂 ${getCategoryLabel(m.category)}</div>
          ${getDifficultyDots(m.difficulty)}
          <div class="guide-meta-item">${m.difficultyLabel}</div>
          <div class="guide-meta-item" style="color:#39ff14;font-weight:700;">${m.earning}</div>
        </div>
        <h1 style="font-size:1.6rem;">${m.icon} ${m.title}</h1>
        <p style="color:#94a3b8;margin-top:var(--space-md);">${m.description}</p>
        ${getStars(m.rating)}
      </div>
      <div class="guide-article-body">
        <div class="guide-toc">
          <div class="guide-toc-title">📋 In this guide</div>
          <div class="guide-toc-list">
            <div class="guide-toc-link">1. Overview & Requirements</div>
            <div class="guide-toc-link">2. Step-by-Step Registration</div>
            <div class="guide-toc-link">3. How to Earn</div>
            <div class="guide-toc-link">4. Withdrawal for Sri Lanka</div>
            <div class="guide-toc-link">5. Pro Tips</div>
          </div>
        </div>
        <div class="guide-section-title">💡 Required Skills</div>
        <ul class="guide-list">${skillsHTML}</ul>
        ${reqHTML ? `<div class="guide-section-title">✅ Requirements</div><ul class="guide-list">${reqHTML}</ul>` : ''}
        <div class="info-box">
          💳 <strong>Payment:</strong> ${m.paymentMethods.join(', ')} · <strong>Frequency:</strong> ${m.paymentFrequency}
        </div>
        <div class="guide-section-title">🚀 Step-by-Step Guide</div>
        <div class="steps-list">${stepsHTML}</div>
        <div class="divider"></div>
        <div class="guide-section-title">🏦 Withdrawal for Sri Lanka</div>
        <div class="info-box">🇱🇰 ${m.withdrawalLK}</div>
        <div class="warning-box">⚠️ <strong>Safety tip:</strong> Never enter your bank card details on unverified sites. Always use Payoneer or Binance as a secure intermediary.</div>
        <div style="display:flex;gap:var(--space-md);flex-wrap:wrap;margin-top:var(--space-xl);">
          <button class="btn btn-primary" onclick="saveMethod('${m.id}')">💾 Save Method</button>
          <a href="https://${m.platform}" target="_blank" rel="noopener" class="btn btn-outline">🌐 Visit ${m.platform.split('/')[0]}</a>
        </div>
      </div>
    </div>`;
  initReveal();
};

window.saveMethod = function (id) {
  if (!UserState.savedMethods.includes(id)) UserState.savedMethods.push(id);
  showToast('Method saved to your dashboard!', 'success');
};

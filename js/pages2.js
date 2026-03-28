// ================================================================
//  DIGITAL PIXEL LK — PAGE BUILDERS Part 2
//  Dashboard, Pricing, Contact, About, Auth
// ================================================================

/* ── DASHBOARD PAGE ── */
function buildDashboard() {
  if (!UserState.isLoggedIn) {
    return `
    <div style="min-height:100vh;display:flex;align-items:center;justify-content:center;position:relative;z-index:1;padding-top:var(--nav-height);">
      <div style="text-align:center;max-width:480px;padding:var(--space-2xl);">
        <div style="font-size:4rem;margin-bottom:var(--space-xl);">🔐</div>
        <h2 style="font-size:1.75rem;margin-bottom:var(--space-md);">Sign In to Access Your Dashboard</h2>
        <p style="color:#64748b;margin-bottom:var(--space-2xl);">Track your saved earning methods, progress, and income goals — all in one place.</p>
        <div style="display:flex;gap:var(--space-md);justify-content:center;flex-wrap:wrap;">
          <button class="btn btn-primary btn-lg" onclick="navigateTo('signup')">Create Free Account</button>
          <button class="btn btn-ghost btn-lg" onclick="navigateTo('login')">Log In</button>
        </div>
      </div>
    </div>`;
  }
  return buildDashboardFull();
}

function buildDashboardFull() {
  const saved = EARNING_METHODS.filter(m => UserState.savedMethods.includes(m.id));
  return `
  <div class="dashboard-page">
    <div class="dashboard-layout">
      <!-- Sidebar -->
      <aside class="dashboard-sidebar">
        <div class="dash-user">
          <div class="dash-user-info">
            <div class="avatar-placeholder" style="width:44px;height:44px;font-size:1rem;">JD</div>
            <div>
              <div class="dash-user-name">${UserState.user?.name || 'Janith Dilshan'}</div>
              <div class="dash-user-plan">
                <div class="neon-dot"></div> ${UserState.currentPlan === 'free' ? 'Free Plan' : 'Pro Member'}
              </div>
            </div>
          </div>
        </div>
        <div class="dash-nav-section">
          <div class="dash-nav-label">Main</div>
          <div class="dash-nav-item active" onclick="showDashTab('overview')"><span class="dash-nav-icon">📊</span> Overview</div>
          <div class="dash-nav-item" onclick="showDashTab('saved')"><span class="dash-nav-icon">💾</span> Saved Methods <span class="dash-nav-badge">${UserState.savedMethods.length}</span></div>
          <div class="dash-nav-item" onclick="showDashTab('progress')"><span class="dash-nav-icon">📈</span> Progress Tracker</div>
          <div class="dash-nav-item" onclick="showDashTab('recommended')"><span class="dash-nav-icon">⭐</span> Recommended</div>
        </div>
        <div class="dash-nav-section">
          <div class="dash-nav-label">Account</div>
          <div class="dash-nav-item" onclick="showDashTab('settings')"><span class="dash-nav-icon">⚙️</span> Settings</div>
          <div class="dash-nav-item" onclick="logout()"><span class="dash-nav-icon">🚪</span> Log Out</div>
        </div>
      </aside>

      <!-- Main Content -->
      <main class="dashboard-main">
        <div class="dash-header">
          <div>
            <h1>Good evening, ${UserState.user?.name?.split(' ')[0] || 'Janith'} 👋</h1>
            <p>Here's your earning overview for this month.</p>
          </div>
          <button class="btn btn-primary btn-sm" onclick="navigateTo('discover')">+ Discover More</button>
        </div>

        <!-- Stats -->
        <div class="dash-stats" id="dash-stats">
          <div class="dash-stat">
            <div class="dash-stat-label">Saved Methods</div>
            <div class="dash-stat-value gradient-text">${UserState.savedMethods.length}</div>
            <div class="dash-stat-change up">↑ Active</div>
          </div>
          <div class="dash-stat">
            <div class="dash-stat-label">Total Earned (est.)</div>
            <div class="dash-stat-value" style="color:#39ff14;">$${UserState.totalEarningsTracked}</div>
            <div class="dash-stat-change up">↑ +24.8% this month</div>
          </div>
          <div class="dash-stat">
            <div class="dash-stat-label">Guides Completed</div>
            <div class="dash-stat-value gradient-text">${Object.keys(UserState.completedSteps).length}</div>
            <div class="dash-stat-change up">↑ In progress</div>
          </div>
          <div class="dash-stat">
            <div class="dash-stat-label">Current Plan</div>
            <div class="dash-stat-value" style="font-size:1rem;padding-top:4px;">🎉 Free Forever</div>
            <div class="dash-stat-change up">↑ All features unlocked</div>
          </div>
        </div>

        <!-- Body -->
        <div class="dash-body" id="dash-tab-content">
          <!-- Left: Saved Methods -->
          <div>
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:var(--space-lg);">
              <h3 style="font-size:1rem;">💾 Saved Methods</h3>
              <button class="btn btn-ghost btn-sm" onclick="navigateTo('discover')">Browse More</button>
            </div>
            <div style="display:flex;flex-direction:column;gap:var(--space-md);">
              ${saved.map(m => `
              <div class="widget" style="display:flex;align-items:center;gap:var(--space-md);flex-wrap:wrap;">
                <div class="cat-icon" style="background:var(--grad-card);">${m.icon}</div>
                <div style="flex:1;min-width:0;">
                  <div style="font-weight:600;font-size:0.9rem;">${m.title}</div>
                  <div style="font-size:0.75rem;color:#64748b;">${m.subcategory}</div>
                  <div class="progress-bar mt-sm" style="max-width:200px;">
                    <div class="progress-bar-fill" style="width:${UserState.completedSteps[m.id] ? Math.round((UserState.completedSteps[m.id] / m.registrationSteps.length) * 100) : 0}%;"></div>
                  </div>
                </div>
                <div style="text-align:right;flex-shrink:0;">
                  <div style="color:#39ff14;font-weight:700;font-size:0.85rem;">${m.earning}</div>
                  <button class="btn btn-ghost btn-sm mt-sm" onclick="openGuide('${m.id}')">Continue →</button>
                </div>
              </div>`).join('')}
            </div>

            <!-- Progress Chart Placeholder -->
            <div class="widget mt-xl">
              <div class="widget-title">📈 Earnings Progress (Jun–Dec)</div>
              <div style="display:flex;align-items:flex-end;gap:8px;height:80px;padding-top:var(--space-md);">
                ${[35, 55, 40, 70, 85, 65, 100].map((h, i) => `
                <div title="Month ${i + 1}" style="flex:1;height:${h}%;background:${i === 6 ? 'var(--grad-primary)' : 'rgba(79,140,255,0.2)'};border-radius:4px 4px 0 0;transition:height 0.5s ease;"></div>`).join('')}
              </div>
              <div style="display:flex;justify-content:space-between;margin-top:6px;font-size:0.65rem;color:#475569;">
                <span>Jun</span><span>Jul</span><span>Aug</span><span>Sep</span><span>Oct</span><span>Nov</span><span>Dec</span>
              </div>
            </div>
          </div>

          <!-- Right: Widgets -->
          <div>
            <!-- Recommended -->
            <div class="widget" style="margin-bottom:var(--space-md);">
              <div class="widget-title">⭐ Recommended For You</div>
              <div style="display:flex;flex-direction:column;gap:10px;">
                ${EARNING_METHODS.filter(m => !UserState.savedMethods.includes(m.id) && m.featured).slice(0, 3).map(m => `
                <div style="display:flex;align-items:center;gap:10px;cursor:pointer;" onclick="openGuide('${m.id}')">
                  <span style="font-size:1.4rem;">${m.icon}</span>
                  <div style="flex:1;min-width:0;">
                    <div style="font-size:0.82rem;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${m.title}</div>
                    <div style="font-size:0.7rem;color:#64748b;">${m.earning}</div>
                  </div>
                  <div class="badge badge-${m.badgeType}" style="font-size:0.6rem;">${m.difficultyLabel}</div>
                </div>`).join('')}
              </div>
            </div>

            <!-- Goal Tracker -->
            <div class="widget" style="margin-bottom:var(--space-md);">
              <div class="widget-title">🎯 Monthly Goal</div>
              <div style="display:flex;justify-content:space-between;margin-bottom:8px;">
                <span style="font-size:0.85rem;">$847 / $1,000</span>
                <span style="font-size:0.85rem;color:#39ff14;">84.7%</span>
              </div>
              <div class="progress-bar"><div class="progress-bar-fill" style="width:84.7%;"></div></div>
              <p style="font-size:0.72rem;color:#475569;margin-top:8px;">$153 more to reach your monthly goal 💪</p>
            </div>

            <!-- Quick Actions -->
            <div class="widget">
              <div class="widget-title">⚡ Quick Actions</div>
              <div style="display:flex;flex-direction:column;gap:8px;">
                <button class="btn btn-ghost w-full" style="justify-content:flex-start;" onclick="navigateTo('discover')">🔍 Discover New Methods</button>
                <button class="btn btn-ghost w-full" style="justify-content:flex-start;" onclick="navigateTo('guides')">📘 View All Guides</button>
                <button class="btn btn-primary w-full" style="justify-content:flex-start;" onclick="navigateTo('contact')">💬 Contact Support</button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  </div>`;
}

window.showDashTab = function (tab) { showToast(`Viewing ${tab}`, 'info'); };
window.logout = function () {
  UserState.isLoggedIn = false;
  UserState.user = null;
  showToast('Logged out successfully.', 'success');
  navigateTo('home');
};

function initDashboard() { initReveal(); }

/* ── PRICING PAGE — replaced with Free Access page ── */
function buildPricing() {
  // Redirect any legacy pricing links to signup
  setTimeout(() => navigateTo('signup'), 100);
  return `<div style="display:none"></div>`;
}

let annualBilling = false;
window.toggleBilling = function () {
  annualBilling = !annualBilling;
  document.getElementById('toggle-sw').classList.toggle('on', annualBilling);
  document.getElementById('pro-price').innerHTML = `<sup>$</sup>${annualBilling ? '65' : '9'}<sub id="pro-period">${annualBilling ? '/yr' : '/mo'}</sub>`;
  document.getElementById('elite-price').innerHTML = `<sup>$</sup>${annualBilling ? '172' : '24'}<sub id="elite-period">${annualBilling ? '/yr' : '/mo'}</sub>`;
};
window.handleCheckout = function (plan) {
  showToast(`Redirecting to checkout for ${plan} plan…`, 'info');
  setTimeout(() => navigateTo('signup'), 800);
};
window.toggleAccordion = function (header) {
  const item = header.closest('.accordion-item');
  const body = item.querySelector('.accordion-body');
  const isOpen = item.classList.contains('open');
  document.querySelectorAll('.accordion-item.open').forEach(i => {
    i.classList.remove('open');
    i.querySelector('.accordion-body').style.maxHeight = '0';
  });
  if (!isOpen) {
    item.classList.add('open');
    body.style.maxHeight = body.scrollHeight + 'px';
  }
};
function initPricing() { initReveal(); }

/* ── CONTACT PAGE ── */
function buildContact() {
  return `
  <div class="contact-page">
    <div class="contact-hero" style="padding-top:calc(var(--nav-height) + var(--space-xl));">
      <div class="container">
        <div class="section-label" style="margin:0 auto var(--space-lg);">📞 Contact Us</div>
        <h1 style="font-size:clamp(2rem,4vw,3rem);">We'd Love to <span class="gradient-text">Hear From You</span></h1>
        <p style="color:#94a3b8;margin-top:var(--space-md);">Have a question, suggestion, or partnership inquiry? Reach out!</p>
      </div>
    </div>
    <div class="container">
      <div class="contact-layout">
        <div class="contact-info">
          <h3>Get in Touch</h3>
          <div class="contact-method">
            <div class="contact-method-icon">📧</div>
            <div>
              <div class="contact-method-title">Email</div>
              <div class="contact-method-val"><a href="mailto:digitalpixellk@gmail.com" style="color:var(--clr-neon);">digitalpixellk@gmail.com</a></div>
            </div>
          </div>
          <div class="contact-method">
            <div class="contact-method-icon">📱</div>
            <div>
              <div class="contact-method-title">Phone / WhatsApp</div>
              <div class="contact-method-val"><a href="tel:0764768827" style="color:var(--clr-neon);">0764768827</a></div>
            </div>
          </div>
          <div class="contact-method">
            <div class="contact-method-icon">🇱🇰</div>
            <div>
              <div class="contact-method-title">Location</div>
              <div class="contact-method-val">Sri Lanka</div>
            </div>
          </div>
          <div class="contact-method">
            <div class="contact-method-icon">⏰</div>
            <div>
              <div class="contact-method-title">Response Time</div>
              <div class="contact-method-val">Within 24 hours</div>
            </div>
          </div>
          <div style="margin-top:var(--space-2xl);">
            <div style="font-size:0.8rem;font-weight:600;color:#64748b;margin-bottom:var(--space-md);">FOLLOW US</div>
            <div style="display:flex;gap:var(--space-sm);">
              <a href="#" class="social-btn">📘</a>
              <a href="#" class="social-btn">▶️</a>
              <a href="#" class="social-btn">📸</a>
              <a href="#" class="social-btn">💼</a>
            </div>
          </div>
        </div>
        <div class="contact-form">
          <h3>Send a Message</h3>
          <form id="contact-form" onsubmit="submitContact(event)">
            <div class="contact-form-grid">
              <div class="form-group">
                <label class="form-label" for="c-name">Full Name</label>
                <input class="form-input" type="text" id="c-name" placeholder="Your name" required/>
              </div>
              <div class="form-group">
                <label class="form-label" for="c-email">Email Address</label>
                <input class="form-input" type="email" id="c-email" placeholder="you@email.com" required/>
              </div>
            </div>
            <div class="form-group mb-lg">
              <label class="form-label" for="c-subject">Subject</label>
              <select class="form-input" id="c-subject">
                <option>General Inquiry</option>
                <option>Partnership Proposal</option>
                <option>Content Suggestion</option>
                <option>Bug Report</option>
                <option>Subscription Support</option>
              </select>
            </div>
            <div class="form-group mb-xl">
              <label class="form-label" for="c-msg">Your Message</label>
              <textarea class="form-input" id="c-msg" rows="5" placeholder="Write your message here…" required></textarea>
            </div>
            <button type="submit" class="btn btn-primary w-full btn-lg">Send Message 🚀</button>
          </form>
        </div>
      </div>
    </div>
  </div>`;
}
window.submitContact = function (e) {
  e.preventDefault();
  showToast('Message sent! We\'ll reply within 24 hours.', 'success');
  e.target.reset();
};
function initContact() { initReveal(); }

/* ── ABOUT PAGE ── */
function buildAbout() {
  return `
  <div class="about-page">
    <div class="about-hero container">
      <div class="section-label" style="margin:0 auto var(--space-lg);">ℹ️ About</div>
      <h1 style="font-size:clamp(2rem,5vw,3.5rem);">Built for <span class="gradient-text">Sri Lankan Earners</span></h1>
      <p style="color:#94a3b8;max-width:580px;margin:var(--space-lg) auto 0;font-size:1.05rem;">Digital Pixel LK was founded to democratize access to online earning knowledge — making it possible for anyone in Sri Lanka to build a real income online.</p>
    </div>
    <div class="container">
      <div class="about-mission reveal">
        <div>
          <div class="section-label">🎯 Our Mission</div>
          <h2 style="font-size:2rem;margin-bottom:var(--space-lg);">Empowering Sri Lankans to Earn Online</h2>
          <p style="color:#94a3b8;line-height:1.85;margin-bottom:var(--space-lg);">We noticed that most online earning guides were either too generic, outdated, or didn't account for the unique challenges Sri Lankan earners face — like limited payment gateways, language barriers, and local banking requirements.</p>
          <p style="color:#94a3b8;line-height:1.85;margin-bottom:var(--space-xl);">Digital Pixel LK bridges that gap. Every guide includes verified withdrawal steps for Sri Lanka — covering Payoneer, Binance P2P, eZ Cash, and local bank transfers.</p>
          <div style="display:flex;gap:var(--space-2xl);">
            <div><div class="stat-number">50+</div><div style="font-size:0.8rem;color:#64748b;margin-top:4px;">Verified Methods</div></div>
            <div><div class="stat-number">12K+</div><div style="font-size:0.8rem;color:#64748b;margin-top:4px;">Active Members</div></div>
            <div><div class="stat-number">2024</div><div style="font-size:0.8rem;color:#64748b;margin-top:4px;">Founded</div></div>
          </div>
        </div>
        <div style="background:var(--clr-surface);border:1px solid var(--clr-border);border-radius:var(--radius-xl);padding:var(--space-2xl);">
          <div style="font-size:3rem;margin-bottom:var(--space-lg);">🇱🇰</div>
          <h3 style="margin-bottom:var(--space-md);">Sri Lanka First</h3>
          <p style="font-size:0.875rem;color:#94a3b8;line-height:1.8;margin-bottom:var(--space-lg);">Every earning method includes specific instructions for withdrawing money to Sri Lankan bank accounts, eZ Cash, or Binance — tested and verified by our team.</p>
          <div style="display:flex;flex-direction:column;gap:10px;">
            ${['Payoneer to Lankan Bank', 'Binance P2P to eZ Cash', 'PayPal via Binance conversion', 'Direct USD to LKR guidance'].map(s => `
            <div style="display:flex;align-items:center;gap:10px;font-size:0.875rem;color:#94a3b8;"><span style="color:#39ff14;">✓</span>${s}</div>`).join('')}
          </div>
        </div>
      </div>

      <div class="about-values reveal">
        ${[
      { icon: '🔍', title: 'Verified Content', desc: 'Every platform and guide is personally tested by our team before publishing.' },
      { icon: '📘', title: 'Step-by-Step', desc: 'No vague advice — just clear, actionable steps anyone can follow from day one.' },
      { icon: '🌍', title: 'Locally Adapted', desc: 'All withdrawal and payment methods are verified specifically for Sri Lanka.' },
      { icon: '🔒', title: 'Safe & Trusted', desc: 'We warn about scams and only recommend verified, legitimate platforms.' },
      { icon: '🚀', title: 'Always Updated', desc: 'Our team reviews and updates guides weekly to keep content fresh and accurate.' },
      { icon: '💬', title: 'Community Driven', desc: 'Real member success stories and tips help everyone grow together.' },
    ].map(v => `
        <div class="value-card reveal">
          <div class="value-icon">${v.icon}</div>
          <h3>${v.title}</h3>
          <p>${v.desc}</p>
        </div>`).join('')}
      </div>
    </div>
  </div>`;
}
function initAbout() { initReveal(); }

/* ── AUTH PAGES ── */
function buildLogin() {
  return `
  <div class="auth-page" style="padding-top:var(--nav-height);">
    <div class="auth-visual">
      <div class="auth-visual-content">
        <div class="auth-visual-logo">💰</div>
        <h2>Welcome Back!</h2>
        <p>Log in to access your saved earning methods and progress tracker.</p>
        <div class="auth-features">
          ${['50+ verified earning guides', 'Sri Lanka withdrawal methods', 'Progress tracking dashboard'].map(f => `<div class="auth-feature"><span class="auth-feature-icon">✅</span>${f}</div>`).join('')}
        </div>
      </div>
    </div>
    <div class="auth-form-side">
      <div class="auth-box">
        <div class="auth-box-logo">
          <img src="images/logo.png" alt="Digital Pixel LK" style="height:34px;width:auto;object-fit:contain;" />
        </div>
        <h2>Log In</h2>
        <p>Enter your credentials to access your account.</p>
        <div class="social-auth mb-lg">
          <button class="social-auth-btn" onclick="socialAuth('google')">🌐 Google</button>
          <button class="social-auth-btn" onclick="socialAuth('facebook')">📘 Facebook</button>
        </div>
        <div class="auth-or"><span>or continue with email</span></div>
        <form class="auth-form" id="login-form" onsubmit="handleLogin(event)">
          <div class="form-group">
            <label class="form-label" for="login-email">Email Address</label>
            <input class="form-input" type="email" id="login-email" placeholder="you@example.com" required autocomplete="email"/>
          </div>
          <div class="form-group">
            <label class="form-label" for="login-pass">Password</label>
            <input class="form-input" type="password" id="login-pass" placeholder="••••••••" required autocomplete="current-password"/>
          </div>
          <div style="text-align:right;margin-top:-8px;">
            <a href="#" style="font-size:0.8rem;color:var(--clr-neon);">Forgot password?</a>
          </div>
          <button type="submit" class="btn btn-primary w-full btn-lg">Log In →</button>
        </form>
        <div class="auth-form-footer">
          Don't have an account? <a href="#" onclick="navigateTo('signup')">Sign up free</a>
        </div>
      </div>
    </div>
  </div>`;
}

function buildSignup() {
  return `
  <div class="auth-page" style="padding-top:var(--nav-height);">
    <div class="auth-visual">
      <div class="auth-visual-content">
        <div class="auth-visual-logo">🚀</div>
        <h2>Start Earning Today</h2>
        <p>Join 12,000+ members who are already making money online using Digital Pixel LK.</p>
        <div class="auth-features">
          ${['Free account — no credit card', 'Access 15+ free guides instantly', 'Sri Lanka-specific withdrawal help', 'Cancel or upgrade anytime'].map(f => `<div class="auth-feature"><span class="auth-feature-icon">✅</span>${f}</div>`).join('')}
        </div>
      </div>
    </div>
    <div class="auth-form-side">
      <div class="auth-box">
        <div class="auth-box-logo">
          <img src="images/logo.png" alt="Digital Pixel LK" style="height:34px;width:auto;object-fit:contain;" />
        </div>
        <h2>Create Account</h2>
        <p>It's free to join. Start discovering earning methods instantly.</p>
        <div class="social-auth mb-lg">
          <button class="social-auth-btn" onclick="socialAuth('google')">🌐 Google</button>
          <button class="social-auth-btn" onclick="socialAuth('facebook')">📘 Facebook</button>
        </div>
        <div class="auth-or"><span>or sign up with email</span></div>
        <form class="auth-form" id="signup-form" onsubmit="handleSignup(event)">
          <div class="form-group">
            <label class="form-label" for="sig-name">Full Name</label>
            <input class="form-input" type="text" id="sig-name" placeholder="Janith Dilshan" required autocomplete="name"/>
          </div>
          <div class="form-group">
            <label class="form-label" for="sig-email">Email Address</label>
            <input class="form-input" type="email" id="sig-email" placeholder="you@example.com" required autocomplete="email"/>
          </div>
          <div class="form-group">
            <label class="form-label" for="sig-pass">Password</label>
            <input class="form-input" type="password" id="sig-pass" placeholder="Min 8 characters" required autocomplete="new-password" minlength="8"/>
          </div>
          <button type="submit" class="btn btn-primary w-full btn-lg">Create Free Account 🚀</button>
          <p style="font-size:0.75rem;color:#475569;text-align:center;">By signing up, you agree to our <a href="#" style="color:var(--clr-neon);">Terms</a> and <a href="#" style="color:var(--clr-neon);">Privacy Policy</a>.</p>
        </form>
        <div class="auth-form-footer">
          Already have an account? <a href="#" onclick="navigateTo('login')">Log in</a>
        </div>
      </div>
    </div>
  </div>`;
}

window.handleLogin = function (e) {
  e.preventDefault();
  const email = document.getElementById('login-email').value;
  const pass = document.getElementById('login-pass').value;
  if (email && pass.length >= 6) {
    UserState.isLoggedIn = true;
    UserState.user = { name: 'Janith Dilshan', email };
    showToast('Welcome back! 👋', 'success');
    setTimeout(() => navigateTo('dashboard'), 600);
  } else {
    showToast('Please check your credentials.', 'error');
  }
};

window.handleSignup = function (e) {
  e.preventDefault();
  const name = document.getElementById('sig-name').value;
  const email = document.getElementById('sig-email').value;
  UserState.isLoggedIn = true;
  UserState.user = { name, email };
  showToast(`Welcome to Digital Pixel LK, ${name.split(' ')[0]}! 🎉`, 'success');
  setTimeout(() => navigateTo('dashboard'), 600);
};

window.socialAuth = function (provider) {
  UserState.isLoggedIn = true;
  UserState.user = { name: 'Janith Dilshan', email: 'digitalpixellk@gmail.com' };
  showToast(`Signed in with ${provider}! 🎉`, 'success');
  setTimeout(() => navigateTo('dashboard'), 600);
};

function initAuth(type) { /* Forms natively wired via onsubmit */ }

/* ── Init everything on load ── */
document.addEventListener('DOMContentLoaded', function () {
  initHome();
  initReveal();
  // Handle direct URL hash
  const hash = window.location.hash.replace('#', '');
  if (hash && hash !== 'home') navigateTo(hash, false);
  history.replaceState({ page: 'home' }, '', '#home');
});

window.showToast = showToast;

/* ==========================================================================
   COS-MOS EX — SHARED NAVIGATION, FOOTER, SEO, COSMO AI & CLOUD SYNC ENGINE
   ========================================================================== */

(function () {
  const DEFAULT_CONFIG = {
    supabaseUrl: localStorage.getItem('cosmosex_sb_url') || '',
    supabaseAnonKey: localStorage.getItem('cosmosex_sb_key') || '',
    aiProxyUrl: localStorage.getItem('cosmosex_ai_proxy') || '',
    pollinationsPublishableKey: localStorage.getItem('cosmosex_pollinations_pk') || ''
  };

  // 2. AUTO-INJECT FAVICON & OPEN GRAPH / SEO METADATA ON EVERY PAGE
  function injectSeoAndFavicon() {
    const head = document.head;
    if (!head.querySelector('link[rel="icon"]')) {
      const faviconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
        <rect width="64" height="64" rx="14" fill="#080E1C"/>
        <ellipse cx="32" cy="34" rx="22" ry="8" transform="rotate(-24 32 34)" fill="none" stroke="#FFFFFF" stroke-width="2.6"/>
        <ellipse cx="32" cy="34" rx="22" ry="8" transform="rotate(24 32 34)" fill="none" stroke="#00D8FF" stroke-width="2.8"/>
        <path d="M32 10C35 16 36 24 36 42H28C28 24 29 16 32 10Z" fill="#FFFFFF"/>
        <path d="M28 28L20 42H28V28Z" fill="#FFFFFF"/>
        <path d="M36 28L44 42H36V28Z" fill="#CBE5F6"/>
        <circle cx="32" cy="50" r="4.5" fill="#080E1C" stroke="#CBE5F6" stroke-width="2.5"/>
      </svg>`;
      const link = document.createElement('link');
      link.rel = 'icon';
      link.type = 'image/svg+xml';
      link.href = 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(faviconSvg);
      head.appendChild(link);
    }
    if (!head.querySelector('link[href*="Orbitron"]')) {
      const fontLink = document.createElement('link');
      fontLink.rel = 'stylesheet';
      fontLink.href = 'https://fonts.googleapis.com/css2?family=Exo+2:wght@500;600;700;800&family=JetBrains+Mono:wght@400;500;600&family=Orbitron:wght@700;800;900&display=swap';
      head.appendChild(fontLink);
    }

    const metaTags = [
      { name: 'description', content: 'COS-MOS EX (Cosmic Orbital Systems – Modular Space Exploration): Live NASA & SpaceX missions, Space Academy curriculum, and modular spaceflight community.' },
      { property: 'og:title', content: document.title || 'COS-MOS EX | Modular Space Exploration' },
      { property: 'og:description', content: 'Exploring the cosmos from the ground up. Live orbital telemetry, NASA & SpaceX feeds, Space Academy, and Cosmo AI.' },
      { property: 'og:type', content: 'website' },
      { name: 'twitter:card', content: 'summary_large_image' }
    ];

    metaTags.forEach(tag => {
      const selector = tag.name ? `meta[name="${tag.name}"]` : `meta[property="${tag.property}"]`;
      if (!head.querySelector(selector)) {
        const m = document.createElement('meta');
        if (tag.name) m.name = tag.name;
        if (tag.property) m.property = tag.property;
        m.content = tag.content;
        head.appendChild(m);
      }
    });
  }

  // 3. SHARED STYLES FOR MOBILE HAMBURGER MENU, FOOTER, LEGAL MODALS & COSMO AI
  function injectSharedStyles() {
    if (document.getElementById('cosmosex-shared-styles')) return;
    const style = document.createElement('style');
    style.id = 'cosmosex-shared-styles';
    style.textContent = `
      header.cmx-header {
        position: sticky;
        top: 0;
        z-index: 60;
        background: rgba(5, 9, 20, 0.96);
        backdrop-filter: blur(18px);
        border-bottom: 1px solid rgba(0, 212, 255, 0.22);
        padding: 12px 28px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 14px;
      }
      .cmx-brand-logo {
        max-width: calc(100vw - 88px);
        height: auto;
        display: block;
      }
      .cmx-nav {
        display: flex;
        align-items: center;
        gap: 10px;
      }
      .cmx-nav a {
        color: #F8FAFC;
        text-decoration: none;
        font-family: 'Exo 2', sans-serif;
        font-size: 16px;
        font-weight: 700;
        letter-spacing: 0.03em;
        padding: 7px 11px;
        border-radius: 6px;
        transition: all 0.2s;
        white-space: nowrap;
      }
      .cmx-nav a:hover { color: #00D4FF; background: rgba(0, 212, 255, 0.08); }
      .cmx-nav a.active-page {
        color: #00D4FF;
        border-bottom: 2px solid #00D4FF;
        border-radius: 6px 6px 0 0;
      }
      .cmx-nav a.nav-portal-pill {
        background: linear-gradient(135deg, #00D4FF, #3B82F6);
        color: #030712;
        font-weight: 800;
        padding: 8px 15px;
        border-radius: 8px;
      }
      .cmx-nav a.nav-admin-pill {
        border: 1px solid rgba(0, 212, 255, 0.45);
        color: #00D4FF;
        padding: 7px 13px;
        border-radius: 8px;
      }
      .cmx-burger {
        display: none;
        background: rgba(0, 212, 255, 0.1);
        border: 1px solid rgba(0, 212, 255, 0.35);
        color: #00D4FF;
        font-size: 22px;
        padding: 6px 12px;
        border-radius: 8px;
        cursor: pointer;
      }
      @media (max-width: 1160px) {
        header.cmx-header { padding: 10px 18px; flex-wrap: wrap; }
        .cmx-burger { display: inline-flex; align-items: center; justify-content: center; }
        .cmx-nav {
          display: none;
          width: 100%;
          flex-direction: column;
          align-items: stretch;
          background: #091122;
          border: 1px solid rgba(0, 212, 255, 0.25);
          border-radius: 12px;
          padding: 12px;
          margin-top: 8px;
          gap: 6px;
        }
        .cmx-nav.open { display: flex; }
        .cmx-nav a { padding: 10px 12px; font-size: 16.5px; }
      }

      /* SHARED FOOTER */
      .nasa-style-footer {
        background: #02040A;
        color: #F8FAFC;
        padding: 64px 28px 34px;
        border-top: 1px solid rgba(0, 212, 255, 0.22);
      }
      .nasa-footer-grid {
        max-width: 1280px;
        margin: 0 auto;
        display: grid;
        grid-template-columns: 1.4fr 1fr 1fr 1fr 1.15fr;
        gap: 32px;
        padding-bottom: 44px;
        border-bottom: 1px solid rgba(255, 255, 255, 0.12);
      }
      .footer-org-title { font-family: 'Exo 2', sans-serif; font-size: 20px; font-weight: 800; line-height: 1.3; margin: 16px 0 12px; }
      .footer-org-desc { font-size: 13.5px; color: #94A3B8; line-height: 1.65; margin-bottom: 18px; }
      .footer-join-cta { display: inline-flex; align-items: center; gap: 10px; color: #F8FAFC; text-decoration: none; font-family: 'Exo 2', sans-serif; font-weight: 800; font-size: 15px; margin-top: 8px; }
      .join-circle-arrow { width: 26px; height: 26px; border-radius: 50%; background: #00D4FF; color: #030712; display: inline-flex; align-items: center; justify-content: center; font-weight: 900; font-size: 14px; }
      .footer-col { display: flex; flex-direction: column; gap: 12px; }
      .footer-col a, .footer-legal-link { color: #E2E8F0; text-decoration: none; font-size: 14px; font-weight: 500; background: none; border: none; padding: 0; text-align: left; cursor: pointer; font-family: inherit; }
      .footer-col a:hover, .footer-legal-link:hover { color: #00D4FF; text-decoration: underline; }
      .live-pill-badge { display: inline-block; font-family: 'JetBrains Mono', monospace; font-size: 9.5px; padding: 1px 6px; border: 1px solid #00D4FF; color: #00D4FF; border-radius: 3px; margin-left: 6px; }
      .follow-heading { font-family: 'Exo 2', sans-serif; font-size: 14px; font-weight: 700; color: #94A3B8; margin-bottom: 14px; }
      .social-circles { display: flex; gap: 10px; margin-bottom: 18px; }
      .social-circle-btn { width: 36px; height: 36px; border-radius: 50%; background: #162038; border: 1px solid rgba(255, 255, 255, 0.14); color: #F8FAFC; display: inline-flex; align-items: center; justify-content: center; text-decoration: none; font-family: 'Exo 2', sans-serif; font-weight: 700; font-size: 13px; }
      .social-circle-btn:hover { background: #00D4FF; color: #030712; }
      .footer-bottom-meta { max-width: 1280px; margin: 22px auto 0; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 14px; font-size: 12.5px; color: #94A3B8; }
      @media (max-width: 980px) { .nasa-footer-grid { grid-template-columns: 1fr 1fr; } }
      @media (max-width: 600px) { .nasa-footer-grid { grid-template-columns: 1fr; } }

      /* LEGAL MODAL */
      #cmx-legal-modal {
        display: none;
        position: fixed;
        inset: 0;
        z-index: 120;
        background: rgba(3, 6, 15, 0.9);
        align-items: center;
        justify-content: center;
        padding: 20px;
      }
      .cmx-legal-card {
        background: #0D162B;
        border: 1px solid rgba(0, 212, 255, 0.4);
        border-radius: 16px;
        max-width: 640px;
        width: 100%;
        max-height: 82vh;
        overflow-y: auto;
        padding: 28px;
        color: #E2E8F0;
        font-size: 14px;
        line-height: 1.7;
      }

      /* SITE-WIDE COSMO AI WIDGET */
      #cosmo-launcher {
        position: fixed;
        bottom: 22px;
        right: 22px;
        z-index: 95;
        background: linear-gradient(135deg, #00D4FF, #3B82F6);
        color: #030712;
        border: none;
        border-radius: 999px;
        padding: 13px 20px;
        font-family: 'Exo 2', sans-serif;
        font-weight: 800;
        font-size: 14px;
        cursor: pointer;
        box-shadow: 0 12px 32px rgba(0, 212, 255, 0.35);
        display: flex;
        align-items: center;
        gap: 8px;
      }
      #cosmo-widget {
        display: none;
        position: fixed;
        bottom: 80px;
        right: 22px;
        z-index: 96;
        width: 400px;
        max-width: calc(100vw - 28px);
        height: 540px;
        background: #0A1122;
        border: 1px solid rgba(0, 212, 255, 0.45);
        border-radius: 18px;
        box-shadow: 0 24px 70px rgba(0, 0, 0, 0.88);
        flex-direction: column;
        overflow: hidden;
      }
      .cosmo-hdr { background: linear-gradient(90deg, #0D1B36, #091326); padding: 13px 16px; border-bottom: 1px solid rgba(0, 212, 255, 0.22); display: flex; justify-content: space-between; align-items: center; }
      .cosmo-settings-drawer { display: none; background: #060B18; border-bottom: 1px solid rgba(0, 212, 255, 0.22); padding: 12px 14px; font-size: 12px; }
      .cosmo-settings-drawer input, .cosmo-settings-drawer select { width: 100%; background: #0D162B; border: 1px solid rgba(0, 212, 255, 0.22); border-radius: 6px; padding: 7px 10px; color: #F8FAFC; font-family: 'JetBrains Mono', monospace; font-size: 11px; margin: 6px 0 8px; outline: none; }
      .cosmo-messages { flex: 1; overflow-y: auto; padding: 14px; display: flex; flex-direction: column; gap: 10px; font-size: 13.5px; color: #F8FAFC; }
      .cosmo-msg { padding: 11px 14px; border-radius: 14px; line-height: 1.58; max-width: 90%; word-wrap: break-word; }
      .cosmo-msg.bot { background: #121E38; border: 1px solid rgba(0, 212, 255, 0.24); align-self: flex-start; }
      .cosmo-msg.bot a { color: #00D4FF; font-weight: 600; text-decoration: underline; }
      .cosmo-msg.bot ul { margin: 6px 0 6px 18px; }
      .cosmo-msg.bot code { background: rgba(0, 212, 255, 0.12); padding: 1px 5px; border-radius: 4px; font-family: 'JetBrains Mono', monospace; font-size: 12px; color: #00D4FF; }
      .cosmo-msg.user { background: linear-gradient(135deg, #0095F6, #2563EB); color: #fff; align-self: flex-end; }
      .cosmo-chips { display: flex; gap: 6px; overflow-x: auto; padding: 8px 12px; border-top: 1px solid rgba(255, 255, 255, 0.06); background: #070C18; }
      .cosmo-chip { background: #121E38; border: 1px solid rgba(0, 212, 255, 0.22); color: #00D4FF; font-family: 'JetBrains Mono', monospace; font-size: 10.5px; padding: 5px 10px; border-radius: 999px; white-space: nowrap; cursor: pointer; }
      .cosmo-form { display: flex; border-top: 1px solid rgba(0, 212, 255, 0.22); padding: 10px 12px; gap: 8px; background: #070C18; }
      .cosmo-form input { flex: 1; background: transparent; border: none; color: #F8FAFC; font-size: 13.5px; outline: none; }
    `;
    document.head.appendChild(style);
  }


 
// LOGO GENERATOR (TIGHT SPACING BETWEEN COS-MOS AND EX)
// LOGO GENERATOR (TIGHT 12PX SPACING BETWEEN COS-MOS AND EX)
  function getModernLogoSvg(width, height, uid) {
    return `
      <svg class="cmx-brand-logo" width="${width}" height="${height}" viewBox="0 0 375 66" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="exBlade_${uid}" x1="41" y1="46" x2="91" y2="13" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#00C4F5"/>
            <stop offset="100%" stop-color="#38F2FF"/>
          </linearGradient>
        </defs>

        <!-- Compact Exact Emblem -->
        <g transform="translate(2, 3)">
          <path d="M40 5L41.2 9.8L46 11L41.2 12.2L40 17L38.8 12.2L34 11L38.8 9.8L40 5Z" fill="#CBD5E1"/>
          <path d="M13 20L14 23.5L17.5 24.5L14 25.5L13 29L12 25.5L8.5 24.5L12 23.5L13 20Z" fill="#CBD5E1"/>

          <!-- Back Orbital Arcs -->
          <path d="M23 19C13 15 5 17 4 23" stroke="#00C8F8" stroke-width="2" stroke-linecap="round"/>
          <path d="M37 18C47 13 55 15 55 21" stroke="#E2E8F0" stroke-width="2" stroke-linecap="round"/>

          <!-- Central Delta Spaceplane -->
          <path d="M30 4C27.5 9 27 16 27 34H30V4Z" fill="#FFFFFF"/>
          <path d="M30 4C32.5 9 33 16 33 34H30V4Z" fill="#CBE5F6"/>
          <path d="M27.8 14Q30 11 32.2 14Q30 12.6 27.8 14Z" fill="#080E1C"/>
          <path d="M27 20L21 33V35L27 32V20Z" fill="#FFFFFF"/>
          <path d="M33 20L39 33V35L33 32V20Z" fill="#CBE5F6"/>

          <!-- Front Crossing Orbital Rings -->
          <path d="M4 22C2 28 11 38 26 44C41 50 55 48 55 40" stroke="#00D8FF" stroke-width="2.4" stroke-linecap="round"/>
          <path d="M55 20C57 26 48 37 33 44C18 51 4 49 4 41" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round"/>

          <!-- Planetary Arc & Hex Core -->
          <path d="M8 55Q30 47 52 55Q30 50 8 55Z" fill="#CBE5F6"/>
          <polygon points="30,45 35,48 35,54 30,57 25,54 25,48" fill="#080E1C" stroke="#CBE5F6" stroke-width="1.8"/>
          <circle cx="30" cy="51" r="2" fill="#FFFFFF"/>
        </g>

        <!-- Pure White "COS-MOS" -->
        <text class="cmx-wordmark-main" x="68" y="46" fill="#FFFFFF" font-family="'Orbitron', sans-serif" font-weight="900" font-size="34" letter-spacing="1.4">COS-MOS</text>

        <!-- Cyan "EX" Positioned Directly Next to "COS-MOS" -->
        <g class="cmx-ex-group" transform="translate(268, 0)">
          <path d="M0 27Q0 21.5 6.5 21.5H35V27.2H7.5V40.3H35V46H6.5Q0 46 0 40.5V27Z" fill="#00D8FF"/>
          <rect x="10" y="31.3" width="22" height="5.4" fill="#00D8FF"/>
          <path d="M41 21.5H50.5L82 46H72.5L41 21.5Z" fill="#00C4F5"/>
          <path d="M41 46L80 16.5L91 13L85 21.5L50.5 46H41Z" fill="url(#exBlade_${uid})"/>
        </g>
      </svg>
    `;
  }

  function alignLogoWordmarks() {
    document.querySelectorAll('.cmx-brand-logo').forEach(svg => {
      const mainTxt = svg.querySelector('.cmx-wordmark-main');
      const exGroup = svg.querySelector('.cmx-ex-group');
      if (mainTxt && exGroup && typeof mainTxt.getBBox === 'function') {
        try {
          const box = mainTxt.getBBox();
          if (box.width > 0) {
            const xPos = Math.round(box.x + box.width + 12);
            exGroup.setAttribute('transform', `translate(${xPos}, 0)`);
            svg.setAttribute('viewBox', `0 0 ${xPos + 98} 66`);
          }
        } catch (e) {}
      }
    });
  }

  // 4. RENDER SHARED HEADER + MOBILE HAMBURGER MENU
  function renderSharedHeader() {
    const mount = document.getElementById('cosmosex-header');
    if (!mount) return;
    const currentFile = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();

    const links = [
      { href: 'index.html', label: 'Home' },
      { href: 'news.html', label: 'News from COS-MOS EX' },
      { href: 'academy.html', label: 'Space Academy' },
      { href: 'about.html', label: 'About Us' },
      { href: 'member.html', label: 'Membership Portal', cls: 'nav-portal-pill' },
      { href: 'admin.html', label: 'Admin', cls: 'nav-admin-pill' }
    ];

    mount.innerHTML = `
      <header class="cmx-header">
        <a href="index.html" style="display:flex; align-items:center; text-decoration:none;" aria-label="COS-MOS EX Home">
          ${getModernLogoSvg(296, 52, 'hdr')}
        </a>

        <button class="cmx-burger" id="cmx-burger-btn" aria-label="Toggle Menu" aria-expanded="false">☰</button>

        <nav class="cmx-nav" id="cmx-primary-nav" aria-label="Primary Navigation">
          ${links.map(l => {
            const isActive = currentFile === l.href.toLowerCase();
            const classes = [l.cls || '', isActive && !l.cls ? 'active-page' : ''].filter(Boolean).join(' ');
            return `<a href="${l.href}" class="${classes}">${l.label}</a>`;
          }).join('')}
        </nav>
      </header>
    `;

    const burger = document.getElementById('cmx-burger-btn');
    const nav = document.getElementById('cmx-primary-nav');
    if (burger && nav) {
      burger.addEventListener('click', () => {
        const isOpen = nav.classList.toggle('open');
        burger.setAttribute('aria-expanded', String(isOpen));
        burger.textContent = isOpen ? '✕' : '☰';
      });
    }
  }

  // 5. RENDER SHARED FOOTER + PRIVACY POLICY & TERMS OF USE MODALS
  function renderSharedFooter() {
    const mount = document.getElementById('cosmosex-footer');
    if (!mount) return;

    mount.innerHTML = `
      <footer class="nasa-style-footer">
        <div class="nasa-footer-grid">
          <div>
            ${getModernLogoSvg(240, 40, 'ftr')}
            <h3 class="footer-org-title">Cosmic Orbital Systems – Modular Space Exploration</h3>
            <p class="footer-org-desc">
              COS-MOS EX explores the frontiers of orbital mechanics, modular spaceflight, and space education—building our digital foundation and global crew community from the ground up.
            </p>
            <div style="margin-bottom:10px;">
              <a href="about.html" style="color:#E2E8F0; text-decoration:none; font-size:13.5px;">About COS-MOS EX's Mission</a>
            </div>
            <a href="member.html" class="footer-join-cta">
              <span>Join Us</span>
              <span class="join-circle-arrow">→</span>
            </a>
          </div>

          <div class="footer-col">
            <a href="index.html">Home</a>
            <a href="news.html">News from COS-MOS EX <span class="live-pill-badge">LIVE</span></a>
            <a href="academy.html">Space Academy</a>
            <a href="index.html#missions">Missions</a>
            <a href="index.html#iotd">Image of the Day</a>
          </div>

          <div class="footer-col">
            <a href="https://www.nasa.gov/humans-in-space/" target="_blank" rel="noopener">Humans in Space ↗</a>
            <a href="https://science.nasa.gov/earth/" target="_blank" rel="noopener">Earth Observatory ↗</a>
            <a href="https://science.nasa.gov/solar-system/" target="_blank" rel="noopener">The Solar System ↗</a>
            <a href="https://science.nasa.gov/universe/" target="_blank" rel="noopener">The Universe ↗</a>
            <a href="https://www.spacex.com/launches/" target="_blank" rel="noopener">SpaceX Launches ↗</a>
          </div>

          <div class="footer-col">
            <a href="academy.html#orbital-lab">Orbital Velocity Lab</a>
            <a href="academy.html#curriculum">Learning Resources</a>
            <a href="about.html">About COS-MOS EX</a>
            <a href="member.html">Membership Portal</a>
            <a href="admin.html">Admin Command</a>
          </div>

          <div>
            <div class="follow-heading">Follow COS-MOS EX</div>
            <div class="social-circles">
              <a href="https://youtube.com/@COS-MOSEX" target="_blank" rel="noopener" class="social-circle-btn" title="YouTube @COS-MOSEX">YT</a>
              <a href="https://instagram.com/cosmosex" target="_blank" rel="noopener" class="social-circle-btn" title="Instagram @cosmosex">IG</a>
              <a href="https://facebook.com/cosmosex" target="_blank" rel="noopener" class="social-circle-btn" title="Facebook COS-MOS EX">FB</a>
              <a href="https://x.com/COSMOSEX" target="_blank" rel="noopener" class="social-circle-btn" title="X @COSMOSEX">X</a>
            </div>
            <div style="display:flex; flex-direction:column; gap:8px; font-size:13px; color:#CBD5E1;">
              <button class="footer-legal-link" onclick="openCmxLegal('privacy')">Privacy Policy</button>
              <button class="footer-legal-link" onclick="openCmxLegal('terms')">Terms of Use</button>
              <span style="font-family:'JetBrains Mono', monospace; font-size:12px; color:#00D4FF;">Tel: 0141212913</span>
              <span style="font-family:'JetBrains Mono', monospace; font-size:11px; color:#94A3B8; word-break:break-all;">lucas.nawakan@mpesafoundationacademy.ac.ke</span>
            </div>
          </div>
        </div>

        <div class="footer-bottom-meta">
          <div>&copy; 2026 COS-MOS EX (Cosmic Orbital Systems – Modular Space Exploration). All Rights Reserved.</div>
          <div>Phase 0 Digital Initiative • No Physical Facilities Constructed Yet</div>
        </div>
      </footer>

      <div id="cmx-legal-modal" onclick="if(event.target===this) closeCmxLegal()">
        <div class="cmx-legal-card">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; border-bottom:1px solid rgba(0,212,255,0.25); padding-bottom:10px;">
            <h2 id="cmx-legal-title" style="font-family:'Orbitron', sans-serif; font-size:18px; color:#00D4FF;">Policy</h2>
            <button onclick="closeCmxLegal()" style="background:none; border:none; color:#94A3B8; font-size:24px; cursor:pointer;">&times;</button>
          </div>
          <div id="cmx-legal-body"></div>
        </div>
      </div>
    `;
  }

  window.openCmxLegal = function (type) {
    const modal = document.getElementById('cmx-legal-modal');
    const title = document.getElementById('cmx-legal-title');
    const body = document.getElementById('cmx-legal-body');
    if (!modal) return;

    if (type === 'privacy') {
      title.textContent = 'COS-MOS EX • PRIVACY POLICY';
      body.innerHTML = `
        <p style="margin-bottom:10px;"><strong>Effective Date:</strong> November 2026 (Phase 0 Digital Release)</p>
        <p style="margin-bottom:10px;"><strong>1. Information We Collect:</strong> When you register in the COS-MOS EX Membership Portal, we store your chosen crew name, email address, assigned mission role, and messages/articles you voluntarily publish.</p>
        <p style="margin-bottom:10px;"><strong>2. How Data Is Stored:</strong> Depending on deployment configuration, account and community records are stored in your browser's local storage or synced securely via our encrypted Supabase cloud database. We never sell or rent member data to third parties.</p>
        <p style="margin-bottom:10px;"><strong>3. Third-Party Feeds & AI:</strong> Public space telemetry and imagery are fetched from NASA, SpaceX, and The Space Devs APIs. Messages sent to Cosmo AI are processed solely to generate real-time educational replies.</p>
        <p><strong>4. Data Removal:</strong> You may request account deletion anytime via Admin Command or by emailing <code>lucas.nawakan@mpesafoundationacademy.ac.ke</code>.</p>
      `;
    } else {
      title.textContent = 'COS-MOS EX • TERMS OF USE';
      body.innerHTML = `
        <p style="margin-bottom:10px;"><strong>1. Phase 0 Initiative Notice:</strong> COS-MOS EX (Cosmic Orbital Systems – Modular Space Exploration) is currently in Phase 0 (digital platform, Space Academy education, and community development). No physical launch facilities or flight hardware are currently operated.</p>
        <p style="margin-bottom:10px;"><strong>2. Crew Conduct:</strong> Members posting articles in <em>News from COS-MOS EX</em> or participating in crew channels agree to share respectful, accurate, and non-harmful aerospace and educational content.</p>
        <p style="margin-bottom:10px;"><strong>3. External Attribution:</strong> Official mission imagery and launch schedules remain the property of NASA, SpaceX, and their respective agencies.</p>
        <p><strong>4. Moderation:</strong> COS-MOS EX administrators reserve the right to moderate posts, manage group channels, or suspend accounts that violate community standards.</p>
      `;
    }
    modal.style.display = 'flex';
  };

  window.closeCmxLegal = function () {
    const modal = document.getElementById('cmx-legal-modal');
    if (modal) modal.style.display = 'none';
  };

  // 6. SITE-WIDE LIVE COSMO AI WIDGET
  const COSMO_ADMIN_PIN = '202601';
  const COSMO_SYSTEM_PROMPT = `Role & Identity:
You are Cosmo, the official AI guide and space educator for COS-MOS EX (Cosmic Orbital Systems – Modular Space Exploration). Help visitors navigate COS-MOS EX (index.html, news.html, academy.html, about.html, member.html, admin.html) and answer space, science, coding, and general questions clearly and warmly.
Key Facts:
- COS-MOS EX is currently in Phase 0 (brand-new digital space exploration initiative; no physical buildings or launch hardware yet).
- Official Contact: Tel/WhatsApp 0141212913 | Email: lucas.nawakan@mpesafoundationacademy.ac.ke | YouTube @COS-MOSEX, Instagram @cosmosex, X @COSMOSEX.
- Keep responses concise (2-4 short paragraphs), use bullet points when helpful, and end with a brief follow-up question.`;

  let cosmoChatHistory = [];
  let isCosmoAdminUnlocked = false;

  function renderCosmoWidget() {
    if (document.getElementById('cosmo-launcher')) return;
    const container = document.createElement('div');
    container.innerHTML = `
      <button id="cosmo-launcher" onclick="toggleCosmo()">🛰️ Ask Cosmo AI</button>
      <div id="cosmo-widget">
        <div class="cosmo-hdr">
          <div>
            <strong style="font-family:'Orbitron',sans-serif; font-size:12.5px; color:#00D4FF; letter-spacing:0.04em;">COSMO • LIVE AI GUIDE</strong>
            <div id="cosmo-engine-badge" style="font-family:'JetBrains Mono',monospace; font-size:10px; color:#10B981;">● Live Conversational AI Online</div>
          </div>
          <div style="display:flex; align-items:center; gap:8px;">
            <button id="cosmo-settings-btn" onclick="toggleCosmoSettings()" title="Admin OpenAI Key" style="display:none; background:rgba(0,212,255,0.12); border:1px solid rgba(0,212,255,0.22); color:#00D4FF; border-radius:6px; padding:3px 7px; font-family:'JetBrains Mono',monospace; font-size:10.5px; cursor:pointer;">⚙️ OpenAI</button>
            <button onclick="clearCosmoChat()" title="New Chat" style="background:none; border:none; color:#94A3B8; font-size:14px; cursor:pointer;">↺</button>
            <button onclick="toggleCosmo()" style="background:none; border:none; color:#94A3B8; font-size:20px; cursor:pointer;">&times;</button>
          </div>
        </div>

        <div class="cosmo-settings-drawer" id="cosmo-settings-drawer">
          <div style="color:#00D4FF; font-family:'JetBrains Mono',monospace; font-size:10.5px;">ADMIN OPENAI API CONFIGURATION</div>
          <input type="password" id="cosmo-openai-key" placeholder="sk-proj-... (Paste OpenAI API Key)" />
          <select id="cosmo-openai-model">
            <option value="gpt-4o-mini">Model: gpt-4o-mini (Fast &amp; Smart)</option>
            <option value="gpt-4o">Model: gpt-4o (Full Flagship)</option>
          </select>
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <span style="font-size:10.5px; color:#94A3B8;">Hidden from public visitors.</span>
            <button onclick="saveCosmoApiKey()" style="background:#00D4FF; color:#030712; border:none; border-radius:5px; padding:5px 12px; font-weight:700; cursor:pointer; font-size:11px;">Save Key</button>
          </div>
        </div>

        <div class="cosmo-messages" id="cosmo-messages"></div>
        <div class="cosmo-chips">
          <button class="cosmo-chip" onclick="askCosmoPreset('What is COS-MOS EX?')">What is COS-MOS EX?</button>
          <button class="cosmo-chip" onclick="askCosmoPreset('How do reusable rockets land vertically?')">Rocket landings</button>
          <button class="cosmo-chip" onclick="askCosmoPreset('Explain orbital velocity simply')">Orbital velocity</button>
          <button class="cosmo-chip" onclick="askCosmoPreset('How can I join the crew?')">Join COS-MOS EX</button>
        </div>
        <form class="cosmo-form" onsubmit="handleCosmoSubmit(event)">
          <input type="text" id="cosmo-input" placeholder="Ask Cosmo anything about COS-MOS EX or space..." required />
          <button type="submit" style="background:none; border:none; color:#00D4FF; font-weight:800; cursor:pointer;">Send</button>
        </form>
      </div>
    `;
    document.body.appendChild(container);
    checkCosmoAdminUnlock();
  }

  function checkCosmoAdminUnlock() {
    const params = new URLSearchParams(window.location.search);
    if (params.get('admin') === COSMO_ADMIN_PIN) isCosmoAdminUnlocked = true;
    const btn = document.getElementById('cosmo-settings-btn');
    if (btn) btn.style.display = isCosmoAdminUnlocked ? 'inline-block' : 'none';
    const key = localStorage.getItem('cosmosex_openai_key') || '';
    const model = localStorage.getItem('cosmosex_openai_model') || 'gpt-4o-mini';
    const badge = document.getElementById('cosmo-engine-badge');
    if (badge) {
      badge.textContent = (isCosmoAdminUnlocked && key.startsWith('sk-'))
        ? `● Admin OpenAI Active (${model})`
        : '● Live Conversational AI Online';
    }
  }

  window.toggleCosmoSettings = function () {
    if (!isCosmoAdminUnlocked) return;
    const drawer = document.getElementById('cosmo-settings-drawer');
    const isOpen = drawer.style.display === 'block';
    drawer.style.display = isOpen ? 'none' : 'block';
    if (!isOpen) {
      document.getElementById('cosmo-openai-key').value = localStorage.getItem('cosmosex_openai_key') || '';
      document.getElementById('cosmo-openai-model').value = localStorage.getItem('cosmosex_openai_model') || 'gpt-4o-mini';
    }
  };

  window.saveCosmoApiKey = function () {
    if (!isCosmoAdminUnlocked) return;
    const key = document.getElementById('cosmo-openai-key').value.trim();
    const model = document.getElementById('cosmo-openai-model').value;
    if (key) localStorage.setItem('cosmosex_openai_key', key);
    else localStorage.removeItem('cosmosex_openai_key');
    localStorage.setItem('cosmosex_openai_model', model);
    checkCosmoAdminUnlock();
    document.getElementById('cosmo-settings-drawer').style.display = 'none';
    appendCosmoMsg('bot', key ? `Admin OpenAI API connected using <code>${model}</code>.` : `OpenAI API key cleared.`);
  };

  function formatMarkdownToHtml(text) {
    let safe = text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    safe = safe.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    safe = safe.replace(/`([^`]+)`/g, '<code>$1</code>');
    safe = safe.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');
    const lines = safe.split('\n');
    let html = '', inList = false;
    for (const line of lines) {
      const trimmed = line.trim();
      if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
        if (!inList) { html += '<ul>'; inList = true; }
        html += `<li>${trimmed.slice(2)}</li>`;
      } else {
        if (inList) { html += '</ul>'; inList = false; }
        if (trimmed) html += `<p style="margin-bottom:6px;">${trimmed}</p>`;
      }
    }
    if (inList) html += '</ul>';
    return html || safe;
  }

  window.toggleCosmo = function () {
    const w = document.getElementById('cosmo-widget');
    const isOpen = w.style.display === 'flex';
    w.style.display = isOpen ? 'none' : 'flex';
    checkCosmoAdminUnlock();
    if (!isOpen && !document.getElementById('cosmo-messages').innerHTML.trim()) {
      appendCosmoMsg('bot', `
        <p>Greetings, explorer! I’m <strong>Cosmo</strong>, your live AI guide for <strong>COS-MOS EX</strong>.</p>
        <p style="margin-top:6px;">Ask me anything—astrophysics, rocket engineering, coding, or navigating our site.</p>
        <p style="margin-top:6px;"><em>What would you like to explore first?</em></p>
      `);
    }
  };

  window.clearCosmoChat = function () {
    cosmoChatHistory = [];
    document.getElementById('cosmo-messages').innerHTML = '';
    appendCosmoMsg('bot', `<p>Telemetry reset! Fresh mission channel open. What question is on your radar today?</p>`);
  };

  function appendCosmoMsg(sender, html, id = '') {
    const box = document.getElementById('cosmo-messages');
    const div = document.createElement('div');
    div.className = 'cosmo-msg ' + sender;
    if (id) div.id = id;
    div.innerHTML = html;
    box.appendChild(div);
    box.scrollTop = box.scrollHeight;
    return div;
  }

  function builtInCosmoFallback(q) {
    const text = q.toLowerCase();
    if (text.includes('cos-mos') || text.includes('cosmos') || text.includes('phase 0')) {
      return `<p><strong>COS-MOS EX</strong> stands for <em>Cosmic Orbital Systems – Modular Space Exploration</em>. We are currently in <strong>Phase 0</strong>—building our digital platform, <a href="academy.html">Space Academy</a>, and global crew before constructing physical facilities.</p><p>Would you like to explore our <a href="about.html">4-Phase Roadmap</a> or join the <a href="member.html">Membership Portal</a>?</p>`;
    }
    if (text.includes('join') || text.includes('member') || text.includes('crew')) {
      return `<p>You can join our crew right now via the <a href="member.html">Membership Portal</a>! Choose a mission role (such as Orbital Systems Engineer, Flight Director, or Space Academy Cadet) to publish updates and chat with crew members.</p><p>Need direct support? Call/WhatsApp <strong>0141212913</strong>. Ready to pick your crew role?</p>`;
    }
    if (text.includes('rocket') || text.includes('land') || text.includes('falcon') || text.includes('starship')) {
      return `<p>Reusable orbital boosters like SpaceX's Falcon 9 land vertically using three coordinated systems:</p><ul><li><strong>Cold-gas nitrogen thrusters</strong> to flip the booster orientation in upper atmosphere.</li><li><strong>Hypersonic grid fins</strong> to steer aerodynamically toward the landing pad or drone ship.</li><li><strong>Gimbaled Merlin engines</strong> executing a final supersonic retropropulsion landing burn.</li></ul><p>Want to test orbital speeds in our <a href="academy.html#orbital-lab">Orbital Velocity Lab</a>?</p>`;
    }
    if (text.includes('orbit') || text.includes('velocity')) {
      return `<p>To stay in a circular Low Earth Orbit (around 400 km altitude, like the ISS), a spacecraft must travel horizontally at roughly <strong>7.67 km/s (27,600 km/h)</strong> so its downward gravitational fall matches Earth's curvature.</p><p>You can calculate exact orbital velocities and periods for any altitude in our <a href="academy.html#orbital-lab">Space Academy Orbital Lab</a>!</p>`;
    }
    return `<p>Great question! While my live cloud AI uplink is standing by, you can explore real-time NASA &amp; SpaceX missions on our <a href="index.html">Home Page</a>, read community briefings in <a href="news.html">News from COS-MOS EX</a>, or train in the <a href="academy.html">Space Academy</a>.</p><p>For direct inquiries, reach Mission Support at <strong>0141212913</strong> or <code>lucas.nawakan@mpesafoundationacademy.ac.ke</code>. What section would you like to visit next?</p>`;
  }

  async function fetchLiveCosmoReply(userMessage) {
    cosmoChatHistory.push({ role: 'user', content: userMessage });
    const messagesPayload = [{ role: 'system', content: COSMO_SYSTEM_PROMPT }, ...cosmoChatHistory.slice(-12)];

    const proxyUrl = localStorage.getItem('cosmosex_ai_proxy') || DEFAULT_CONFIG.aiProxyUrl;
    if (proxyUrl) {
      try {
        const res = await fetch(proxyUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ messages: messagesPayload })
        });
        if (res.ok) {
          const data = await res.json();
          const reply = data.reply || data.choices?.[0]?.message?.content?.trim();
          if (reply) {
            cosmoChatHistory.push({ role: 'assistant', content: reply });
            return formatMarkdownToHtml(reply);
          }
        }
      } catch (e) {}
    }

    const openAiKey = localStorage.getItem('cosmosex_openai_key') || '';
    const openAiModel = localStorage.getItem('cosmosex_openai_model') || 'gpt-4o-mini';
    if (openAiKey.startsWith('sk-')) {
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${openAiKey}` },
        body: JSON.stringify({ model: openAiModel, messages: messagesPayload, temperature: 0.7, max_tokens: 550 })
      });
      if (response.ok) {
        const data = await response.json();
        const reply = data.choices?.[0]?.message?.content?.trim();
        if (reply) {
          cosmoChatHistory.push({ role: 'assistant', content: reply });
          return formatMarkdownToHtml(reply);
        }
      }
    }

    const pk = localStorage.getItem('cosmosex_pollinations_pk') || DEFAULT_CONFIG.pollinationsPublishableKey;
    const headers = { 'Content-Type': 'application/json' };
    if (pk) headers['Authorization'] = `Bearer ${pk}`;
    try {
      const fbRes = await fetch('https://gen.pollinations.ai/v1/chat/completions', {
        method: 'POST',
        headers,
        body: JSON.stringify({ model: 'openai', messages: messagesPayload })
      });
      if (fbRes.ok) {
        const fbData = await fbRes.json();
        const fbReply = fbData.choices?.[0]?.message?.content?.trim();
        if (fbReply) {
          cosmoChatHistory.push({ role: 'assistant', content: fbReply });
          return formatMarkdownToHtml(fbReply);
        }
      }
    } catch (e) {}

    const localReply = builtInCosmoFallback(userMessage);
    cosmoChatHistory.push({ role: 'assistant', content: localReply });
    return localReply;
  }

  async function sendToCosmo(text) {
    appendCosmoMsg('user', text.replace(/</g, '&lt;').replace(/>/g, '&gt;'));
    const typingId = 'typing_' + Date.now();
    appendCosmoMsg('bot', `<span style="font-family:'JetBrains Mono',monospace; font-size:11.5px; color:#00D4FF;">🛰️ Cosmo is thinking...</span>`, typingId);
    const replyHtml = await fetchLiveCosmoReply(text);
    const typingEl = document.getElementById(typingId);
    if (typingEl) typingEl.innerHTML = replyHtml;
  }

  window.askCosmoPreset = (text) => sendToCosmo(text);

  window.handleCosmoSubmit = (e) => {
    e.preventDefault();
    const input = document.getElementById('cosmo-input');
    const val = input.value.trim();
    if (!val) return;
    input.value = '';

    if (val.toLowerCase() === '/openai' || val.toLowerCase() === '/admin') {
      const pin = prompt('Enter Admin Security PIN:');
      if (pin === COSMO_ADMIN_PIN) {
        isCosmoAdminUnlocked = true;
        checkCosmoAdminUnlock();
        document.getElementById('cosmo-settings-drawer').style.display = 'block';
        document.getElementById('cosmo-openai-key').value = localStorage.getItem('cosmosex_openai_key') || '';
        document.getElementById('cosmo-openai-model').value = localStorage.getItem('cosmosex_openai_model') || 'gpt-4o-mini';
      }
      return;
    }
    sendToCosmo(val);
  };

  // 7. HYBRID SUPABASE + LOCALSTORAGE CROSS-DEVICE SYNC BRIDGE
  window.CosmoCloud = {
    isConfigured() {
      const url = localStorage.getItem('cosmosex_sb_url') || DEFAULT_CONFIG.supabaseUrl;
      const key = localStorage.getItem('cosmosex_sb_key') || DEFAULT_CONFIG.supabaseAnonKey;
      return Boolean(url && key);
    },
    async pullAll() {
      const url = localStorage.getItem('cosmosex_sb_url') || DEFAULT_CONFIG.supabaseUrl;
      const key = localStorage.getItem('cosmosex_sb_key') || DEFAULT_CONFIG.supabaseAnonKey;
      if (!url || !key) return false;
      const headers = { apikey: key, Authorization: `Bearer ${key}` };
      try {
        const [postsRes, usersRes, chatsRes, settingsRes] = await Promise.all([
          fetch(`${url}/rest/v1/cosmosex_posts?select=*&order=created_at.desc`, { headers }),
          fetch(`${url}/rest/v1/cosmosex_users?select=*`, { headers }),
          fetch(`${url}/rest/v1/cosmosex_chats?select=*`, { headers }),
          fetch(`${url}/rest/v1/cosmosex_settings?select=*`, { headers })
        ]);
        if (postsRes.ok) {
          const rows = await postsRes.json();
          if (Array.isArray(rows)) localStorage.setItem('cosmosex_posts_v5', JSON.stringify(rows));
        }
        if (usersRes.ok) {
          const rows = await usersRes.json();
          if (Array.isArray(rows) && rows.length) localStorage.setItem('cosmosex_users_v5', JSON.stringify(rows));
        }
        if (chatsRes.ok) {
          const rows = await chatsRes.json();
          if (Array.isArray(rows) && rows.length) {
            const chatMap = {};
            rows.forEach(r => { chatMap[r.id] = { title: r.title, isGroup: r.is_group, messages: r.messages || [] }; });
            localStorage.setItem('cosmosex_chats_v5', JSON.stringify(chatMap));
          }
        }
        if (settingsRes.ok) {
          const rows = await settingsRes.json();
          rows.forEach(s => {
            if (s.key === 'banner' && s.value) localStorage.setItem('cosmosex_banner_v5', s.value);
            if (s.key === 'hero_img') {
              if (s.value) localStorage.setItem('cosmosex_custom_hero_img', s.value);
              else localStorage.removeItem('cosmosex_custom_hero_img');
            }
          });
        }
        return true;
      } catch (e) {
        return false;
      }
    },
    async upsertPost(post) {
      const url = localStorage.getItem('cosmosex_sb_url') || DEFAULT_CONFIG.supabaseUrl;
      const key = localStorage.getItem('cosmosex_sb_key') || DEFAULT_CONFIG.supabaseAnonKey;
      if (!url || !key) return;
      await fetch(`${url}/rest/v1/cosmosex_posts`, {
        method: 'POST',
        headers: { apikey: key, Authorization: `Bearer ${key}`, 'Content-Type': 'application/json', Prefer: 'resolution=merge-duplicates' },
        body: JSON.stringify(post)
      }).catch(() => {});
    },
    async deletePost(id) {
      const url = localStorage.getItem('cosmosex_sb_url') || DEFAULT_CONFIG.supabaseUrl;
      const key = localStorage.getItem('cosmosex_sb_key') || DEFAULT_CONFIG.supabaseAnonKey;
      if (!url || !key || !id) return;
      await fetch(`${url}/rest/v1/cosmosex_posts?id=eq.${encodeURIComponent(id)}`, {
        method: 'DELETE',
        headers: { apikey: key, Authorization: `Bearer ${key}` }
      }).catch(() => {});
    },
    async upsertUser(user) {
      const url = localStorage.getItem('cosmosex_sb_url') || DEFAULT_CONFIG.supabaseUrl;
      const key = localStorage.getItem('cosmosex_sb_key') || DEFAULT_CONFIG.supabaseAnonKey;
      if (!url || !key) return;
      await fetch(`${url}/rest/v1/cosmosex_users`, {
        method: 'POST',
        headers: { apikey: key, Authorization: `Bearer ${key}`, 'Content-Type': 'application/json', Prefer: 'resolution=merge-duplicates' },
        body: JSON.stringify(user)
      }).catch(() => {});
    },
    async deleteUser(id) {
      const url = localStorage.getItem('cosmosex_sb_url') || DEFAULT_CONFIG.supabaseUrl;
      const key = localStorage.getItem('cosmosex_sb_key') || DEFAULT_CONFIG.supabaseAnonKey;
      if (!url || !key) return;
      await fetch(`${url}/rest/v1/cosmosex_users?id=eq.${encodeURIComponent(id)}`, {
        method: 'DELETE',
        headers: { apikey: key, Authorization: `Bearer ${key}` }
      }).catch(() => {});
    },
    async upsertChat(id, thread) {
      const url = localStorage.getItem('cosmosex_sb_url') || DEFAULT_CONFIG.supabaseUrl;
      const key = localStorage.getItem('cosmosex_sb_key') || DEFAULT_CONFIG.supabaseAnonKey;
      if (!url || !key) return;
      await fetch(`${url}/rest/v1/cosmosex_chats`, {
        method: 'POST',
        headers: { apikey: key, Authorization: `Bearer ${key}`, 'Content-Type': 'application/json', Prefer: 'resolution=merge-duplicates' },
        body: JSON.stringify({ id, title: thread.title, is_group: Boolean(thread.isGroup), messages: thread.messages })
      }).catch(() => {});
    },
    async saveSetting(settingKey, value) {
      const url = localStorage.getItem('cosmosex_sb_url') || DEFAULT_CONFIG.supabaseUrl;
      const key = localStorage.getItem('cosmosex_sb_key') || DEFAULT_CONFIG.supabaseAnonKey;
      if (!url || !key) return;
      await fetch(`${url}/rest/v1/cosmosex_settings`, {
        method: 'POST',
        headers: { apikey: key, Authorization: `Bearer ${key}`, 'Content-Type': 'application/json', Prefer: 'resolution=merge-duplicates' },
        body: JSON.stringify({ key: settingKey, value })
      }).catch(() => {});
    }
  };

  document.addEventListener('DOMContentLoaded', () => {
    injectSeoAndFavicon();
    injectSharedStyles();
    renderSharedHeader();
    renderSharedFooter();

    renderCosmoWidget();
  });
})();
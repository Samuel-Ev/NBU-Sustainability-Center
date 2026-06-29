// shared.js — NBU Sustainability Centre
// Injects nav and footer into every page

const NAV_HTML = `
<div class="ann-bar">
  <div class="ann-left">
    <svg data-lucide="flag" width="13" height="13"></svg>
    <span>Advancing the frontiers of sustainable futures &nbsp;&mdash;&nbsp; <a href="about.html" class="ann-link">Find out more <svg data-lucide="arrow-right" width="12" height="12" style="display:inline;vertical-align:middle;"></svg></a></span>
  </div>
  <div class="ann-right">
    <div class="ann-social">
      <a href="https://twitter.com/nbu_ng" target="_blank" title="X / Twitter" aria-label="Twitter">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M18.9 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.64h2.039L6.486 3.24H4.298Z"/></svg>
      </a>
      <a href="https://www.facebook.com/nbu.edu.ng" target="_blank" title="Facebook" aria-label="Facebook">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.91h2.54V9.85c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.23.19 2.23.19v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.87h2.78l-.45 2.91h-2.33V22c4.78-.76 8.44-4.92 8.44-9.94Z"/></svg>
      </a>
      <a href="https://instagram.com/nbu_edu" target="_blank" title="Instagram" aria-label="Instagram">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
      </a>
      <a href="https://www.nbu.edu.ng" target="_blank" title="NBU Website" aria-label="Website">
        <svg data-lucide="globe" width="13" height="13"></svg>
      </a>
    </div>
  </div>
</div>

<nav class="navbar" id="navbar">

  <!-- LEFT: Logos -->
  <div class="navbar-left">
    <div class="nav-logos">
      <img src="nbu-logo.webp" alt="Nigerian British University" class="nav-logo-img">
      <div class="logo-divider"></div>
      <img src="images/nbu-sustainability-logo.png" alt="NBU Centre for Sustainability" class="nav-logo-img">
      <div class="logo-divider"></div>
      <img src="prme-logo.svg" alt="PRME — Principles for Responsible Management Education" class="nav-prme-img">
    </div>
  </div>

  <!-- CENTRE: Nav links -->
  <ul class="nav-links-row">
    <li><a href="index.html"      class="nav-link" data-page="home">Home</a></li>
    <li><a href="about.html"      class="nav-link" data-page="about">About</a></li>
    <li class="nav-dropdown-wrap">
      <a href="programmes.html" class="nav-link" data-page="programmes">What We Do ▾</a>
      <ul class="nav-dropdown">
        <li><a href="programmes.html#sdgs"><svg data-lucide="globe-2" width="13" height="13"></svg>SDGs Education &amp; Localisation</a></li>
        <li><a href="programmes.html#grants"><svg data-lucide="coins" width="13" height="13"></svg>Research Grant Management</a></li>
        <li><a href="programmes.html#conferences"><svg data-lucide="presentation" width="13" height="13"></svg>Conferences &amp; Workshops</a></li>
        <li><a href="programmes.html#policy"><svg data-lucide="landmark" width="13" height="13"></svg>Policy Advocacy &amp; Advisory</a></li>
      </ul>
    </li>
    <li><a href="research.html"   class="nav-link" data-page="research">Research</a></li>
    <li class="nav-dropdown-wrap">
      <a href="initiatives.html" class="nav-link" data-page="initiatives">Initiatives ▾</a>
      <ul class="nav-dropdown">
        <li><a href="initiatives.html#summer-camp">Pre-University Summer Camp</a></li>
        <li><a href="initiatives.html#ysli">Young Sustainability Leaders Initiative</a></li>
      </ul>
    </li>
    <li><a href="news.html"    class="nav-link" data-page="news">News</a></li>
    <li><a href="contact.html" class="nav-link" data-page="contact">Contact</a></li>
  </ul>

  <!-- RIGHT: Search + CTA -->
  <div class="navbar-right">
    <button class="nav-search-btn" id="searchToggle" onclick="toggleSearch()" aria-label="Search">
      <svg data-lucide="search" width="17" height="17"></svg>
    </button>
    <a href="contact.html" class="nav-cta">Get Involved</a>
    <div class="hamburger" id="hamburger" onclick="toggleSidebar()" aria-label="Open menu">
      <span></span><span></span><span></span>
    </div>
  </div>


</nav>

<!-- SEARCH PANEL — injected directly after navbar -->
<div class="nav-search-panel" id="searchPanel">
  <div class="nav-search-inner">
    <svg data-lucide="search" width="20" height="20"></svg>
    <input type="text" id="globalSearch" placeholder="Search pages, programmes, research…" autocomplete="off" oninput="handleSearch(this.value)">
    <button class="search-clear-btn" id="searchClear" onclick="clearSearch()" title="Clear">
      <svg data-lucide="x" width="16" height="16"></svg>
    </button>
  </div>
  <div class="nav-search-results" id="searchResults"></div>
  <div class="search-empty" id="searchEmpty">No results found. Try a different keyword.</div>
  <div class="search-hint">Press <kbd>Esc</kbd> to close &nbsp;·&nbsp; Start typing to search</div>
</div>

<div class="sidebar-overlay" id="overlay" onclick="toggleSidebar()"></div>
<div class="sidebar" id="sidebar">

  <!-- DARK HEADER -->
  <div class="sidebar-header">
    <div class="sidebar-header-top">
      <img src="images/nbu-sustainability-logo.png" alt="NBU Centre for Sustainability" class="sidebar-logo">
      <button class="sidebar-close-btn" onclick="toggleSidebar()" aria-label="Close menu">
        <svg data-lucide="x" width="18" height="18"></svg>
      </button>
    </div>
    <div class="sidebar-director">
      <div class="sidebar-director-avatar">
        <img src="images/dr-ekpete-photo.jpeg" alt="Dr. Marshall Ekpete" style="width:100%;height:100%;object-fit:cover;border-radius:50%;">
      </div>
      <div>
        <div class="sidebar-director-name">Dr. Marshall Ekpete</div>
        <div class="sidebar-director-role">Acting Director, NBU Centre for<br>Sustainability, Research &amp; Innovation</div>
      </div>
    </div>
  </div>

  <!-- SCROLLABLE BODY -->
  <div class="sidebar-body">

    <!-- MAIN NAV -->
    <div class="sidebar-heading">Navigation</div>
    <a href="index.html" class="sidebar-link"><svg data-lucide="home" width="15" height="15"></svg>Home</a>
    <a href="about.html" class="sidebar-link"><svg data-lucide="info" width="15" height="15"></svg>About the Centre</a>
    <a href="about.html#vision" class="sidebar-sublink"><svg data-lucide="eye" width="13" height="13"></svg>Vision &amp; Mission</a>
    <a href="about.html#values" class="sidebar-sublink"><svg data-lucide="heart" width="13" height="13"></svg>Core Values</a>
    <a href="about.html#team" class="sidebar-sublink"><svg data-lucide="users" width="13" height="13"></svg>Meet the Team</a>
    <a href="about.html#sdg" class="sidebar-sublink"><svg data-lucide="globe-2" width="13" height="13"></svg>SDG Alignment</a>
    <a href="programmes.html" class="sidebar-link"><svg data-lucide="book-open" width="15" height="15"></svg>What We Do</a>
    <a href="programmes.html#sdgs" class="sidebar-sublink"><svg data-lucide="globe-2" width="13" height="13"></svg>SDGs Education &amp; Localisation</a>
    <a href="programmes.html#grants" class="sidebar-sublink"><svg data-lucide="coins" width="13" height="13"></svg>Research Grant Management</a>
    <a href="programmes.html#conferences" class="sidebar-sublink"><svg data-lucide="presentation" width="13" height="13"></svg>Conferences &amp; Workshops</a>
    <a href="programmes.html#policy" class="sidebar-sublink"><svg data-lucide="landmark" width="13" height="13"></svg>Policy Advocacy &amp; Advisory</a>
    <a href="research.html" class="sidebar-link"><svg data-lucide="microscope" width="15" height="15"></svg>Research &amp; Innovation</a>
    <a href="research.html#grants" class="sidebar-sublink"><svg data-lucide="coins" width="13" height="13"></svg>Research Grants</a>
    <a href="research.html#publications" class="sidebar-sublink"><svg data-lucide="file-text" width="13" height="13"></svg>Publications</a>
    <a href="initiatives.html" class="sidebar-link"><svg data-lucide="star" width="15" height="15"></svg>Initiatives</a>
    <a href="initiatives.html#summer-camp" class="sidebar-sublink"><svg data-lucide="tent" width="13" height="13"></svg>Pre-University Summer Camp</a>
    <a href="initiatives.html#ysli" class="sidebar-sublink"><svg data-lucide="sprout" width="13" height="13"></svg>Young Sustainability Leaders (YSLI)</a>
    <a href="news.html" class="sidebar-link"><svg data-lucide="newspaper" width="15" height="15"></svg>News &amp; Events</a>
    <a href="contact.html" class="sidebar-link"><svg data-lucide="mail" width="15" height="15"></svg>Contact Us</a>

    <!-- UPCOMING EVENT -->
    <div class="sidebar-heading">Upcoming Event</div>
    <div class="sidebar-event">
      <div class="sidebar-event-date"><svg data-lucide="calendar" width="12" height="12"></svg>15 Sept 2026</div>
      <div class="sidebar-event-name">NBU International Sustainability Conference 2026</div>
      <a href="news.html#events" class="sidebar-event-link">View details <svg data-lucide="arrow-right" width="12" height="12"></svg></a>
    </div>

    <!-- QUICK LINKS -->
    <div class="sidebar-heading">Quick Links</div>
    <a href="news.html#subscribe" class="sidebar-link"><svg data-lucide="send" width="15" height="15"></svg>Subscribe to Newsletter</a>
    <a href="contact.html#partner" class="sidebar-link"><svg data-lucide="handshake" width="15" height="15"></svg>Partner With Us</a>
    <a href="research.html#publications" class="sidebar-link"><svg data-lucide="file-text" width="15" height="15"></svg>Publications &amp; Reports</a>
    <a href="https://www.nbu.edu.ng" target="_blank" class="sidebar-link"><svg data-lucide="external-link" width="15" height="15"></svg>NBU Main Website</a>

    <!-- CONTACT -->
    <div class="sidebar-heading">Get in Touch</div>
    <div class="sidebar-contact-item">
      <svg data-lucide="map-pin" width="15" height="15"></svg>
      <span>Km 10 Port Harcourt/Aba Express Way, Asa, Abia State, Nigeria</span>
    </div>
    <div class="sidebar-contact-item">
      <svg data-lucide="phone" width="15" height="15"></svg>
      <a href="tel:+2348065046000">+234 806 504 6000</a>
    </div>
    <div class="sidebar-contact-item">
      <svg data-lucide="mail" width="15" height="15"></svg>
      <a href="mailto:info@nbu.edu.ng">info@nbu.edu.ng</a>
    </div>

    <!-- SOCIAL -->
    <div class="sidebar-heading">Follow Us</div>
    <div class="sidebar-socials">
      <a href="https://twitter.com/nbu_ng" target="_blank" aria-label="Twitter"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M18.9 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.64h2.039L6.486 3.24H4.298Z"/></svg></a>
      <a href="https://facebook.com/nbu.edu.ng" target="_blank" aria-label="Facebook"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.91h2.54V9.85c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.23.19 2.23.19v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.87h2.78l-.45 2.91h-2.33V22c4.78-.76 8.44-4.92 8.44-9.94Z"/></svg></a>
      <a href="https://instagram.com/nbu_edu" target="_blank" aria-label="Instagram"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg></a>
      <a href="https://tiktok.com/@nbu.edu" target="_blank" aria-label="TikTok"><svg data-lucide="music-2" width="16" height="16"></svg></a>
      <a href="https://www.nbu.edu.ng" target="_blank" aria-label="Website"><svg data-lucide="globe" width="16" height="16"></svg></a>
    </div>

  </div><!-- end .sidebar-body -->

  <!-- STICKY FOOTER CTAs -->
  <div class="sidebar-footer">
    <a href="programmes.html" class="sidebar-cta-primary">
      <svg data-lucide="graduation-cap" width="15" height="15"></svg>Apply to a Programme
    </a>
    <a href="contact.html" class="sidebar-cta-secondary">
      <svg data-lucide="mail" width="15" height="15"></svg>Contact
    </a>
  </div>

</div>
`;

const FOOTER_HTML = `
<div class="green-line"></div>
<footer>
  <div class="footer-grid">
    <div>
      <img src="images/nbu-sustainability-logo.png" alt="NBU Centre for Sustainability" class="footer-nbu-logo" style="height:60px;width:auto;margin-bottom:12px;">
      <div class="footer-brand-name">NBU Centre for Sustainability,<br>Research &amp; Innovation</div>
      <div class="footer-brand-tagline">...advancing the frontiers of sustainable futures</div>
      <div class="footer-brand-text">Nigerian British University &middot; Km 10 Port Harcourt/Aba Express Way, Asa, Abia State, Nigeria</div>
      <img src="prme-logo.svg" alt="PRME" class="footer-prme">
      <div class="footer-social">
        <a href="https://twitter.com/nbu_ng" target="_blank" aria-label="Twitter"><svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M18.9 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.64h2.039L6.486 3.24H4.298Z"/></svg></a>
        <a href="https://facebook.com/nbu.edu.ng" target="_blank" aria-label="Facebook"><svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.91h2.54V9.85c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.23.19 2.23.19v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.87h2.78l-.45 2.91h-2.33V22c4.78-.76 8.44-4.92 8.44-9.94Z"/></svg></a>
        <a href="https://instagram.com/nbu_edu" target="_blank" aria-label="Instagram"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg></a>
        <a href="https://www.nbu.edu.ng" target="_blank" aria-label="Website"><svg data-lucide="globe" width="15" height="15"></svg></a>
      </div>
    </div>
    <div class="footer-col">
      <h4>Explore</h4>
      <ul>
        <li><a href="about.html"><svg data-lucide="chevron-right" width="12" height="12"></svg>About</a></li>
        <li><a href="programmes.html"><svg data-lucide="chevron-right" width="12" height="12"></svg>What We Do</a></li>
        <li><a href="research.html"><svg data-lucide="chevron-right" width="12" height="12"></svg>Research</a></li>
        <li><a href="news.html"><svg data-lucide="chevron-right" width="12" height="12"></svg>News &amp; Events</a></li>
        <li><a href="contact.html"><svg data-lucide="chevron-right" width="12" height="12"></svg>Contact</a></li>
      </ul>
    </div>
    <div class="footer-col">
      <h4>Resources</h4>
      <ul>
        <li><a href="#"><svg data-lucide="chevron-right" width="12" height="12"></svg>Annual Reports</a></li>
        <li><a href="research.html#publications"><svg data-lucide="chevron-right" width="12" height="12"></svg>Publications</a></li>
        <li><a href="news.html#events"><svg data-lucide="chevron-right" width="12" height="12"></svg>Events Calendar</a></li>
        <li><a href="news.html#subscribe"><svg data-lucide="chevron-right" width="12" height="12"></svg>Newsletter</a></li>
        <li><a href="https://www.nbu.edu.ng" target="_blank"><svg data-lucide="chevron-right" width="12" height="12"></svg>NBU Main Site</a></li>
      </ul>
    </div>
    <div class="footer-col">
      <h4>Contact</h4>
      <ul>
        <li><a href="#"><svg data-lucide="map-pin" width="12" height="12"></svg>Km 10 PH/Aba Expressway, Asa, Abia State</a></li>
        <li><a href="mailto:info@nbu.edu.ng"><svg data-lucide="mail" width="12" height="12"></svg>info@nbu.edu.ng</a></li>
        <li><a href="tel:+2348065046000"><svg data-lucide="phone" width="12" height="12"></svg>+234 806 504 6000</a></li>
        <li><a href="https://www.nbu.edu.ng" target="_blank"><svg data-lucide="globe" width="12" height="12"></svg>www.nbu.edu.ng</a></li>
      </ul>
    </div>
  </div>
  <div class="footer-bottom">
    <span>&copy; 2026 NBU Centre for Sustainability, Research &amp; Innovation. All rights reserved.</span>
    <span><a href="https://www.nbu.edu.ng" target="_blank">Nigerian British University</a></span>
  </div>
</footer>
`;

function initShared(activePage) {
  const navEl = document.getElementById('nav-placeholder');
  if (navEl) navEl.innerHTML = NAV_HTML;

  const footerEl = document.getElementById('footer-placeholder');
  if (footerEl) footerEl.innerHTML = FOOTER_HTML;

  // Active nav link
  document.querySelectorAll('.nav-link[data-page]').forEach(link => {
    if (link.getAttribute('data-page') === activePage) link.classList.add('active');
  });

  // Active sidebar link — highlight current page
  document.querySelectorAll('.sidebar-link, .sidebar-sublink').forEach(link => {
    const href = link.getAttribute('href');
    if (!href) return;
    const page = href.split('#')[0];
    const currentFile = location.pathname.split('/').pop() || 'index.html';
    if (page === currentFile || (currentFile === '' && page === 'index.html')) {
      link.classList.add('active');
    }
  });

  // Close sidebar when any sidebar link is clicked
  document.querySelectorAll('.sidebar-link, .sidebar-sublink, .sidebar-cta-primary, .sidebar-cta-secondary').forEach(link => {
    link.addEventListener('click', () => {
      document.getElementById('sidebar').classList.remove('open');
      document.getElementById('overlay').classList.remove('open');
      const hamburger = document.getElementById('hamburger');
      if (hamburger) hamburger.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // Close sidebar on Esc
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      const sidebar = document.getElementById('sidebar');
      if (sidebar && sidebar.classList.contains('open')) {
        toggleSidebar();
        return;
      }
      closeSearch();
    }
  });

  // ── Initialise Lucide icons LAST — after ALL HTML is in the DOM
  const initIcons = () => {
    if (typeof lucide !== 'undefined') lucide.createIcons();
  };
  initIcons();
  setTimeout(initIcons, 100);
  setTimeout(initIcons, 400);

  // ── NAVBAR SCROLL + BODY PADDING ──
  // Dynamically set body padding so content starts right under the nav
  const navbar = document.getElementById('navbar');
  const annBar = document.querySelector('.ann-bar');

  const updateLayout = () => {
    if (!navbar) return;
    const annH = annBar ? annBar.offsetHeight : 0;
    const navTop = parseInt(navbar.style.top) || 16;
    const navH = navbar.offsetHeight;
    // Content starts immediately after nav: annBar + navTop + navH + small gap
    const scrolled = window.scrollY > 60;
    navbar.classList.toggle('scrolled', scrolled);

    if (!scrolled) {
      const topOffset = annH > 0 ? annH + 8 : 16;
      navbar.style.top = topOffset + 'px';
      document.body.style.paddingTop = (annH + topOffset + navH + 6) + 'px';
    } else {
      navbar.style.top = '10px';
      document.body.style.paddingTop = (10 + navH + 6) + 'px';
    }

    // Adjust search panel position to always sit just below navbar
    const panel = document.getElementById('searchPanel');
    if (panel) {
      const navRect = navbar.getBoundingClientRect();
      panel.style.top = (navRect.bottom + 8) + 'px';
    }
  };

  window.addEventListener('scroll', updateLayout, { passive: true });
  window.addEventListener('resize', updateLayout);
  // Run after fonts/images settle
  updateLayout();
  setTimeout(updateLayout, 200);
}

// ── SEARCH DATA ── all pages and sections indexed
const SEARCH_INDEX = [
  { title: 'Home', desc: 'NBU Centre for Sustainability homepage', url: 'index.html', icon: 'home' },
  { title: 'About the Centre', desc: 'Our story, vision, mission and values', url: 'about.html', icon: 'info' },
  { title: 'Vision & Mission', desc: 'What drives us — sustainability and impact', url: 'about.html#vision', icon: 'eye' },
  { title: 'Core Values', desc: 'Integrity, innovation, collaboration and impact', url: 'about.html#values', icon: 'heart' },
  { title: 'Meet the Team', desc: 'Dr Marshall Ekpete and the Centre leadership', url: 'about.html#team', icon: 'users' },
  { title: 'SDG Alignment', desc: 'Our commitment to the UN Sustainable Development Goals', url: 'about.html#sdg', icon: 'globe-2' },
  { title: 'What We Do', desc: 'How we translate sustainability commitments into action', url: 'programmes.html', icon: 'book-open' },
  { title: 'SDGs Education & Localisation', desc: 'Translating global SDG imperatives into local grassroots action', url: 'programmes.html#sdgs', icon: 'globe-2' },
  { title: 'Research Grant Management', desc: 'Securing and stewarding high-stakes research funding', url: 'programmes.html#grants', icon: 'coins' },
  { title: 'Conferences & Workshops', desc: 'High-impact knowledge-sharing events on sustainability', url: 'programmes.html#conferences', icon: 'presentation' },
  { title: 'Policy Advocacy & Advisory', desc: 'Evidence-based advisory for public and corporate entities', url: 'programmes.html#policy', icon: 'landmark' },
  { title: 'Research', desc: 'Transdisciplinary research and innovation', url: 'research.html', icon: 'microscope' },
  { title: 'Research Grants', desc: 'Funding opportunities and grant management', url: 'research.html#grants', icon: 'coins' },
  { title: 'Publications', desc: 'Reports, papers and academic publications', url: 'research.html#publications', icon: 'file-text' },
  { title: 'Initiatives', desc: 'Summer camp, YSLI and other flagship initiatives', url: 'initiatives.html', icon: 'star' },
  { title: 'Pre-University Summer Camp', desc: 'Empowering the next generation of sustainability leaders', url: 'initiatives.html#summer-camp', icon: 'tent' },
  { title: 'Young Sustainability Leaders Initiative', desc: 'YSLI — building youth leadership capacity', url: 'initiatives.html#ysli', icon: 'sprout' },
  { title: 'News & Events', desc: 'Latest news, events and announcements', url: 'news.html', icon: 'newspaper' },
  { title: 'NBU International Sustainability Conference', desc: 'Annual flagship conference 2026', url: 'news.html#events', icon: 'calendar' },
  { title: 'Contact Us', desc: 'Get in touch with the Centre team', url: 'contact.html', icon: 'mail' },
  { title: 'Partner With Us', desc: 'Collaboration, research and funding partnerships', url: 'contact.html#partner', icon: 'handshake' },
  { title: 'Dr Marshall Ekpete', desc: 'Acting Director, NBU Centre for Sustainability', url: 'about.html#team', icon: 'user' },
  { title: 'Subscribe to Newsletter', desc: 'Stay updated with our latest work', url: 'news.html#subscribe', icon: 'send' },
];

function toggleSearch() {
  const panel = document.getElementById('searchPanel');
  const btn = document.getElementById('searchToggle');
  const input = document.getElementById('globalSearch');
  const isOpen = panel.classList.toggle('open');
  btn.classList.toggle('active', isOpen);
  if (isOpen) {
    setTimeout(() => input.focus(), 80);
    renderSearchResults(''); // show all on open
  } else {
    clearSearch();
  }
}

function clearSearch() {
  const input = document.getElementById('globalSearch');
  const clear = document.getElementById('searchClear');
  input.value = '';
  clear.classList.remove('visible');
  renderSearchResults('');
  input.focus();
}

function handleSearch(q) {
  const clear = document.getElementById('searchClear');
  clear.classList.toggle('visible', q.length > 0);
  renderSearchResults(q.trim());
}

function renderSearchResults(q) {
  const container = document.getElementById('searchResults');
  const empty = document.getElementById('searchEmpty');
  const lower = q.toLowerCase();

  const matches = q.length === 0
    ? SEARCH_INDEX.slice(0, 6) // show top 6 items when no query
    : SEARCH_INDEX.filter(item =>
        item.title.toLowerCase().includes(lower) ||
        item.desc.toLowerCase().includes(lower)
      ).slice(0, 8);

  empty.classList.toggle('visible', q.length > 0 && matches.length === 0);
  container.innerHTML = matches.map(item => `
    <a href="${item.url}" class="search-result-item" onclick="closeSearch()">
      <div class="search-result-icon">
        <svg data-lucide="${item.icon}" width="16" height="16"></svg>
      </div>
      <div class="search-result-text">
        <strong>${highlight(item.title, q)}</strong>
        <span>${highlight(item.desc, q)}</span>
      </div>
    </a>
  `).join('');

  if (typeof lucide !== 'undefined') lucide.createIcons();
}

function highlight(text, q) {
  if (!q) return text;
  const rx = new RegExp(`(${q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
  return text.replace(rx, '<mark style="background:rgba(224,0,0,0.12);color:var(--red);border-radius:2px;padding:0 2px;">$1</mark>');
}

function closeSearch() {
  document.getElementById('searchPanel').classList.remove('open');
  document.getElementById('searchToggle').classList.remove('active');
}

// Close search on click outside
document.addEventListener('click', e => {
  const panel = document.getElementById('searchPanel');
  const btn = document.getElementById('searchToggle');
  if (panel && !panel.contains(e.target) && !btn.contains(e.target)) {
    closeSearch();
  }
});

function toggleSidebar() {
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('overlay');
  const hamburger = document.getElementById('hamburger');
  const isOpen = sidebar.classList.toggle('open');
  overlay.classList.toggle('open', isOpen);
  if (hamburger) hamburger.classList.toggle('open', isOpen);
  // Prevent body scroll when sidebar is open
  document.body.style.overflow = isOpen ? 'hidden' : '';
}
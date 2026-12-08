/* ==========================================================================
   Synexis Technologies — Main Script
   ========================================================================== */

// ============================================================================
// DATA (from Python source files)
// ============================================================================

const SERVICES = [
  { key: 'web', name: 'Web Development', desc: 'Responsive, secure websites built with modern technologies for performance, user experience and scale.', icon: 'web' },
  { key: 'marketing', name: 'Digital Marketing', desc: 'Data-driven, multi-channel campaigns that raise your online presence and return on investment.', icon: 'marketing' },
  { key: 'social', name: 'Social Media Marketing', desc: 'Content and campaigns that build brand loyalty, engagement and conversions.', icon: 'social' },
  { key: 'paid', name: 'Performance Marketing', desc: 'Google Ads and paid campaigns planned around a goal, tracked down to the enquiry.', icon: 'paid' },
  { key: 'app', name: 'App Development', desc: 'Mobile and web applications, from first concept to launch and support.', icon: 'app' }
];

const SERVICE_DETAILS = {
  'Web Development': {
    label: 'Build',
    heading: 'Build a website in weeks, made to turn visitors into enquiries',
    text: 'Fast, secure, mobile-friendly websites designed around your customers and built to grow with you.',
    checks: [
      'Business, ecommerce and WordPress websites',
      'UI and UX design for every screen size',
      'Speed, security and search basics built in'
    ],
    panelTitle: 'Websites',
    sidebar: ['All', 'Business', 'Ecommerce', 'Landing', 'Education'],
    chips: ['Clinic', 'Travel', 'Food', 'Logistics'],
    cards: [
      { img: 'w-clinic', name: 'Doon Smile Clinic', tag: 'BUSINESS' },
      { img: 'w-shop', name: 'Loomline Store', tag: 'ECOMMERCE' },
      { img: 'w-edu', name: 'BrightPath Academy', tag: 'EDUCATION' },
      { img: 'w-stay', name: 'Himalaya Stays', tag: 'TRAVEL' },
      { img: 'w-food', name: 'Kumaon Kitchen', tag: 'FOOD' },
      { img: 'w-logi', name: 'RouteWise Logistics', tag: 'LOGISTICS' }
    ]
  },
  'Digital Marketing': {
    label: 'Grow',
    heading: 'Be found online, with a plan behind every channel',
    text: 'Search, content, email and ads working together, planned around your goal and reported in plain language.',
    checks: [
      'Local and technical SEO with Google Business Profile',
      'Content that answers what customers ask',
      'Monthly reports on traffic, leads and ROI'
    ],
    panelTitle: 'Marketing',
    sidebar: ['All', 'Search', 'Content', 'Email', 'Reporting'],
    chips: ['Local', 'B2B', 'Ecommerce'],
    cards: [
      { img: 'r-seo', name: 'Found on page one', tag: 'SEO' },
      { img: 'r-launch', name: 'Launch campaign', tag: 'CONTENT' },
      { img: 'w-clinic', name: 'Doon Smile Clinic', tag: 'LOCAL' },
      { img: 'r-ads', name: 'Ads that pay back', tag: 'ADS' },
      { img: 'w-stay', name: 'Himalaya Stays', tag: 'TRAVEL' },
      { img: 'r-social', name: 'Content that gets shared', tag: 'SOCIAL' }
    ]
  },
  'Social Media Marketing': {
    label: 'Engage',
    heading: 'Content people stop scrolling for, and share',
    text: 'Posts, reels and stories on a steady calendar, built to grow loyal followers and real conversations.',
    checks: [
      'Monthly content calendar and designed creatives',
      'Short-form reels and video edits',
      'Community replies and engagement tracking'
    ],
    panelTitle: 'Social',
    sidebar: ['All', 'Reels', 'Posts', 'Stories', 'Campaigns'],
    chips: ['Instagram', 'Facebook', 'LinkedIn'],
    cards: [
      { img: 'r-social', name: 'Content that gets shared', tag: 'REEL' },
      { img: 'r-launch', name: 'Your website is live', tag: 'REEL' },
      { img: 'r-seo', name: 'Found on page one', tag: 'REEL' },
      { img: 'r-ads', name: 'Ads that pay back', tag: 'REEL' },
      { img: 'w-food', name: 'Kumaon Kitchen', tag: 'POST' },
      { img: 'w-shop', name: 'Loomline Store', tag: 'CAMPAIGN' }
    ]
  },
  'Performance Marketing': {
    label: 'Convert',
    heading: 'Ads that pay back, tracked down to the enquiry',
    text: 'Google and Meta ad campaigns planned around a goal and a budget, with conversion tracking from click to lead.',
    checks: [
      'Google Ads and Meta ads built around your goal',
      'Conversion tracking and landing pages',
      'Weekly optimisation and clear cost per lead'
    ],
    panelTitle: 'Campaigns',
    sidebar: ['All', 'Search ads', 'Social ads', 'Retargeting', 'Reports'],
    chips: ['Leads', 'Sales', 'Calls'],
    cards: [
      { img: 'r-ads', name: 'Ads that pay back', tag: 'ADS' },
      { img: 'w-shop', name: 'Loomline Store', tag: 'SHOPPING' },
      { img: 'w-clinic', name: 'Doon Smile Clinic', tag: 'LEADS' },
      { img: 'r-launch', name: 'Launch campaign', tag: 'AWARENESS' },
      { img: 'w-edu', name: 'BrightPath Academy', tag: 'ADMISSIONS' },
      { img: 'w-logi', name: 'RouteWise Logistics', tag: 'B2B' }
    ]
  },
  'App Development': {
    label: 'Launch',
    heading: 'Put your idea in your customers\' hands',
    text: 'Mobile and web applications, from first concept and design through launch and ongoing support.',
    checks: [
      'Android, iOS and web applications',
      'Booking, tracking, ordering and dashboards',
      'Scope first, then design, build and support'
    ],
    panelTitle: 'Apps',
    sidebar: ['All', 'Booking', 'Tracking', 'Ordering', 'Wellness'],
    chips: ['Mobile', 'Web app', 'Dashboard'],
    cards: [
      { img: 'a-orders', name: 'Order tracker', tag: 'DELIVERY' },
      { img: 'a-clinic', name: 'Clinic booking', tag: 'BOOKING' },
      { img: 'a-fleet', name: 'Fleet live', tag: 'TRACKING' },
      { img: 'a-fit', name: 'Daily habits', tag: 'WELLNESS' },
      { img: 'w-logi', name: 'RouteWise Logistics', tag: 'DASHBOARD' },
      { img: 'w-clinic', name: 'Doon Smile Clinic', tag: 'PORTAL' }
    ]
  }
};

const REELS = [
  { img: 'r-launch', title: 'Your website is live', cat: 'Launch reel' },
  { img: 'r-seo', title: 'Found on page one', cat: 'SEO reel' },
  { img: 'r-ads', title: 'Ads that pay back', cat: 'Ads reel' },
  { img: 'r-social', title: 'Content that gets shared', cat: 'Social reel' }
];

const WEBS = [
  { img: 'w-clinic', title: 'Doon Smile Clinic', cat: 'Clinic website' },
  { img: 'w-stay', title: 'Himalaya Stays', cat: 'Travel and stays' },
  { img: 'w-food', title: 'Kumaon Kitchen', cat: 'Restaurant ordering' },
  { img: 'w-logi', title: 'RouteWise Logistics', cat: 'Logistics company' },
  { img: 'w-shop', title: 'Loomline Store', cat: 'Ecommerce store' },
  { img: 'w-edu', title: 'BrightPath Academy', cat: 'School website' }
];

const APPS = [
  { img: 'a-orders', title: 'Order tracker', cat: 'Delivery app' },
  { img: 'a-clinic', title: 'Clinic booking', cat: 'Appointments app' },
  { img: 'a-fleet', title: 'Fleet live', cat: 'Fleet tracking app' },
  { img: 'a-fit', title: 'Daily habits', cat: 'Wellness app' }
];

const INDUSTRIES = [
  {
    name: 'Startups',
    desc: 'Launch fast with a clean website, a clear brand and your first campaigns.',
    points: ['Landing page and website', 'Social presence from day one', 'Google Business Profile']
  },
  {
    name: 'Local businesses',
    desc: 'Be the first name people see when they search nearby.',
    points: ['Local SEO', 'Google Ads for your area', 'Reviews and reporting']
  },
  {
    name: 'Ecommerce',
    desc: 'Stores that load fast, look good on phones and turn browsers into buyers.',
    points: ['Store design and build', 'Product and search ads', 'Conversion improvements']
  },
  {
    name: 'Enterprises',
    desc: 'Scalable web applications and multi-channel campaigns with clear reporting.',
    points: ['Custom web applications', 'Multi-channel campaigns', 'Analytics and ROI reports']
  }
];

const WHY = [
  { title: 'Customised strategies', desc: 'No one-size-fits-all. Every solution is tailored to your business goals.' },
  { title: 'A results-driven approach', desc: 'We focus on measurable outcomes: leads and sales that grow your business.' },
  { title: 'Transparent communication', desc: 'Clear, regular updates and honest insights throughout the project.' },
  { title: 'Cutting-edge tools', desc: 'Current technologies and platforms to give you a competitive edge.' }
];

const JOURNEY_STEPS = [
  {
    num: '01',
    title: 'Understand',
    desc: 'Every project starts with a conversation about your business, your customers and what you want the website or campaign to achieve.',
    points: [
      { heading: 'What we do', text: 'Ask about your business, your audience and your goals.' },
      { heading: 'What helps from you', text: 'Examples you like, your current marketing, and who you most want to reach.' },
      { heading: 'What you get', text: 'A clear, shared understanding of the goal before design or build begins.' }
    ]
  },
  {
    num: '02',
    title: 'Review',
    desc: 'If you already have a website, we look at what works and what needs improvement before changing anything.',
    points: [
      { heading: 'What we look at', text: 'Layout, mobile experience, speed, search basics and how easy it is to contact you.' },
      { heading: 'What helps from you', text: 'A link to your current site, and any analytics you already have.' },
      { heading: 'What you get', text: 'A clear picture of what to keep, what to fix and what to rebuild.' }
    ]
  },
  {
    num: '03',
    title: 'Design',
    desc: 'UI and UX design for a modern layout that works on every device.',
    points: [
      { heading: 'What we do', text: 'Shape the layout and the visitor journey around your business.' },
      { heading: 'What helps from you', text: 'Your logo, colours and content, and feedback on the direction.' },
      { heading: 'What you get', text: 'A design you can react to before development begins.' }
    ]
  },
  {
    num: '04',
    title: 'Develop',
    desc: 'Frontend and backend development, with page speed and search basics built in from the start.',
    points: [
      { heading: 'What we do', text: 'Clean code, mobile-responsive pages, proper meta tags and speed optimisation.' },
      { heading: 'Security', text: 'SSL certificates and secure coding practices.' },
      { heading: 'What you get', text: 'A working website whose pages adapt to phones, tablets and desktops.' }
    ]
  },
  {
    num: '05',
    title: 'Support',
    desc: 'Updates, monitoring and maintenance, if you want us to look after the site.',
    points: [
      { heading: 'What can be included', text: 'Regular updates, ongoing monitoring, security audits and uptime tracking.' },
      { heading: 'Your choice', text: 'Look after the site yourself, or have us do it.' },
      { heading: 'Hosting', text: 'Ask us about hosting plans.' }
    ]
  },
  {
    num: '06',
    title: 'Grow',
    desc: 'SEO, social media and paid campaigns with regular reporting, to bring more of the right people to your business.',
    points: [
      { heading: 'Search', text: 'SEO, including local SEO and Google Business Profile.' },
      { heading: 'Social and paid', text: 'Social media marketing and Google Ads.' },
      { heading: 'Reporting', text: 'Traffic, rankings, leads, conversions and ROI, reported regularly.' }
    ]
  }
];

const ABOUT_WHY = [
  { title: 'Customised strategies', desc: 'No one-size-fits-all. Every solution is tailored to your business goals.' },
  { title: 'A results-driven approach', desc: 'We focus on measurable outcomes: leads and sales that grow your business.' },
  { title: 'Transparent communication', desc: 'Clear, regular updates and honest insights throughout the project.' },
  { title: 'Cutting-edge tools', desc: 'Current technologies and platforms to give your business a competitive edge.' }
];

const CTA_IMAGES = ['w-clinic', 'a-orders', 'w-shop', 'r-launch'];

// ============================================================================
// UTILITIES
// ============================================================================

const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

function createEl(tag, attrs = {}, children = []) {
  const el = document.createElement(tag);
  Object.entries(attrs).forEach(([k, v]) => {
    if (k === 'class') el.className = v;
    else if (k === 'html') el.innerHTML = v;
    else if (k.startsWith('on')) el.addEventListener(k.slice(2).toLowerCase(), v);
    else if (k === 'data') Object.entries(v).forEach(([dk, dv]) => el.dataset[dk] = dv);
    else el.setAttribute(k, v);
  });
  children.forEach(c => {
    if (typeof c === 'string') el.appendChild(document.createTextNode(c));
    else if (c instanceof Node) el.appendChild(c);
  });
  return el;
}

function imgPath(key) {
  return `assets/img/showcase/${key}.webp`;
}

// ============================================================================
// THEME TOGGLE
// ============================================================================

function initTheme() {
  const saved = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const isDark = saved ? saved === 'dark' : prefersDark;
  document.documentElement.classList.toggle('dark', !isDark);
  // We use dark as default, so 'dark' class means light mode
  // Actually let's keep it simple: no theme toggle, always dark
}

// ============================================================================
// MOBILE NAVIGATION
// ============================================================================

function initMobileNav() {
  const hamburger = $('#navHamburger');
  const mobileLinks = $('#navLinks');
  if (!hamburger || !mobileLinks) return;

  hamburger.addEventListener('click', () => {
    const expanded = hamburger.getAttribute('aria-expanded') === 'true';
    hamburger.setAttribute('aria-expanded', !expanded);
    mobileLinks.hidden = expanded;
    mobileLinks.setAttribute('aria-hidden', expanded);
    document.body.style.overflow = expanded ? '' : 'hidden';
  });

  $$('.nav-link-mobile', mobileLinks).forEach(link => {
    link.addEventListener('click', () => {
      hamburger.setAttribute('aria-expanded', 'false');
      mobileLinks.hidden = true;
      mobileLinks.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    });
  });

  // Close on escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !mobileLinks.hidden) {
      hamburger.setAttribute('aria-expanded', 'false');
      mobileLinks.hidden = true;
      mobileLinks.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }
  });
}

// ============================================================================
// SCROLL REVEAL ANIMATIONS
// ============================================================================

function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  $$('[data-animate]').forEach(el => observer.observe(el));
}

// ============================================================================
// HERO TABS
// ============================================================================

function initHeroTabs() {
  const tabs = $$('.hero-tab');
  const views = $$('.view');
  if (!tabs.length) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;
      tabs.forEach(t => {
        t.classList.toggle('active', t === tab);
        t.setAttribute('aria-selected', t === tab);
      });
      views.forEach(v => {
        const isTarget = v.id === `panel-${target}`;
        v.classList.toggle('active', isTarget);
        v.hidden = !isTarget;
        v.setAttribute('aria-hidden', !isTarget);
      });
    });

    tab.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        tab.click();
      }
    });
  });
}

// ============================================================================
// SERVICES RENDERING
// ============================================================================

function renderServices() {
  const container = $('#servicesList');
  if (!container) return;

  container.innerHTML = SERVICES.map((svc, i) => {
    const detail = SERVICE_DETAILS[svc.name];
    if (!detail) return '';

    const checks = detail.checks.map(c =>
      `<li><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M7.5 12.5l3 3 6-7" stroke-linecap="round" stroke-linejoin="round"/></svg><span>${c}</span></li>`
    ).join('');

    const sidebar = detail.sidebar.map((s, j) =>
      `<li${j === 0 ? ' class="on"' : ''}>${s}</li>`
    ).join('');

    const chips = detail.chips.map(c => `<span>${c}</span>`).join('');

    const grid = detail.cards.map(card =>
      `<figure><img src="${imgPath(card.img)}" alt="Concept: ${card.name}" loading="lazy" width="300" height="200"><figcaption><b>${card.name}</b><em>${card.tag}</em></figcaption></figure>`
    ).join('');

    return `
      <article class="sv-row" data-animate="fade-up" style="--delay: ${i * 100}ms">
        <div class="sv-copy">
          <span class="sv-num">0${i + 1}</span>
          <p class="sv-lab">${detail.label}</p>
          <h3>${svc.name}</h3>
          <p class="sv-txt">${detail.text}</p>
          <ul class="sv-chk">${checks}</ul>
          <div class="sv-act">
            <a class="btn btn-solid" href="https://wa.me/918527397361" target="_blank" rel="noopener noreferrer">Start enquiry <span aria-hidden="true">→</span></a>
            <a class="sv-more" href="https://wa.me/918527397361" target="_blank" rel="noopener noreferrer">What is included <span aria-hidden="true">→</span></a>
          </div>
        </div>
        <div class="sv-panel" role="img" aria-label="Concept designs for ${svc.name}">
          <div class="sv-top">
            <b class="sv-logo">S</b>
            <b>${detail.panelTitle}</b>
            <span class="sv-tabs"><i class="on">${svc.name.split(' ')[0]}</i><i>Ideas</i></span>
            <span class="sv-search" aria-label="Search"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg></span>
          </div>
          <div class="sv-body">
            <aside>
              <h5>Type</h5>
              <ul>${sidebar}</ul>
              <h5>Industry</h5>
              <div class="sv-chips">${chips}</div>
            </aside>
            <div class="sv-grid">${grid}</div>
          </div>
        </div>
      </article>
    `;
  }).join('');

  // Initialize sidebar tab interactions
  $$('.sv-body aside ul').forEach(ul => {
    $$('li', ul).forEach(li => {
      li.addEventListener('click', () => {
        $$('li', ul).forEach(l => l.classList.remove('on'));
        li.classList.add('on');
      });
    });
  });

  $$('.sv-chips').forEach(chipContainer => {
    $$('span', chipContainer).forEach(span => {
      span.addEventListener('click', () => {
        $$('span', chipContainer).forEach(s => s.classList.remove('on'));
        span.classList.add('on');
      });
    });
  });
}

// ============================================================================
// SHOWCASE / WORK TABS
// ============================================================================

function renderShowcase() {
  // Tabs
  const tabsContainer = $('#workTabs');
  const tabs = [
    { id: 'reels', label: 'Videos / Reels' },
    { id: 'webs', label: 'Websites / Apps' }
  ];

  if (tabsContainer) {
    tabsContainer.innerHTML = tabs.map((t, i) =>
      `<button type="button" role="tab" id="t-${t.id}" aria-controls="p-${t.id}" aria-selected="${i === 0}">${t.label}</button>`
    ).join('');

    // Panel switching
    $$('button', tabsContainer).forEach(btn => {
      btn.addEventListener('click', () => {
        const target = btn.id.replace('t-', '');
        $$('button', tabsContainer).forEach(b => {
          b.setAttribute('aria-selected', b === btn);
        });
        $$('.sc-panel', $('#work')).forEach(p => {
          const isTarget = p.id === `panel-${target}`;
          p.hidden = !isTarget;
          p.setAttribute('aria-hidden', !isTarget);
        });
      });
    });
  }

  // Reels panel
  const reelsPanel = $('#panel-reels');
  if (reelsPanel) {
    const track = (items, fn, rev = '') => {
      const one = items.map(fn).join('');
      const dup = one.replace(/<figure/g, '<figure aria-hidden="true"');
      return `<div class="lane ${rev}"><div class="ltrack">${one}${dup}${dup.replace('aria-hidden', 'data-x')}</div></div>`;
    };

    const reelFn = (r) => `
      <figure class="sc-reel">
        <div class="vid">
          <img src="${imgPath(r.img)}" alt="" loading="lazy" width="270" height="480">
          <video muted loop playsinline preload="none" poster="${imgPath(r.img)}" data-src="assets/video/reels/${r.img}.mp4"></video>
          <span class="pl" aria-hidden="true">▶</span>
        </div>
        <figcaption><b>${r.title}</b><span>${r.cat}</span></figcaption>
      </figure>
    `;

    reelsPanel.innerHTML = track(REELS, reelFn);
  }

  // Websites/Apps panel
  const websPanel = $('#panel-webs');
  if (websPanel) {
    const webFn = (w) => `
      <figure class="sc-web">
        <img src="${imgPath(w.img)}" alt="Concept website: ${w.title}" loading="lazy" width="600" height="400">
        <figcaption><b>${w.title}</b><span>${w.cat}</span></figcaption>
      </figure>
    `;

    const appFn = (a) => `
      <figure class="sc-app">
        <img src="${imgPath(a.img)}" alt="Concept app: ${a.title}" loading="lazy" width="450" height="450">
        <figcaption><b>${a.title}</b><span>${a.cat}</span></figcaption>
      </figure>
    `;

    websPanel.innerHTML = `
      ${WEBS.map(webFn).join('')}
      ${APPS.map(appFn).join('')}
    `;
  }

  // Video play on hover
  $$('.sc-reel .vid').forEach(vid => {
    const video = vid.querySelector('video');
    if (!video) return;

    vid.addEventListener('mouseenter', () => {
      if (video.dataset.src && !video.src) {
        video.src = video.dataset.src;
      }
      video.play().catch(() => {});
    });

    vid.addEventListener('mouseleave', () => {
      video.pause();
      video.currentTime = 0;
    });
  });
}

// ============================================================================
// INDUSTRIES / AUDIENCES
// ============================================================================

function renderIndustries() {
  const tabsContainer = $('#industryTabs');
  const panelsContainer = $('#industryPanels');

  if (tabsContainer) {
    tabsContainer.innerHTML = INDUSTRIES.map((ind, i) =>
      `<button type="button" role="tab" id="a-${i}" aria-controls="ap-${i}" aria-selected="${i === 0}">${ind.name}</button>`
    ).join('');
  }

  if (panelsContainer) {
    panelsContainer.innerHTML = INDUSTRIES.map((ind, i) => `
      <div class="ap" id="ap-${i}" role="tabpanel" aria-labelledby="a-${i}"${i === 0 ? '' : ' hidden'}>
        <div>
          <h3>${ind.name}</h3>
          <p>${ind.desc}</p>
          <ul>${ind.points.map(p => `<li>${p}</li>`).join('')}</ul>
          <a class="btn btn-solid" href="https://wa.me/918527397361" target="_blank" rel="noopener noreferrer">Talk to us <span aria-hidden="true">→</span></a>
        </div>
      </div>
    `).join('');
  }

  // Tab switching
  $$('button', tabsContainer).forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.id.replace('a-', '');
      $$('button', tabsContainer).forEach(b => {
        b.setAttribute('aria-selected', b === btn);
      });
      $$('.ap', panelsContainer).forEach(p => {
        const isTarget = p.id === `ap-${target}`;
        p.hidden = !isTarget;
        p.setAttribute('aria-hidden', !isTarget);
      });
    });
  });
}

// ============================================================================
// WHY SYNEXIS
// ============================================================================

function renderWhy() {
  const container = $('#whyGrid');
  if (!container) return;

  container.innerHTML = WHY.map((item, i) => `
    <article data-animate="fade-up" style="--delay: ${i * 100}ms">
      <span>${String(i + 1).padStart(2, '0')}</span>
      <h3>${item.title}</h3>
      <p>${item.desc}</p>
    </article>
  `).join('');
}

// ============================================================================
// JOURNEY / PROCESS
// ============================================================================

function renderJourney() {
  const container = $('#journeySteps');
  if (!container) return;

  container.innerHTML = JOURNEY_STEPS.map((step, i) => `
    <article class="step" data-num="${step.num}" data-animate="fade-up" style="--delay: ${i * 100}ms">
      <strong>${step.title}</strong>
      <p>${step.desc}</p>
      <ul>
        ${step.points.map(p => `<li><strong>${p.heading}</strong> ${p.text}</li>`).join('')}
      </ul>
    </article>
  `).join('');
}

// ============================================================================
// FINAL CTA IMAGES
// ============================================

function renderCtaImages() {
  const container = $('#ctaImages');
  if (!container) return;

  container.innerHTML = CTA_IMAGES.map(img =>
    `<img src="${imgPath(img)}" alt="" loading="lazy" width="300" height="200">`
  ).join('');
}

// ============================================================================
// FOOTER CONTENT
// ============================================================================

function renderFooter() {
  // Services
  const footerServices = $('#footerServices');
  if (footerServices) {
    footerServices.innerHTML = SERVICES.map(s =>
      `<li><a href="https://wa.me/918527397361" target="_blank" rel="noopener noreferrer">${s.name}</a></li>`
    ).join('');
  }

  // Contact
  const footerContact = $('#footerContact');
  if (footerContact) {
    footerContact.innerHTML = `
      <li><a href="tel:+918527397361">+91 85273 97361</a></li>
      <li><a href="tel:+919557210583">+91 95572 10583</a></li>
      <li><a href="mailto:synexistechnologies@gmail.com">synexistechnologies@gmail.com</a></li>
      <li><a href="https://maps.app.goo.gl/TRB2XAkRWvPpAtps7" target="_blank" rel="noopener">Doon IT Park, Dehradun ↗</a></li>
    `;
  }
}

// ============================================================================
// MODAL - KNOW ABOUT SYNEXIS
// ============================================================================

function initModal() {
  const modal = $('#aboutModal');
  const backdrop = $('#modalBackdrop');
  const closeBtn = $('.modal-close', modal);
  const whyList = $('#modalWhyList');

  if (!modal) return;

  // Populate why list
  if (whyList) {
    whyList.innerHTML = ABOUT_WHY.map(item => `
      <li>
        <strong>${item.title}</strong>
        <span>${item.desc}</span>
      </li>
    `).join('');
  }

  // Open modal - could be triggered from footer "About us" link
  $$('a[href="#about"]').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      openModal();
    });
  });

  function openModal() {
    modal.showModal();
    backdrop.hidden = false;
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  }

  function closeModal() {
    modal.close();
    backdrop.hidden = true;
    document.body.style.overflow = '';
  }

  closeBtn.addEventListener('click', closeModal);
  backdrop.addEventListener('click', closeModal);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.open) closeModal();
  });

  // Trap focus in modal
  modal.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab') return;
    const focusable = modal.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  });
}

// ============================================================================
// SMOOTH SCROLL FOR ANCHOR LINKS
// ============================================================================

function initSmoothScroll() {
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;
    const href = link.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      const navHeight = document.querySelector('.nav').offsetHeight;
      const targetPos = target.getBoundingClientRect().top + window.scrollY - navHeight;
      window.scrollTo({ top: targetPos, behavior: 'smooth' });
      target.focus({ preventScroll: true });
    }
  });
}

// ============================================================================
// SERVICE WORKER REGISTRATION
// ============================================================================

function initServiceWorker() {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('sw.js')
        .then(reg => console.log('SW registered:', reg.scope))
        .catch(err => console.log('SW registration failed:', err));
    });
  }
}

// ============================================================================
// INITIALIZATION
// ============================================================================

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initMobileNav();
  initScrollReveal();
  initHeroTabs();
  renderServices();
  renderShowcase();
  renderIndustries();
  renderWhy();
  renderJourney();
  renderCtaImages();
  renderFooter();
  initModal();
  initSmoothScroll();
  initServiceWorker();

  // Add loaded class for any entrance animations
  document.body.classList.add('loaded');
});

// Handle page visibility for animations
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible') {
    // Re-trigger any paused animations if needed
  }
});
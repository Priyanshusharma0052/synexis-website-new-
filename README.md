# Synexis Technologies — Agency Website

A high-end, deployment-ready agency website for **Synexis Technologies**, a web development and digital marketing agency based in Dehradun, Uttarakhand. Built with vanilla HTML, CSS, and JavaScript — no frameworks, no build step.

**Live demo:** [https://synexis.in](https://synexis.in) (when deployed)

---

## ✨ Features

### Design & Animations
- **Hero canvas** with animated grid background, floating orbs, and interactive tabbed illustration (Website/Search/Social/Ads views)
- **Scroll-triggered reveals** using IntersectionObserver (fade-up, slide-up, zoom-in)
- **Horizontal marquee** for reels showcase (auto-play, reverse on alternate rows)
- **Video play on hover** for reel thumbnails
- **Card hover effects** with border glow, lift, and panel transitions
- **Staggered entrance animations** with configurable delays
- **Respects `prefers-reduced-motion`** — all animations disable automatically

### Sections
1. **Hero** — Headline with rolling text, animated illustration tabs, dual CTAs
2. **Services (5)** — Interactive cards with detail panels (type/industry filters, concept grid)
3. **Stats** — 4 key metrics
4. **Showcase** — Tabbed: Reels (marquee) / Websites & Apps (grid)
5. **Features** — Alternating layout with mock illustrations
6. **Industries** — Tabbed panels: Startups, Local businesses, Ecommerce, Enterprises
7. **Why Synexis** — 4 stacked cards
8. **Journey/Process** — 6 steps with numbered badges
9. **Final CTA** — Contact form lead-in with concept images
10. **Footer** — Brand, 4 link columns, CTA block, legal row

### Technical
- **Mobile-first responsive** (breakpoints: 480, 768, 1024, 1440px)
- **Semantic HTML5** with full ARIA attributes
- **CSS Custom Properties** for theming (dark default, light mode support)
- **PWA ready** — manifest.json, service worker (offline caching)
- **SEO optimized** — Open Graph, Twitter Cards, sitemap.xml, robots.txt, structured data
- **Accessibility** — Skip link, focus visible, keyboard navigation, focus trap in modal
- **Zero dependencies** — vanilla JS, no build tools needed

---

## 📁 Project Structure

```
synexis-website/
├── index.html          # Main HTML (all sections, semantic, accessible)
├── styles.css          # Complete design system + components
├── script.js           # All interactions + data rendering
├── favicon.svg         # Logo mark
├── manifest.json       # PWA manifest
├── sw.js               # Service worker (cache-first static, network-first HTML)
├── robots.txt          # SEO robots
├── sitemap.xml         # SEO sitemap
├── deploy.sh           # Deployment automation
├── .nojekyll           # GitHub Pages compatibility
├── assets/
│   ├── img/
│   │   ├── showcase/   # 20 concept images (.webp)
│   │   └── services/   # 10 service icons (.webp)
│   └── video/reels/    # 4 reel videos (.mp4)
└── README.md           # This file
```

---

## 🚀 Quick Start

### Local Development
```bash
cd synexis-website
# Any static server works:
npx serve .          # or: python3 -m http.server 8000
# Open http://localhost:3000 (or 8000)
```

### Deploy

**Option 1: GitHub Pages (recommended)**
```bash
./deploy.sh
# Select option 1
```

**Option 2: Netlify**
```bash
# Drag folder to https://app.netlify.com/drop
# Or: npx netlify-cli deploy --prod --dir=.
```

**Option 3: Vercel**
```bash
npx vercel --prod
```

**Option 4: Any static host**
```bash
./deploy.sh
# Select option 4 → creates deploy ZIP
```

---

## 🎨 Customization

### Colors & Theme
Edit CSS custom properties in `styles.css`:
```css
:root {
  --accent: #2b4cff;        /* Primary brand color */
  --bg: #0a0a0f;            /* Background */
  --fg: #f5f5f7;            /* Text */
  --border: #2a2a3a;        /* Borders */
  /* ... more variables */
}
```

### Content
All content is defined in `script.js` at the top:
- `SERVICES` — 5 core services
- `SERVICE_DETAILS` — Detail panels for each service
- `REELS`, `WEBS`, `APPS` — Showcase items
- `INDUSTRIES` — 4 audience segments
- `WHY` — Why choose us
- `JOURNEY_STEPS` — 6-step process
- `ABOUT_WHY` — Modal content
- `CTA_IMAGES` — Final CTA gallery

### Fonts
Currently uses **Space Grotesk** (display) + **Inter** (body) via Google Fonts. Change in `index.html` `<head>` and `--font-display`/`--font-body` in CSS.

---

## ♿ Accessibility Checklist

- [x] Semantic HTML5 landmarks (`header`, `main`, `section`, `footer`, `nav`, `aside`)
- [x] Skip to main content link
- [x] ARIA roles on tabs, dialogs, menus, tablists
- [x] `aria-selected`, `aria-controls`, `aria-hidden` managed dynamically
- [x] Focus visible styles on all interactive elements
- [x] Keyboard navigation (Tab, Enter, Space, Escape, Arrow keys in tabs)
- [x] Focus trap in modal dialog
- [x] Alt text on all images
- [x] `prefers-reduced-motion` respected
- [x] Color contrast ratios (WCAG AA)
- [x] Language declaration (`lang="en"`)

---

## 🔧 Browser Support

| Browser | Version |
|---------|---------|
| Chrome  | 90+     |
| Firefox | 88+     |
| Safari  | 14+     |
| Edge    | 90+     |

Uses modern CSS (custom properties, grid, flexbox, `clamp()`, `aspect-ratio`) and JS (IntersectionObserver, `classList`, `dataset`, `fetch`, service workers). No polyfills needed for target browsers.

---

## 📦 Performance

- **No JS frameworks** — ~15KB JS gzipped
- **CSS-only animations** where possible
- **Lazy loading** on all images/video (`loading="lazy"`)
- **Service worker** caches static assets for offline
- **WebP images** for showcase
- **Preconnect** to Google Fonts
- **Minimal critical path** — inline critical CSS if needed

---

## 📄 License

MIT License — feel free to use for your own projects.

---

## 🤝 Credits

- **Design inspiration:** [atlasuiuxdesign.com](https://atlasuiuxdesign.com)
- **Content:** Synexis Technologies (Dehradun)
- **Icons:** Custom SVG
- **Fonts:** Space Grotesk & Inter (Google Fonts)

---

## 📞 Contact

**Synexis Technologies**
- 📍 2nd Floor, 44A, Sahastradhara Rd, Doon IT Park, Dehradun, Uttarakhand 248001
- 📞 +91 85273 97361 / +91 95572 10583
- ✉️ synexistechnologies@gmail.com
- 🌐 [https://synexis.in](https://synexis.in)

---

*Built with vanilla web technologies — fast, accessible, and future-proof.*
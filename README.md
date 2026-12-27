# BMR EnterPrises — Marketing Website

A premium, trust-building B2B marketing site for **BMR EnterPrises** (Industrial Doors, Modular
Cleanroom & Pharmaceutical Infrastructure Solutions), built around the **"Controlled Atmosphere"**
design language — laminar airflow, particle filtration and sterile light translated into a modern,
editorial interface.

> ⚠️ **All copy, stats, testimonials, event dates, and imagery URLs in this project are SAMPLE
> CONTENT** for scaffolding purposes only. They are marked `[Sample copy]` / `[Placeholder]`
> throughout and must be replaced with client-approved content, real photography, and a verified
> company history before launch.

---

## 1. Tech stack

| Concern              | Choice                                                                                     |
|----------------------|--------------------------------------------------------------------------------------------|
| Framework            | Nuxt 3 (Vue 3, `<script setup>`, TypeScript strict mode enabled)                           |
| Styling              | Tailwind CSS (custom theme tokens)                                                         |
| Animation            | Native Web APIs (IntersectionObserver, rAF) + dynamically loaded `gsap` (`useGsap.ts`)     |
| Forms / lead capture | Nuxt Server API (`server/api/quote.post.ts`, `server/api/newsletter.post.ts`) with validation and inline error states |
| Images               | `@nuxt/image`                                                                              |
| Hosting              | Vercel (zero-config for Nuxt 3)                                                            |

## 2. Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run generate # static generation, if you prefer SSG on Vercel
```

No environment variables are required to run the scaffold. Before production:
- The brand logo is bundled directly from `assets/images/BMR-logo.png` via Vite ES imports (no copy in `public/` required).
- Wire `server/api/quote.post.ts` and `server/api/newsletter.post.ts` to a real CRM/email provider and consider adding rate limiting or CAPTCHA.
- Replace the `shorturl.at` and Unsplash sample-image URLs across `data/*.ts` and section components with permanent CDN/object-storage photography, and add those hostnames to `image.domains` in `nuxt.config.ts`.
- Add `@nuxtjs/sitemap` (or a small build script reading `data/products.ts`) to regenerate `public/sitemap.xml` automatically instead of the static file included here.

## 3. Architecture

```text
bmr-enterprises/
├── app.vue                      # Root shell: header, LogoWatermark, <NuxtPage/>, footer, single shared QuoteModal
├── error.vue                    # Branded error page (handles 404s and runtime errors)
├── nuxt.config.ts               # Modules, global <head> (SEO/OG meta), @nuxt/image config, TS strict mode
├── tailwind.config.js           # "Controlled Atmosphere" design tokens (colors, fonts)
├── assets/
│   ├── css/main.css             # Base layer, .btn-*, .heading, .micro-label, .duotone utilities, reduced-motion rules
│   └── images/BMR-logo.png      # Vite-bundled brand logo (imported by Logo.vue & LogoWatermark.vue)
│
├── composables/
│   ├── useGsap.ts               # Client-only dynamic GSAP + ScrollTrigger loader
│   ├── useMagneticHover.ts      # Soft magnetic cursor-pull for buttons (cached GSAP, cleanup)
│   ├── useQuoteModal.ts         # SSR-safe shared state (useState) for the single QuoteModal instance
│   ├── useReducedMotion.ts      # Reactive prefers-reduced-motion media query flag
│   ├── useRevealOnScroll.ts     # IntersectionObserver scroll-reveal (scale 96%→100% + opacity + lift)
│   └── useScrollLock.ts         # Ref-counted body scroll lock shared by MobileNav & QuoteModal
│
├── plugins/
│   └── zone-shift.client.ts     # Scroll- and navigation-driven background color interpolation
│                                # between sections tagged data-zone-bg="#hex"
│
├── data/                        # ⟵ SINGLE SOURCE OF TRUTH for all repeatable content
│   ├── site.ts                  # Shared navigation links & contact phone details
│   ├── products.ts              # 8 product categories with industry tags (drives ProductGrid + [slug].vue)
│   ├── industries.ts            # 8 industries served (drives IndustriesGrid)
│   └── content.ts               # hero slides, testimonials, stats (3 metrics), differentiators
│
├── components/
│   ├── animations/
│   │   └── HeroDoorReveal.vue   # Mechanical airlock door reveal + laminar mote drift
│   │
│   ├── ui/                      # Presentational, reusable, content-agnostic
│   │   ├── RevealOnScroll.vue   # <component :is> wrapper around useRevealOnScroll
│   │   ├── MagneticButton.vue   # btn-primary / btn-secondary + magnetic hover
│   │   ├── ImageTile.vue        # Duotone image + scanning-reticle hover + label reveal
│   │   ├── FloatingLabelInput.vue # Animated floating-label input/textarea
│   │   ├── QuoteModal.vue       # Accessible modal (role="dialog", focus trap, scroll lock, Esc, inline errors)
│   │   ├── IconBadge.vue        # Inline SVG icons for differentiators
│   │   └── CountUp.vue          # IntersectionObserver-triggered number count-up
│   │
│   ├── layout/
│   │   ├── AppHeader.vue        # Fixed header, desktop nav, active-route state, contrast transition, mobile menu
│   │   ├── MobileNav.vue        # Full-screen dialog mobile nav, focus trap, scroll lock, slide+blur transition
│   │   ├── Logo.vue             # Brand logo bundled from assets/images/BMR-logo.png with text fallback
│   │   ├── LogoWatermark.vue    # Fixed centered logo watermark, hidden over #hero-section via IntersectionObserver
│   │   └── AppFooter.vue        # Address, sitemap links, newsletter (/api/newsletter), socials
│   │
│   └── sections/                # Reusable page sections
│       ├── Hero.vue             # Seamless bi-directional carousel ([lastClone, ...slides, firstClone]), single <h1>
│       ├── VisionMission.vue    # Two statement panels
│       ├── About.vue            # Founding-year stat + imagery
│       ├── ProductGrid.vue      # Asymmetric bento grid (full catalog), industry-filtered grid, or curated :limit
│       ├── IndustriesGrid.vue   # 8 industry tiles linking to filtered /products?industry={slug} views
│       ├── WhyUs.vue            # 6 differentiators with icon badges
│       ├── TrustBar.vue         # Count-up stats (Years, Projects, On-Time Handover Rate)
│       └── Testimonials.vue     # 3 sample quotes
│
├── pages/
│   ├── index.vue                # Homepage: Hero, VisionMission, ProductGrid (:limit="4"), Testimonials
│   ├── About.vue                # About Us page: About, WhyUs, TrustBar
│   ├── Industries.vue           # Industries page: IndustriesGrid
│   ├── Contact.vue              # Contact page: contact details, validated form with error states
│   └── products/
│       ├── index.vue            # Full product catalog with ?industry= filtering (ProductGrid)
│       └── [slug].vue           # Dynamic product detail page driven by data/products.ts (throws HTTP 404 if missing)
│
├── server/api/
│   ├── quote.post.ts            # Quote/contact POST handler with trimming, length checks, and email validation
│   └── newsletter.post.ts       # Dedicated newsletter subscription POST handler
└── public/
    ├── robots.txt               # Crawler directives
    └── sitemap.xml              # Updated URL map aligned with routes and data/products.ts
```

### Why this structure?
- **Data-driven tiles**: `ProductGrid.vue` and `IndustriesGrid.vue` never hardcode a tile — they `v-for` over `data/products.ts` / `data/industries.ts`. Adding a 9th product is a one-object addition to the array; no layout code changes.
- **One animation utility, reused everywhere**: every scroll reveal uses `<RevealOnScroll>` (backed by `useRevealOnScroll`), and GSAP is dynamically loaded on the client via `useGsap.ts`.
- **One modal, one source of truth**: `useQuoteModal()` uses SSR-safe `useState()` so every CTA opens the exact same `<QuoteModal>` instance mounted once in `app.vue`.

## 4. Page & section layout

### Homepage (`pages/index.vue`)
1. `Hero.vue` — seamless bi-directional carousel (`[lastClone, ...slides, firstClone]`), mechanical airlock door reveal, particle drift
2. `VisionMission.vue` — two statement panels
3. `ProductGrid.vue` (`:limit="4"`) — curated featured products linking to `/products`
4. `Testimonials.vue` — 3 sample client quotes

### Dedicated pages
- `/products` (`pages/products/index.vue`) — full asymmetric bento catalog (`ProductGrid`) with `?industry=` filtering
- `/products/[slug]` (`pages/products/[slug].vue`) — dynamic detail page (returns proper `404` for unknown slugs)
- `/industries` (`pages/Industries.vue`) — `IndustriesGrid` linking to `/products?industry={slug}`
- `/about` (`pages/About.vue`) — `About`, `WhyUs`, `TrustBar` (count-up stats)
- `/contact` (`pages/Contact.vue`) — contact details and inquiry form with inline errors

### Global shell (`app.vue`)
- `AppHeader.vue` — fixed header with adaptive light/dark contrast over the hero and scrolled views
- `LogoWatermark.vue` — fixed centered watermark shown on all pages except while `#hero-section` is visible
- `AppFooter.vue` — address, sitemap links, newsletter subscription wired to `/api/newsletter` with error handling, socials
- `QuoteModal.vue` — accessible lead-capture modal

## 5. Motion patterns used (kept to 3, per the "restrained" brief)

1. **Scroll reveal** — `useRevealOnScroll` (scale 96%→100%, opacity, 24px lift, staggered via `:delay`). Used across grids and sections.
2. **Hover reticle + zoom + label lift** — `ImageTile.vue`. Used on every product/industry tile.
3. **Ambient "airflow" motion** — hero door reveal and particle drift, seamless bi-directional hero slide track, count-up stats, and scroll-driven zone-background interpolation.

Every animated component checks `prefers-reduced-motion` (via `useReducedMotion.ts` or media queries) and falls back to a static, fully visible state without autoplay or GSAP tweens.

## 6. Accessibility, validation & SEO notes

- **Heading hierarchy**: One `<h1>` per page (`Hero.vue` renders `<h1>` on real slide index `0` and `<h2>` on all other slides and clones).
- **Modal accessibility**: `QuoteModal.vue` uses `role="dialog"`, `aria-modal="true"`, `aria-labelledby`, focus trapping (`Tab`/`Shift+Tab`), body scroll locking, `Esc` / backdrop close, and inline `role="alert"` error messaging.
- **Cloned slide semantics**: Trailing and leading clones in `Hero.vue` carry `aria-hidden="true"` and empty `alt=""`.
- **Header & mobile nav**: Explicit `type="button"` on toggles/close buttons, adaptive contrast for hamburger bars over the hero, `aria-controls` / `aria-expanded`.
- **Form & API hardening**: `server/api/quote.post.ts` trims inputs, enforces field length limits, and validates email format. Both `QuoteModal.vue`, `Contact.vue`, and the footer newsletter show inline feedback on failure.
- **SEO & routing**: `public/sitemap.xml` matches active routes and `data/products.ts` slugs (including `heavy-duty-racks`), and unknown product slugs throw an HTTP `404` error.

## 7. Swapping in real content

| What to replace                                        | Where |
|--------------------------------------------------------|-------|
| Brand logo image                                       | `assets/images/BMR-logo.png` |
| Product categories, names, descriptions, slugs         | `data/products.ts` |
| Industries served                                      | `data/industries.ts` |
| Navigation links & phone number                        | `data/site.ts` |
| Hero slides, testimonials, stats, differentiators      | `data/content.ts` |
| Company story / founding year                          | `components/sections/About.vue` |
| Footer address, socials                                | `components/layout/AppFooter.vue` |
| All `shorturl.at` / Unsplash sample photography        | Replace with permanent CDN URLs and update `nuxt.config.ts` (`image.domains`) |
| Lead-capture & newsletter destinations                 | `server/api/quote.post.ts`, `server/api/newsletter.post.ts` |

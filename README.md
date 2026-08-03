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

| Concern            | Choice                                   |
|---------------------|-------------------------------------------|
| Framework           | Nuxt 3 (Vue 3, `<script setup>`)          |
| Styling             | Tailwind CSS (custom theme tokens)        |
| Animation           | Native Web APIs (IntersectionObserver, rAF) + `gsap` dependency included for further motion work |
| Forms / lead capture| Nuxt Server API (`server/api/quote.post.ts`) |
| Images              | `@nuxt/image`                             |
| Hosting             | Vercel (zero-config for Nuxt 3)           |

## 2. Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run generate # static generation, if you prefer SSG on Vercel
```

No environment variables are required to run the scaffold. Before production:
- Wire `server/api/quote.post.ts` to a real CRM/email provider (currently logs the lead server-side).
- Replace the Unsplash sample-image URLs across `data/*.ts` and section components with licensed,
  brand-shot photography (see §5).
- Add `@nuxtjs/sitemap` (or a small build script reading `data/products.ts`) to regenerate
  `public/sitemap.xml` automatically instead of the static placeholder included here.

## 3. Architecture

```
bmr-enterprises/
├── app.vue                      # Root shell: header, <NuxtPage/>, footer, single shared QuoteModal
├── nuxt.config.ts                # Modules, global <head> (SEO/OG meta), @nuxt/image config
├── tailwind.config.js             # "Controlled Atmosphere" design tokens (colors, fonts, keyframes)
├── assets/css/main.css            # Base layer, .btn-*, .heading, .micro-label utilities, reduced-motion rules
│
├── composables/
│   ├── useRevealOnScroll.ts       # IntersectionObserver scroll-reveal (scale 96%→100% + opacity + lift)
│   ├── useMagneticHover.ts        # Soft magnetic cursor-pull for buttons
│   └── useQuoteModal.ts           # Shared global state so header / mobile nav / mid-page CTAs
│                                   # all open the SAME modal instance
│
├── plugins/
│   └── zone-shift.client.ts       # Scroll-driven background color interpolation between
│                                   # sections tagged data-zone-bg="#hex" ("filtered zones" effect)
│
├── data/                          # ⟵ SINGLE SOURCE OF TRUTH for all repeatable content
│   ├── products.ts                # 8 product categories (drives ProductGrid + [slug].vue)
│   ├── industries.ts              # 8 industries served (drives IndustriesGrid)
│   ├── process.ts                 # 5-step "how it works" (drives ProcessSteps)
│   └── content.ts                 # testimonials, news/events, stats, differentiators, certifications
│
├── components/
│   ├── ui/                        # Presentational, reusable, content-agnostic
│   │   ├── RevealOnScroll.vue      # <component :is> wrapper around useRevealOnScroll
│   │   ├── MagneticButton.vue      # btn-primary / btn-secondary + magnetic hover
│   │   ├── ImageTile.vue           # Duotone image + scanning-reticle hover + masked label reveal
│   │   ├── FloatingLabelInput.vue  # Animated floating-label input/textarea
│   │   ├── QuoteModal.vue          # Accessible modal (role="dialog", focus mgmt, Esc to close)
│   │   ├── IconBadge.vue           # Inline SVG icons for differentiators
│   │   └── CountUp.vue             # IntersectionObserver-triggered number count-up
│   │
│   ├── layout/
│   │   ├── AppHeader.vue           # Sticky header, desktop nav, mobile hamburger
│   │   ├── MobileNav.vue           # Full-screen mobile nav, slide+blur transition
│   │   └── AppFooter.vue           # Address, sitemap links, certifications, newsletter, socials
│   │
│   └── sections/                  # One component per homepage section (see §4)
│
├── pages/
│   ├── index.vue                  # Assembles all homepage sections in spec order
│   └── products/[slug].vue        # Dynamic product detail page driven by data/products.ts
│
├── server/api/quote.post.ts       # POST handler for the Request-a-Quote form
└── public/                        # robots.txt, sitemap.xml placeholders
```

### Why this structure?
- **Data-driven tiles**: `ProductGrid.vue` and `IndustriesGrid.vue` never hardcode a tile — they
  `v-for` over `data/products.ts` / `data/industries.ts`. Adding a 9th product is a one-object
  addition to the array; no layout code changes.
- **One animation utility, reused everywhere**: every scroll reveal in every section uses the same
  `<RevealOnScroll>` wrapper (backed by `useRevealOnScroll`), so motion stays consistent instead of
  being re-implemented per section.
- **One modal, one source of truth**: `useQuoteModal()` is a tiny shared-state composable so the
  header CTA, the mobile nav CTA, the Hero CTA, and the News & Events CTA all open the exact same
  `<QuoteModal>` instance mounted once in `app.vue`.

## 4. Homepage section order (`pages/index.vue`)

1. `Hero.vue` — particle drift + laminar-flow curtain wipe reveal
2. `VisionMission.vue` — two statement panels
3. `About.vue` — founding-year stat + imagery
4. `ProductGrid.vue` — asymmetric bento grid (8 categories)
5. `IndustriesGrid.vue` — 8 industry tiles
6. `ProcessSteps.vue` — 5 steps, self-drawing SVG connector line on scroll
7. `WhyUs.vue` — 6 differentiators with icon badges
8. `TrustBar.vue` — count-up stats + marquee certification logos
9. `Testimonials.vue` — 3 sample quotes
10. `NewsEvents.vue` — 4 sample trade-show cards + mid-page quote CTA
11. `AppFooter.vue` (mounted globally in `app.vue`, not in the page) — address, certifications,
    sitemap, newsletter, socials
12. `QuoteModal.vue` (mounted globally in `app.vue`) — reachable from header, mobile nav, Hero, and
    News & Events

## 5. Motion patterns used (kept to 3, per the "restrained" brief)

1. **Scroll reveal** — `useRevealOnScroll` (scale 96%→100%, opacity, 24px lift, staggered by
   ~80–100ms per item via the `:delay` prop). Used on every grid/section.
2. **Hover reticle + zoom + masked label** — `ImageTile.vue`. Used on every product/industry tile.
3. **Ambient "airflow" motion** — hero particle drift, laminar curtain wipe on load, self-drawing
   process line, count-up stats, marquee logos, scroll-driven zone-background interpolation. These
   all read as one consistent "air moving through the page" idea rather than unrelated effects.

Every animated component checks `prefers-reduced-motion` and falls back to a static, fully visible
state (see `useRevealOnScroll.ts`, `Hero.vue`, `ProcessSteps.vue`, `CountUp.vue`,
`plugins/zone-shift.client.ts`, and the global rule in `assets/css/main.css`).

## 6. Accessibility & SEO notes

- Landmarks: `<header>`, `<main id="app-main">`, `<footer>`; nav has `aria-label="Primary"` /
  `"Mobile"`.
- `QuoteModal.vue` uses `role="dialog"`, `aria-modal`, `aria-labelledby`, closes on `Esc` or
  backdrop click, and focuses the panel on open.
- Mobile hamburger button has `aria-controls` / `aria-expanded`.
- All images pass explicit `alt` text and reserved `aspect-ratio` (no CLS) via `ImageTile.vue` /
  `NuxtImg`.
- Heading hierarchy: one `<h1>` (Hero), `<h2>` per major section, `<h3>` for tile/card titles.
- `nuxt.config.ts` ships placeholder meta title/description and Open Graph tags; update
  `og:image`, `og:url`, and canonical domain before launch.

## 7. Swapping in real content

| What to replace                          | Where |
|-------------------------------------------|-------|
| Product categories, names, descriptions   | `data/products.ts` |
| Industries served                         | `data/industries.ts` |
| Process step copy                         | `data/process.ts` |
| Testimonials, stats, differentiators, certifications, news/events | `data/content.ts` |
| Hero headline/subhead                     | `components/sections/Hero.vue` |
| Company story / founding year             | `components/sections/About.vue` |
| Footer address, socials                   | `components/layout/AppFooter.vue` |
| All Unsplash sample photography           | Swap the `image` URLs for licensed, brand-shot assets; the duotone filter in `ImageTile.vue` / `.duotone` classes will unify whatever you drop in |
| Lead-capture destination                  | `server/api/quote.post.ts` |

# ProAge Atlas (`gerontology.app`) — Design System & Redesign Architecture (`DESIGN.md`)

**Date:** 2027-01-02  
**Status:** Owner-requested full redesign blueprint inspired by [beui.dev/components/motion](https://beui.dev/components/motion)  
**Target Stack (already installed in `package.json`):** React `19.2.6` · Next/Vinext `1.0.0-beta.5` · Cloudflare Workers · Tailwind CSS `v4.2.1` · `motion` `v15.0.2` (`motion/react`) · `radix-ui` `v1.6.7` · `cmdk` `v1.1.1` · `vaul` `v1.1.2` · `lucide-react` `v1.31.0` · `sonner` `v2.0.8` · `recharts` `v3.8.0` · `three` `v0.186.1`.

> **Isolation Rule:** Website redesign work owns `app/`, `components/`, `lib/`, `public/`, `docs/`, `tests/`, and `DESIGN.md`. It MUST NEVER modify `work/proage/studio-v8/`, `work/proage/studio-v6/`, social queues, `AGENTS.md`, or `eslint.config.mjs`.

---

## 1. Design Philosophy: Merging BeUI Precision with ProAge Atlas Identity

ProAge Atlas blends **BeUI's tactile, zero-clutter interaction craft** with **calm, authoritative American medical-journal clarity** (per `AGENTS.md` and `docs/EDITORIAL_RULES.md`):

### Color Tokens (Light Editorial Canvas + Recessed Obsidian Scientific Stages)
| Token | Value | Role |
| --- | --- | --- |
| `--surface-canvas` | `#F4F1EA` | Warm mineral primary page canvas |
| `--surface-paper` | `#FAF7F1` | Elevated cards, tables, calculator sheets |
| `--surface-muted` | `#ECE6DB` | Subtle wells, tag chips, table headers |
| `--ink-primary` | `#111824` | Deep blue-black headings & primary buttons |
| `--ink-secondary` | `#334155` | Body copy (`>= 7:1` contrast on canvas) |
| `--ink-muted` | `#475569` | Captions, metadata (`>= 4.5:1` WCAG AA) |
| `--accent-teal` | `#2EA89C` / `#34D2B3` | Biomedical signal accent & active focus |
| `--accent-coral` | `#D45238` | Cardiovascular / attention accent (sparingly) |
| `--accent-amber` | `#D9A043` / `#F5C26B` | Metabolic / evidence callout accent |
| `--stage-obsidian` | `#06131C` | Recessed stage for Home WebGL Hero, 3D `/atlas`, and Evidence Copilot |
| `--footer-obsidian` | `#0A0F14` | Clearly separated global dark footer |
| `--border-hairline` | `rgba(17, 24, 36, 0.12)` | Light `1px` separation (preferred over heavy shadows) |
| `--border-stage` | `rgba(255, 255, 255, 0.12)` | Dark recessed stage `1px` hairline border |

### Typography
- **Headings / Display:** `Manrope` (`font-display`), tight display tracking (`-0.03em` to `-0.02em`), fluid `clamp()` sizing (`h1`: `clamp(2.1rem, 4vw, 3.6rem)`).
- **Body / UI:** `DM Sans` (`font-sans`), `1rem` (`16px`) minimum readable body size on mobile, `line-height: 1.6`, measure capped at `68ch`.
- **Tabular Numerals:** `font-variant-numeric: tabular-nums` on every calculator readout, reference range table, and lab unit comparison.

### Structural & Visual Craft (BeUI Principles + Owner Rules)
1. **Hairline borders over drop shadows:** Layer depth via subtle luminance shifts and crisp `1px` borders (`--border-hairline` / `--border-stage`), never muddy shadows.
2. **Generous, consistent radii:** Cards, preview stages, tables, and drawers use `16px` (`rounded-2xl`); interactive pills, segmented controls, tabs, and buttons use `rounded-full`.
3. **Restrained chromatic noise:** Reserve semantic color exclusively for system identity, active states, and clinical context bands.
4. **Hard Owner Bans (`AGENTS.md`):** NO decorative section numbering, NO numbered-card motifs, NO invented metrics or fake dashboards, NO gratuitous icons, NO image hover zoom, NO link nudges, NO visible "Pause motion" switch, NO scroll hijacking, NO native number input steppers.

---

## 2. Canonical Motion System (`lib/ease.ts`)

Create a single shared source of truth `lib/ease.ts` implementing the exact BeUI motion curves and springs (`motion/react`, already installed as `motion` `v15.0.2`):

```ts
export const EASE_OUT = [0.16, 1, 0.3, 1] as const;       // entrances / exits
export const EASE_IN = [0.55, 0, 1, 0.45] as const;        // gravity drops only
export const EASE_IN_OUT = [0.77, 0, 0.175, 1] as const;   // on-screen travel
export const EASE_DRAWER = [0.32, 0.72, 0, 1] as const;    // sheets / drawers

export const SPRING_PRESS = { type: "spring", stiffness: 500, damping: 30, mass: 0.6 } as const;
export const SPRING_BOUNCE = { type: "spring", stiffness: 480, damping: 24, mass: 0.7 } as const;
export const SPRING_SWAP = { type: "spring", stiffness: 460, damping: 30, mass: 0.55 } as const;
export const SPRING_PANEL = { type: "spring", stiffness: 420, damping: 40, mass: 0.5 } as const;
export const SPRING_LAYOUT = { type: "spring", stiffness: 360, damping: 32, mass: 0.6 } as const;
export const SPRING_MOUSE = { stiffness: 200, damping: 15, mass: 0.3 } as const;
export const SPRING_GLIDE = { stiffness: 700, damping: 50, mass: 0.5 } as const; // critically damped sliders
export const SPRING_MORPH = { type: "spring", duration: 0.5, bounce: 0.22 } as const;
export const SPRING_TABS = { type: "spring", stiffness: 245, damping: 36, mass: 1.2 } as const; // zero overshoot!
```

### Motion Discipline (From `beui.dev/docs/motion-patterns`)
1. **Frequency-gated:** High-frequency controls stay near-instant (`100–160ms`); tooltips/popovers `125–200ms`; dropdowns/selects `150–250ms`; modals/drawers `200–500ms`. Default UI budget: **`< 300ms`**.
2. **NO hover scaling on frequent controls:** Hover uses crisp color/border transitions only; reserve `scale: 0.97` strictly for press (`whileTap`) so text never blurs.
3. **Zero-overshoot scrolling tabs:** Scrollable tablists MUST use `SPRING_TABS` (`damping: 36`) so active indicators never trigger transient horizontal scrollbars.
4. **Reduced motion as a designed state:** Every animated component reads `useReducedMotion()` via an SSR-safe `useHydratedReducedMotion()` helper. Strip `y` travel, scale, parallax, and spring overshoot while preserving instant state clarity and opacity feedback.
5. **View Transitions API (progressive):** Use CSS View Transitions softly only where supported; never gate navigation or readability on JS animation.

---

## 3. BeUI Component → `gerontology.app` Route Mapping

Reuse already-installed packages (`motion`, `radix-ui`, `cmdk`, `vaul`, `lucide-react`, `sonner`, `recharts`, `three`). Do NOT install heavy overlapping UI libraries.

| Surface / Route | BeUI Pattern | Local Implementation / Package | Purpose & UX Upgrade |
| --- | --- | --- | --- |
| **Global Header & Nav** | Floating Island Header + `Command Palette` (`⌘K`) + Mobile `Bottom Sheet` | `components/site/header.tsx` + `cmdk` + `vaul` + `radix-ui` mega menu | Instant keyboard search across all 82+ guides, 8 calculators, 11 check-ins, `/atlas`, and `/laboratory/ask`; single-thumb mobile drawer on `390×844` |
| **Global Feedback** | `Animated Toast Stack` | `sonner` | Subtle copy-link / unit-switched / lead-magnet confirmation toasts |
| **8 Calculators** (`/calculators/*`, `/tools/phenoage`) | `Number Animation` + `Range Slider` (`SPRING_GLIDE`) + `Morph Select` / `Switch` | `components/motion/BeAnimatedNumber.tsx`, `BeSwitch.tsx`, `app/calculators/Inputs.tsx` | Smooth spring readout transitions (`tabular-nums`), aligned tactile inputs with visible US/SI units, zero native steppers, instant 1-click US ↔ SI toggle |
| **11 Health Check-Ins** (`/tools/check-ins/*`, `/check-ins/aging-in-place`) | `Adaptive Stepper` + `Action Swap` + `Animated Progress` | `components/funnel/AgingInPlaceCheckIn.tsx` + shared stepper | Calm step-by-step official GAD-7, PHQ-9, SARC-F flow strictly in browser memory (zero uploads, zero invented scores) |
| **Evidence Copilot** (`/laboratory/ask`) | AI Agent suite: `Prompt Input`, `Streaming Response`, `Citations`, `Agent Loading States`, `Message Scroller` | Upgraded `/laboratory/ask` workspace | PubMed/Europe PMC grounded citation chips (up to 6 abstracts), crisp loading state phases, zero-login public access, clear educational scope banner |
| **Hubs & Filters** (`/healthy-aging`, `/tests`, `/care-planning`, `/tools`) | `Tabs` (`SPRING_TABS`) + `Shared Layout Background` + `Bouncy Accordion` + `Animated Breadcrumb` | `components/motion/BeTabs.tsx`, `BeAccordion.tsx` | Silo/topic filters that glide smoothly without horizontal overflow; mobile scroll arrows on tablists; keyboard-accessible FAQ accordions |
| **Articles** (`/articles/*`) | Magazine `Table` + `Before After Slider` / `ParallaxStoryBanner` + `ArticleReadingProgress` | `components/articles/ParallaxStoryBanner.tsx`, `.article-table-wrap` | Crisp `mg/dL vs mmol/L` tables with mobile `"Scroll table →"` affordance, Answer-First takeaway box, zero-JS readable prose |
| **3D Atlas & Hero** (`/atlas`, `/`) | Obsidian Stage (`#06131C`) + `Morphing Modal` (`placement="bottom"` mobile, `"center"` desktop) + `Expandable Control` | `components/atlas/LongevityBodyAtlas.tsx`, `lib/cellular-hero.ts` | Clean full-body framing, lazy-loaded Three.js, mobile bottom-sheet organ inspector, ready for Cloudflare R2 `BodyParts3D` (CC BY 4.0) meshes |

---

## 4. CSS Architecture Consolidation Plan (14 Imports → 4 Clean Layers)

Current `app/layout.tsx` imports **14 global stylesheets (~363 KB uncompressed)**:
- `globals.css` (41 KB), `premium.css` (30 KB), `hero-animation.css` (1.8 KB), `atlas.css` (38.6 KB), `atlas-cinematic.css` (15.7 KB), `audit-refinement.css` (8.8 KB), `visual-system.css` (82.4 KB), `funnel-system.css` (23.7 KB), `beui-redesign.css` (16.5 KB), `beui-home-footer.css` (18.3 KB), `beui-tests-hub.css` (26.2 KB), `beui-hubs-funnel.css` (28.6 KB), `beui-articles.css` (20.4 KB), `beui-polish.css` (10.9 KB).

### Target 4-Layer Architecture (Phased, Zero Regression)
1. **`app/styles/tokens.css`** — Semantic palette, typography (`clamp()`), radii, spacing, motion durations, z-index scale, safe-area inset tokens.
2. **`app/styles/base.css`** — Reset, focus-visible ring, skip link, `scroll-margin-top` for floating island header, tabular numerals, reduced-motion defaults.
3. **`app/styles/components.css`** — Global header/island, mega menu, mobile `vaul` drawer, `cmdk` palette, footer, buttons, tabs, accordions, switches, sliders, calculator cards, toast styling.
4. **`app/styles/editorial.css`** — Articles, `ArticleTakeawayBox`, `ParallaxStoryBanner`, `.article-table-wrap` / `.article-table-scroll`, TOC, hub grids, `/atlas` recessed stage, Evidence Copilot layout.

*Migration rule:* Move selectors route-by-route, delete dead overrides only after verifying `pnpm run build:app` and Playwright visual diffs across all 5 breakpoints (`390/768/1024/1440/1920`).

---

## 5. Responsive & Accessibility Contract

### Mandatory Viewport Matrix (Zero Horizontal Overflow on ALL 5)
| Breakpoint | Device Class | Key Layout Rules |
| --- | --- | --- |
| **`390 × 844`** | iPhone (Mobile) | Single-column stack; `vaul` bottom-sheet menu & `/atlas` inspector; `>= 44×44px` tap targets; `16px` minimum input font (no iOS zoom); `env(safe-area-inset-*)`; `"Scroll table →"` on wide tables |
| **`768 × 1024`** | Tablet Portrait | 2-column card grids; collapsed compact header with search trigger; touch-friendly slider thumbs |
| **`1024 × 768`** | Tablet Landscape / Small Laptop | Full floating island header + Radix mega menus; side-by-side calculator input/result & `/atlas` explorer |
| **`1440 × 900`** | Standard Desktop | Optimal `1280px` container width; 3-column editorial hubs / sticky article TOC rail |
| **`1920 × 1080`** | Wide Desktop | Centered max-width reading measure (`68ch` prose, `1360px` outer shell) — no stretched walls of text |

### WCAG 2.2 AA & Interaction Requirements
- Color contrast `>= 4.5:1` for body copy & captions, `>= 3:1` for large text & UI controls.
- Keyboard completeness: roving `tabIndex` on tabs, `useFocusTrap` inside modals/drawers/command palette, `Escape` dismissal, focus return to trigger, visible `:focus-visible` outline (`2px solid #2EA89C`, `2px` offset).
- **No-JS Resilience:** Full H1, Answer-First summary, article body, reference tables, FAQs, and primary navigation links MUST render meaningfully without JavaScript.
- **ARIA & i18n:** Proper `aria-controls`, `aria-labelledby`, `aria-selected`, `role="region"` on scrollable tables, `aria-live="polite"` on calculator output changes.

---

## 6. Maximum Modern SEO, Core Web Vitals & GEO / Rich Results Standard

### Performance Budgets
- **LCP:** `<= 2.0s` (preload Manrope/DM Sans woff2, explicit `width`/`height` + `aspect-ratio` on all images, lazy-load Three.js / `/atlas` off critical path, keep hero WebGL lightweight).
- **INP:** `<= 150ms` (transform/opacity-only motion, zero layout thrash, debounce heavy calculations only where needed).
- **CLS:** `<= 0.05` (reserved containers for WebGL canvases, charts, banners, and fonts via `font-display: swap` / `block` metrics match).

### Technical SEO & AI-Answer (GEO) Compliance
- **SSR-first semantic HTML:** Single `<h1>` per page, logical `<h2>`–`<h3>` outline, `<main>`, `<article>`, `<nav>`, `<aside>`.
- **Answer-First GEO Summary:** 40–60 word direct takeaway immediately below hero/H1 (`<ArticleTakeawayBox />`) targeting featured snippets & AI Overviews.
- **Structured Data Matrix (`application/ld+json`, XSS-safe `<` escaping):**
  - Site-wide: `Organization` + `WebSite` (with `SearchAction`).
  - Articles: `Article` + `MedicalWebPage` + `FAQPage` + `BreadcrumbList` + `SpeakableSpecification`.
  - Calculators: `SoftwareApplication` (`applicationCategory: "HealthApplication"`, `operatingSystem: "Web"`, free `offers: { price: "0" }`) + `BreadcrumbList`.
- **Discovery & Syndication:** Keep `app/sitemap.xml/route.ts`, `app/llms.txt/route.ts`, `app/llms-full.txt/route.ts`, `app/rss.xml/route.ts`, `content/discovery.json`, and `docs/CONTENT_MANIFEST.json` 100% synchronized (`tests/discovery.test.mjs` must pass). Ping IndexNow after live releases.
- **OpenGraph / Twitter Cards:** Unique `1200×675` editorial hero images per guide/hub, canonical absolute URLs (`https://gerontology.app/...`), clean `keywords` and descriptive `alt` text.
- **Editorial & Commercial Integrity (`docs/EDITORIAL_RULES.md`, `docs/FUNNEL_MAP.md`):** Zero banned AI-slop phrases, US conventional units default with SI toggle, real verified PMIDs only, zero fabricated reviewer badges or partner promo codes, FTC `<AffiliateDisclosure />` on monetized pages, `rel="sponsored noopener noreferrer"` on active affiliate links.

---

## 7. 5-Phase Implementation Roadmap & Verification Gates

1. **Phase 1 — Motion Foundation, `⌘K` Command Palette & Mobile Drawer**
   - Add `lib/ease.ts` + `useHydratedReducedMotion()`.
   - Upgrade `BeButton`, `BeTabs`, `BeAccordion`, `BeSwitch`, `BeAnimatedNumber` to canonical BeUI tokens (zero hover scale, zero tab overshoot, full reduced-motion).
   - Add global `CommandPalette` (`cmdk`, `⌘K` / search button) indexing all guides, calculators, check-ins, `/atlas`, and `/laboratory/ask`.
   - Upgrade mobile navigation menu to a smooth `vaul` bottom sheet / drawer with `>= 44px` tap targets.
2. **Phase 2 — CSS Consolidation & Full 5-Viewport Responsive Polish**
   - Consolidate the 14 global CSS files (~363 KB) into 4 clean layers (`tokens.css`, `base.css`, `components.css`, `editorial.css`) while checking visual parity.
   - Fix spacing, contrast, floating-header overlap (`scroll-margin-top`), and card alignment across `390 / 768 / 1024 / 1440 / 1920`.
3. **Phase 3 — Calculators & Health Check-Ins Tactile Upgrade**
   - Add `SPRING_GLIDE` paired range sliders, rolling `tabular-nums` spring readouts, smooth US ↔ SI `Switch`, and `Adaptive Stepper` flow for official GAD-7 / PHQ-9 / SARC-F (strictly browser memory).
4. **Phase 4 — Evidence Copilot (`/laboratory/ask`) & `/atlas` BeUI Upgrade**
   - Apply BeUI AI Agent patterns (`Prompt Input`, `Streaming Response`, `Citations`, `Agent Loading States`, `Message Scroller`) to `/laboratory/ask`.
   - Add `Morphing Modal` (`placement="bottom"` mobile, `"center"` desktop) to `/atlas` and plan optional R2 `BodyParts3D` (CC BY 4.0) mesh streaming.
5. **Phase 5 — Technical SEO, Rich Results, Accessibility & Live Acceptance**
   - Audit all routes for Schema.org completeness (`SoftwareApplication` on calculators, `BreadcrumbList`, `FAQPage`, `MedicalWebPage`), meta descriptions, OpenGraph images, and internal links.
   - Run full validation (`pnpm run typecheck && pnpm run test && pnpm run lint && pnpm run build:app`), Playwright visual QA across `390 / 768 / 1024 / 1440 / 1920`, reduced-motion check, keyboard Tab/Escape check, and no-JS content check before deploying to `cloudflare/production`.

### Mandatory Release Gate Per Phase
- `pnpm run typecheck && pnpm run test && pnpm run lint && pnpm run build:app` → 0 errors.
- Live Playwright visual inspection across `390`, `768`, `1024`, `1440`, `1920` (`scrollWidth <= innerWidth`).
- Never stage or commit `AGENTS.md`, `eslint.config.mjs`, or `work/`.
- Always confirm `git status` and rollback SHA before pushing to `origin cloudflare/production`.

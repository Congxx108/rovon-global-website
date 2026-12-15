# CASON / ROVON Global (`rovonglobal.com`) — AI Agent & Project Handoff

> **Purpose**: Single source of truth for handing this repository off to a new conversation or a new AI coding agent. Read this file first before making any design, copy, media, or deployment changes.

---

## 1. Current Project Status (Deployed to Production)

- **Workspace Path**: `C:\Users\Win11\.gemini\antigravity\scratch\rovon-global-website` (GitHub remote `Congxx108/rovon-global-website` is the single source of truth; legacy copy in `D:\文档\ROVON 独立站项目` is older).
- **Git Branch**: `main` — synced and pushed to `origin/main` (v12 + Phase 0 WhatsApp dynamic router, `public/llms.txt`, JSON-LD entity graph, and confirmed `No. 378` address live on Vercel → `https://rovonglobal.com`).
- **Legacy Backup**: Pre-redesign v1 codebase is safely preserved in Git branch `backup/legacy-v1`.
- **Remote / Hosting**: `origin` → `https://github.com/Congxx108/rovon-global-website.git` (auto-deploys to Vercel on push to `main`).
- **Meta Domain Verification (NEVER Remove)**: `src/app/layout.tsx` preserves `metadata.verification.other["facebook-domain-verification"] = "vs3yc7725w4m16e0todawa7sm3zm98"` merged from remote `origin/main`.
- **Search & AI Sovereignty Status (Phase 0)**:
  - **Google Search Console**: Domain property `rovonglobal.com` verified via Vercel DNS `TXT` record (`google-site-verification=...`), `https://rovonglobal.com/sitemap.xml` submitted (`Success`).
  - **Bing Webmaster Tools**: Imported from GSC (covers Bing & ChatGPT Search index), `https://rovonglobal.com/sitemap.xml` submitted.
  - **Google Business Profile**: Blocked by Google's Mainland China region restriction (`"unable to accept businesses from this region"`). Intentionally skipped unless an eligible non-Mainland entity exists; entity authority is anchored via `Organization / LocalBusiness` JSON-LD (`sameAs` + `PostalAddress`) and `/llms.txt`.
- **Latest Verified State (v12 + Phase 0)**:
  - `npm.cmd run build`: **Pass** (all static pages + dynamic `/wa` and `/wa/[lang]` route handlers compiled cleanly).
  - `npm.cmd run typecheck` (`tsc --noEmit`): **0 errors**.
  - `npm.cmd run lint` (`eslint .`): **0 warnings / 0 errors**.
  - **Phase 0 Production Verification**: `/wa/{en,es,ar,ru}` verified `307 Temporary Redirect` with `Cache-Control: no-store` & `X-Robots-Tag: noindex, nofollow` rotating across all 4 numbers; `?pool=primary` and `?src=web` locked to `+86 153 0260 5504`; `/llms.txt` HTTP `200`; JSON-LD verified on `/` (`Organization/LocalBusiness + WebSite`) and `/oem` (`FAQPage`).
  - **Jakub's Skills Full Audit & Browser QA (`1440×900` + `320×640`)**: Global native `:focus-visible` outlines (forced-colors safe), full `prefers-reduced-motion` gating across transitions & hero video (with Pause/Play control), portal/drawer focus trap + `inert` + focus restoration, APG Tabs keyboard support (`CollectionLookbook` & `SupplyModeStage`), `role="status"` live announcements, WCAG 1.4.11 ≥3:1 control/input borders, `320px` zero-overflow header & catalog reflow, `rem` typography, RTL-safe gliding indicators/drawers/icons, unified `"water-repellent"` commercial terminology, and dead-token/dead-code cleanup.
  - Legacy cleanup: Zero residue of `VANTO KARO`, `No. 376`, `150+`, `5,000 m²`, AI-generated images, or old root audit folders.

---

## 2. Immutable Brand & Business Facts (NEVER Violate)

1. **Brand Positioning**: **Cason's personal IP first, ROVON factory backing second** (`CASON / ROVON`).
   - **`VANTO KARO` is permanently abandoned** — never mention it anywhere in code, copy, metadata, or docs.
2. **Official Contact, WhatsApp Pools & Address** (`src/data/site.ts` & `src/lib/whatsapp-routing.ts`):
   - **Primary WhatsApp**: `+86 153 0260 5504` (Cason main line; used for website display/direct CTA and `?pool=primary` / `?src=web`).
   - **Permanent Dynamic WhatsApp Redirects (`/wa/en`, `/wa/es`, `/wa/ar`, `/wa/ru`)**: Decoupled from physical numbers; returns `307` + `Cache-Control: no-store` with native-language prefilled inquiry text.
     - Default rotation pool (`WA_POOL_ROTATION` in Vercel): `8615302605504` (Cason 153), `8617378108570` (Camila), `8619334439592` (Cason), `8613376496014` (Cason).
     - Primary/organic isolation pool (`WA_POOL_PRIMARY` in Vercel): `8615302605504` (activated via `?pool=primary`, `?pool=organic`, or `?src=web|site|vip|returning`).
     - Supports optional per-language overrides (`WA_POOL_EN`, `WA_POOL_ES`, `WA_POOL_AR`, `WA_POOL_RU`) and emergency blocklist (`WA_POOL_DISABLED`).
   - **Email**: `cason@rovonglobal.com` (1-click copy + `mailto:`, zero backend forms, no PDF catalog downloads).
   - **Factory Address (Re-confirmed by Cason on 2026-12-15)**: `No. 378, Wuyi East Road, Baigou Town, Gaobeidian City, Hebei, China` (**No. 378**, never `No. 376`).
   - **Social Channels (All 4 Active)**:
     - Facebook: `https://www.facebook.com/profile.php?id=61574281337883` (`Cason.ROVON Global Bags`)
     - Instagram: `https://www.instagram.com/cason.bagfactory` (`@cason.bagfactory`)
     - TikTok: `https://www.tiktok.com/@cason.rovonglobal_bags` (`@cason.rovonglobal_bags`)
     - YouTube: `https://www.youtube.com/@Cason.RovonGlobalBags` (`@Cason.RovonGlobalBags`, `active: true`)
3. **Real Factory Metrics** (never exaggerate or fabricate):
   - `50` sewing lines
   - `6,000 m²` finished warehouse
   - `400+` skilled workers
   - `~5,000` **average daily shipments** (never claim as a fixed daily production capacity guarantee)
   - Never fabricate "20 years heritage", fake client logos, fake testimonials, or AI-generated factory/product photos. Cason is young and genuinely rooted in Baigou.
4. **Product Scope & Compliance**:
   - **4 core men's/functional bag lines ONLY**: `Travel & Duffel`, `Backpacks`, `Shoulder & Crossbody`, `Chest & Waist`.
   - **Materials**: Matte PU (**never** call genuine leather), water-repellent coated fabric, Oxford, nylon.
   - **MOQ**: `100 pcs` (single style or mixed stock).
   - **Pricing**: **NO public prices or price ranges anywhere** — always quoted per order via WhatsApp.
   - **Women's bags**: Do not feature as a main category; mentioned only once discreetly inside `/oem` FAQ (`src/content/en.ts`).
5. **Language / i18n**: English-first, structured in `src/content/en.ts` so future additional languages (`ES`, `AR` with RTL-safe `start`/`end` logical utilities + `<bdi>` on phone numbers already applied, `RU`, etc.) can be added cleanly once provided by Cason.

---

## 3. Approved Design System & Aesthetic Mandate (v12)

Cason's core aesthetic mandate: **「简洁、克制、灵动、高级 · 突出主体，主次分明 · 浑然一体 · 兼顾易读性」**

### Palette (Locked — Do NOT Shift to Warm Brown/Taupe!)
- **Primary Dark Canvas (Matte Obsidian)**: `#0B0D10` (`bg-obsidian`, `bg-obsidian-matte`)
- **Elevated Dark Surface**: `#12151B` (`bg-obsidian-surface`), `#191E27` (`bg-obsidian-elevated`)
- **Product Gallery Light Ground (Warm Architectural Stone)**: `#F4F2ED` (`bg-stone-gallery`), plinth `#EAE6DE` (`bg-stone-plinth`)
- **Brand Accent (Champagne Gold)**: `#E8D6B0` (`text-champagne`, `bg-champagne`), hover `#F2E5C9` (`champagne-hover`), muted metallic `#B9A682` (`champagne-dim`)
- **Ink Tokens**: `#F5F7FA` (`ink-light`), `#A7B0BC` (`ink-secondary`), `#7A8391` (`ink-meta`) on dark; `#0B0D10` (`ink-dark`), `#525A66` (`ink-muted`), `#666B73` (`ink-inactive`, ≥4.8:1 contrast on `#F4F2ED`) on light stone.

### Typography, Hierarchy & Visual Discipline
- **Font Trio (`next/font/google` in `src/app/layout.tsx`)**:
  - **Display Serif**: `Instrument Serif` (weight `400`, **upright normal ONLY** — cursive italic explicitly rejected for B2B legibility) with refined tracking (`-0.008em` / `-0.006em`). Use `#E8D6B0` champagne color contrast instead of italics.
  - **Body & UI Sans**: `Archivo` (weights `400 / 500 / 600`) — crisp industrial readability. Never switch back to `Inter`, never use chunky `700` bold headings.
  - **Technical Mono**: `IBM Plex Mono` (weights `400 / 500`) for SKU codes (`RV-TR-01`), dimensions, spec keys, and coordinate/index labels.
- **4-Tier Visual Emphasis System**:
  - `L1`: Large upright `Instrument Serif` + `#E8D6B0` champagne focal anchors & focal mechanical odometer figures.
  - `L2`: Elevated pure-white takeaways (`17–18px` `font-medium` `#F5F7FA` on dark) + inline white highlighting on key commercial facts (`100 pieces`, `never call PU genuine leather`, `China Cargo`, `live video walk-through`).
  - `L3`: Calm muted body text (`14–15px` `#A7B0BC` / `#525A66`), short scannable sentences.
  - `L4`: Quiet `13px` `IBM Plex Mono` metadata & structural keys.
- **Sharp Architectural Geometry**: Strictly `0px` corners across buttons, images, drawers, and panels (no `rounded-2xl` SaaS boxes, no floating pill badges over photos).
- **Header & Banner Integration (v11 Standard)**:
  - **Seamless Merged Fixed Header**: `SiteHeader` is `fixed inset-x-0 top-0 z-40`. At `scrollY <= 24px`, it dissolves transparently into the full-bleed Banner with a soft top vignette; on scroll (`> 24px`), it transitions smoothly (`300ms`) into deep matte obsidian (`bg-obsidian/95 backdrop-blur-md`) with a `1.5px` champagne `ScrollProgressBar`.
  - **Official Full-Color Social Dock**: All 4 official full-color icons (`FB / IG / TT / YT`) float framelessly on the header (no box cage); header `WhatsApp Cason` uses dark obsidian + champagne hairline + official green WhatsApp icon.
  - **Hero Banner Layout A (Bottom-Split)**: Full `100svh` canvas with upper ~58% open to Cason & the Baigou workshop floor; lower split features a strictly 2-line upright H1 (`Direct Bag Factory` / `in Baigou, China`) on the left and a concise lead + 1 solid champagne CTA + 1 borderless arrow link on the right; bottom 4-column metric bar has no duplicate social strip.
- **Dark ↔ Stone Transition & Photography Blending**:
  - Warm Stone `#F4F2ED` galleries on `/` and `/collection` sit inside an **Obsidian Architectural Inset Plinth** (`bg-obsidian-matte px-3 sm:px-5 lg:px-8 py-6 sm:py-8 lg:py-10`) rather than slamming edge-to-edge against `#0B0D10`.
  - Dark-ground documentary photos use `.factory-grade` (`brightness(0.9) contrast(1.06) saturate(0.74)`) + subtle edge vignette.
  - Homepage Factory Spread uses 3 strictly distinct photos (`04-qc-craft-detail.jpg`, `02-warehouse-racks.jpg`, `03-material-rolls.jpg`) with asymmetric stepped layout and zero photo duplication.
  - `/collection` uses `4:5` portrait lookbook cards; pure-white studio JPGs (`RV-BP-02`, `RV-BP-03`) dissolve cleanly into `#EAE6DE` warm stone via `blendMultiply: true` (`mix-blend-multiply`).
- **Motion & Interaction Craft (`src/components/motion-primitives.tsx` + `src/app/globals.css` + `src/app/template.tsx`)**:
  - GPU-composited only (`transform / opacity / clip-path / filter`, zero `transition-all`, zero layout-thrashing `transition-[padding]`/`transition-[width]`, zero permanent `will-change-transform`, zero scroll-jacking, zero bounce, full `motion-safe:` + `prefers-reduced-motion` gate).
  - Unified easing & duration tokens (`tailwind.config.ts` + `globals.css`): `ease-precision` (`cubic-bezier(0.22, 1, 0.36, 1)`), `ease-ui` (`cubic-bezier(0.2, 0, 0, 1)`), `duration-250`/`350` explicitly registered, interruptible enter/exit drawer transitions (`350ms` enter / `150ms` exit).
  - **Focal Mechanical Odometer (`OdometerNumber`)**: 3-tick watch-style vertical slot reel with `tabular-nums` reserved strictly for focal highlight figures (`100 pcs` MOQ on Hero, `~5,000` avg. daily shipments on Homepage Factory Wall, `6,000 m²` & `~5,000` on `/factory`). All other metrics stay calm and static.
  - **Accessibility & RTL Guarantees**: Global native `:focus-visible` (`2px` `#E8D6B0` on obsidian, `#0B0D10` on `.stone-surface`, preserved in `forced-colors: active`), full `rem` body/UI typography scale, mobile `scroll-padding-block-end` for `MobileActionBar`, WCAG 1.4.11 ≥3:1 input/control borders, APG Tabs keyboard navigation + roving `tabIndex`, portal/drawer `inert` focus trapping & focus restoration, persistent `role="status"` live announcements, Lucide icons unified to `1.5` / `1.75` stroke weights, and full RTL mirroring across gliding tab bars, drawers, rules, progress bar, and directional arrows.

### Rejected Approaches (DO NOT Repeat)
- ❌ Warm brown-black / carbon palette (`#0E0D0C`, `#161513`, `#141311`, `#F4F1EA`) — explicitly rejected as muddy compared to crisp `#0B0D10` obsidian.
- ❌ `Instrument Serif Italic` (slanted/curly serif) — explicitly rejected for harming B2B legibility.
- ❌ Rapid `0 → 6,000` count-up number animations or animating every number on the page — explicitly rejected as gimmicky; use subtle 3-tick `OdometerNumber` only on focal highlight figures.
- ❌ Forced `100svh` vertical height on non-hero sections (caused excessive empty black voids on tall monitors) or overly cramped padding — keep balanced `py-20 sm:py-24 lg:py-28`.
- ❌ Duplicate social icon strip in the Hero bottom right (already in top header).
- ❌ Solid bright-white active toggle chips on dark backgrounds, monochrome drawn social icons, boxed social docks, heavy wireframe divider grids, long text walls, or `<pre>` WhatsApp dump boxes.

---

## 4. Repository Architecture & Key Files

```text
src/
├── app/
│   ├── layout.tsx               # Instrument Serif (upright) + Archivo + IBM Plex Mono, Meta verification, Organization/WebSite JSON-LD, SiteHeader, SiteFooter, MobileActionBar
│   ├── template.tsx             # 8px GPU route-change entrance animation
│   ├── globals.css              # Minimal semantic tokens, global native :focus-visible, mobile scroll-padding, editorial photo grading, interruptible drawer/reveal CSS, RTL & reduced-motion guards
│   ├── page.tsx                 # 6-band Home: Merged Hero -> Cason Rules -> Inset Stone Lookbook -> Stepped Factory Spread -> Supply Modes -> Direct Inquiry
│   ├── collection/page.tsx      # 14 representative SKUs inside Inset Stone Plinth + filter + portal slide-over spec drawer
│   ├── factory/page.tsx         # 21:9 cinema cutting floor, valid <dl> focal odometer metrics, 7:5 asymmetric warehouse/materials spread, 4-stage QC strip
│   ├── cason/page.tsx           # Principal profile, parallax floor portraits, 4 concise commitments
│   ├── oem/page.tsx             # Ready stock vs OEM, 2x2 custom branding matrix, buyer FAQ + FAQPage JSON-LD
│   ├── contact/page.tsx         # Direct WhatsApp qualifier + email + Baigou address
│   ├── wa/route.ts              # 307 redirect /wa -> /wa/en (no-store)
│   ├── wa/[lang]/route.ts       # Dynamic 307 WhatsApp router for /wa/{en,es,ar,ru} with pool isolation & JSON telemetry log
│   ├── not-found.tsx · robots.ts · sitemap.ts
├── components/
│   ├── site-header.tsx          # Fixed transparent-to-obsidian fading header (320px-safe), frameless 4-icon TopSocialDock, ScrollProgressBar, green-icon WhatsApp CTA, focus-trapped mobile drawer
│   ├── site-footer.tsx          # Open 4-column frameless SocialMatrixGrid, compact BaigouFactoryMap, nav, inline CopyEmailButton
│   ├── baigou-factory-map.tsx   # Bespoke obsidian-champagne architectural vector map (0ms load, zero iframes, aria-hidden SVG inside labeled link, contact + footer variants)
│   ├── motion-primitives.tsx    # ScrollProgressBar (RTL-safe), MotionReveal, DrawRule, OdometerNumber (tabular-nums), ParallaxMediaFrame
│   ├── social-icons.tsx         # Official full-color SVGs (Facebook, Instagram w/ useId(), TikTok, YouTube, WhatsApp) + mono WhatsAppIcon
│   ├── social-matrix.tsx        # TopSocialDock (FB/IG/TT/YT, WCAG 2.5.3 Label-in-Name) & SocialMatrixGrid
│   ├── hero-stage.tsx           # Full 100svh Banner Layout A (bottom-split), dual-mode photo/video (reduced-motion gated + Pause/Play control), valid <dl> rail + focal 100 pcs odometer
│   ├── atmospheric-backdrop.tsx # Banner-language 3-panel factory triptych & single material-roll obsidian backdrops
│   ├── cason-rules-stage.tsx    # Parallax Cason portrait + 01–04 GPU-composited rotating-plus accordion with aria-controls & inline white fact highlights
│   ├── collection-lookbook.tsx  # Warm stone #F4F2ED APG Tabs lookbook with gliding vertical bar, 4% giant watermark & grounded cutouts
│   ├── collection-browser.tsx   # /collection 4:5 portrait grid (single-stop cards, role="group" filters + polite status region), mix-blend-multiply & portal focus-trapped spec drawer
│   ├── supply-mode-stage.tsx    # APG Tabs switcher with RTL-safe GPU gliding champagne underline + elevated L2 spec table + staggered 01–04 process track
│   ├── whatsapp-qualifier.tsx   # Seamless interactive WhatsApp brief builder (role="group", WCAG 1.4.11 borders, country-name autocomplete, polite status region) + frameless contact desk
│   ├── copy-email-button.tsx    # 1-click copy email (inline & compact variants) with reduced-motion-safe icon morph + role="status" announcement
│   ├── faq-accordion.tsx        # Frameless numbered /oem GPU-composited FAQ accordion with aria-controls & rotating-plus morph
│   └── mobile-action-bar.tsx    # Fixed mobile <aside> bottom WhatsApp + Copy Email bar (inert when hidden)
├── content/en.ts                # All English editorial copy (unified "water-repellent" terminology & sentence-case CTAs)
├── lib/
│   ├── whatsapp-routing.ts      # Risk-isolated & load-balanced WhatsApp pools (WA_POOL_PRIMARY / WA_POOL_ROTATION / WA_POOL_DISABLED) + EN/ES/AR/RU prefilled prompts
│   └── json-ld.ts               # Organization/LocalBusiness + WebSite @graph & FAQPage JSON-LD builders
└── data/
    ├── site.ts                  # Brand constants, WhatsApp URL builders, all 4 active social channels, nav items, confirmed No. 378 address
    ├── catalog.ts               # 4 core categories + 14 curated SKU specs (with isCutout & blendMultiply flags)
    └── media-manifest.ts        # Central paths for all photos + hero.videoEnabled toggle
public/
├── llms.txt                     # Concise AI-crawler factory & catalog brief (ChatGPT / Perplexity / Claude)
└── media/                       # Real optimized photos + public/media/README.md (1:1 replacement map)
```

---

## 5. Windows / Local Engineering Gotchas

1. **Always use `npm.cmd`** in Windows PowerShell 5.1 (`& npm.cmd run build`, `& npm.cmd run typecheck`, `& npm.cmd run lint`, `& npm.cmd run dev`) — `npm.ps1` is blocked by execution policy.
2. **Stop `next dev` before running `next build`**: Running `next build` while `next dev` is alive on Windows can hit `.next` file locks.
3. **Benign Next.js SWC Warning**: `next build` logs `@next/swc-win32-x64-msvc` fallback to WASM — this is harmless; build succeeds with exit code `0`.
4. **Tailwind CSS v3 Opacity & Spacing**: Only multiples of `5` (`0, 5, 10, ... 100`) exist by default for opacity modifiers (or use arbitrary brackets `border-white/[0.08]`), and spacing jumps `20` → `24` (no `py-22`).
5. **File Encoding**: Always save source files as **UTF-8 without BOM**.
6. **Visual Verification**: If capturing mobile `390px` screenshots in headless Edge on Windows, use Chrome DevTools Protocol (`Emulation.setDeviceMetricsOverride`) because OS minimum window width clamps `--window-size=390,844` to ~500px.

---

## 6. Future Next Steps (When Ready)

1. **Future Multi-Language Expansion**:
   - Duplicate `src/content/en.ts` into additional language packs (`ES`, `AR` RTL, `RU`, etc.) when Cason provides localized copy; RTL-safe logical utilities (`start`/`end`/`ps`/`pe` + `<bdi>` on phone numbers) are already wired.
2. **Future Media Upgrade (1:1 Drop-In, Zero Code Edits)**:
   - Replace placeholder real photos in `public/media/` following `public/media/README.md`.
   - When a cinema-grade 6–10s silent workshop video (`public/media/hero/hero-loop.mp4`, ≤6MB, 1080p) is ready, set `hero.videoEnabled: true` in `src/data/media-manifest.ts`.

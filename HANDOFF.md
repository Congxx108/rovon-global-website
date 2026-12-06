# CASON / ROVON Global (`rovonglobal.com`) — AI Agent & Project Handoff

> **Purpose**: Single source of truth for handing this repository off to a new conversation or a new AI coding agent. Read this file first before making any design, copy, media, or deployment changes.

---

## 1. Current Project Status (Ready for Preview or Deploy)

- **Workspace Path**: `D:\文档\ROVON 独立站项目`
- **Git Branch**: Currently on `main` (**all v11 editorial + motion redesign changes are in the working tree — NOT yet committed or pushed to GitHub/Vercel**).
- **Legacy Backup**: Pre-redesign v1 codebase is safely preserved in local branch `backup/legacy-v1` (commit `c8016c6`).
- **Remote / Hosting**: `origin` → `https://github.com/Congxx108/rovon-global-website.git` (auto-deploys to Vercel → `https://rovonglobal.com` once `main` is pushed).
- **Latest Verified State (v11)**:
  - `npm.cmd run build`: **Pass** (all 6 routes prerendered cleanly as static HTML).
  - `npm.cmd run typecheck` (`tsc --noEmit`): **0 errors**.
  - `npm.cmd run lint` (`eslint .`): **0 warnings / 0 errors**.
  - Taste Skill `copy-lint.mjs` across all 6 built routes: **`0 FAIL`**.
  - Seamless fixed header (`SiteHeader`) transparently merges into Hero/page banners at top (`scrollY <= 24px`) and smoothly transitions to deep matte obsidian (`bg-obsidian/95 backdrop-blur-md`) on scroll.
  - Hero Banner Layout A (bottom-split: left strictly 2-line H1 `Direct Bag Factory / in Baigou, China`, right lead + 1 solid CTA + 1 arrow link, clean 4-column proof rail with zero duplicate social strip).
  - Mechanical slot-reel `OdometerNumber` (3-tick roll) reserved strictly for focal highlight figures (`100 pcs` MOQ on Hero, `~5,000` daily dispatch on Factory Wall, `6,000 m²` & `~5,000` on `/factory`).
  - 4-tier typographic emphasis (`L1` Serif+Champagne / `L2` elevated white takeaways & inline highlights / `L3` muted body / `L4` mono meta) with upright-only `Instrument Serif`.

---

## 2. Immutable Brand & Business Facts (NEVER Violate)

1. **Brand Positioning**: **Cason's personal IP first, ROVON factory backing second** (`CASON / ROVON`).
   - **`VANTO KARO` is permanently abandoned** — never mention it anywhere in code, copy, metadata, or docs.
2. **Official Contact & Address** (`src/data/site.ts`):
   - **WhatsApp**: `+86 153 0260 5504` (primary B2B conversion channel, pre-filled brief via `WhatsAppQualifier`).
   - **Email**: `cason@rovonglobal.com` (1-click copy + `mailto:`, zero backend forms, no PDF catalog downloads).
   - **Factory Address**: `No. 376, Wuyi East Road, Baigou Town, Gaobeidian City, Hebei, China` (**never** `No. 378`).
   - **Social Channels**:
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
5. **Language / i18n**: English-first, structured in `src/content/en.ts` so future `ES`, `AR` (RTL-safe `start`/`end` Tailwind logical utilities + `<bdi>` on phone numbers already applied), and `RU` can be added cleanly.

---

## 3. Approved Design System & Aesthetic Mandate

Cason's core aesthetic mandate: **「简洁、克制、灵动、高级 · 突出主体，主次分明 · 浑然一体」**

### Palette (Locked — Do NOT Shift to Warm Brown/Taupe!)
- **Primary Dark Canvas (Matte Obsidian)**: `#0B0D10` (`bg-obsidian`, `bg-obsidian-matte`)
- **Elevated Dark Surface**: `#12151B` (`bg-obsidian-surface`), `#181C24` (`bg-obsidian-elevated`)
- **Product Gallery Light Ground (Warm Architectural Stone)**: `#F4F2ED` (`bg-stone-gallery`), plinth `#EAE6DE` (`bg-stone-plinth`)
- **Brand Accent (Champagne Gold)**: `#E8D6B0` (`text-champagne`, `bg-champagne`), hover `#F2E5C9` (`champagne-hover`)
- **Ink Tokens**: `#F5F7FA` (`ink-light`), `#A9B1BC` (`ink-secondary`), `#7A828E` (`ink-meta`) on dark; `#111317` (`ink-dark`), `#52555B` (`ink-muted`), `#6E6A63` (`ink-inactive`, ≥4.8:1 contrast on `#F4F2ED`) on light stone.

### Typography, Geometry & Visual Discipline
- **Font Trio (`next/font/google` in `src/app/layout.tsx`)**:
  - **Display Serif**: `Instrument Serif` (weight `400` **upright normal only** — italic cursive explicitly rejected for B2B legibility) for H1, H2, editorial index titles, and metric numerals; use champagne `#E8D6B0` color contrast instead of italics.
  - **Body & UI Sans**: `Archivo` (weights `400 / 500 / 600`) — crisp industrial readability. Never switch back to `Inter`.
  - **Technical Mono**: `IBM Plex Mono` (weights `400 / 500`) for SKU codes (`RV-TR-01`), dimensions, and coordinate labels.
- **Sharp Architectural Geometry**: Strictly `0px` corners across buttons, images, and panels (no `rounded-2xl` SaaS boxes, no floating pill badges over photos).
- **Editorial Photography & Cutout Blending (v8 Standard)**:
  - Dark-ground documentary photos use `.factory-grade` (`brightness(0.9) contrast(1.06) saturate(0.74)`) + subtle edge vignette to integrate bright workshop ceilings and high-saturation racks seamlessly into `#0B0D10`.
  - Homepage Factory Wall displays 3 strictly distinct photos (`04-qc-craft-detail.jpg`, `02-warehouse-racks.jpg`, `03-material-rolls.jpg`) with zero duplication of Hero or warehouse aisles, plus a single darkroom film-develop transition (`FilmDevelopFrame`).
  - `/collection` uses `4:5` portrait lookbook cards; pure-white studio JPGs (`RV-BP-02`, `RV-BP-03`) dissolve seamlessly into `#EAE6DE` warm stone plinths via `blendMultiply: true` (`mix-blend-multiply`).
- **Frameless & Minimal-Divider Layout (v7 Standard)**:
  - **Header**: Official full-color platform icons (`Facebook #1877F2`, `Instagram` multi-stop gradient, `TikTok #25F4EE/#FE2C55/#FFFFFF`, `WhatsApp #25D366`) float **framelessly** on the solid `#0B0D10` obsidian header (no outer box cage around `FB / IG / TT`). Header `WhatsApp Cason` uses dark obsidian + champagne hairline + green official WhatsApp icon so it does not compete with the solid champagne primary Hero CTA.
  - **De-lined Sections**: Separate sections and content via **typography contrast, negative space, and surface/backdrop shifts** (Matte Obsidian ↔ Warm Stone `#F4F2ED` ↔ Banner-style 3-panel factory triptych & material-roll atmospheric backdrops) rather than horizontal/vertical divider grids or boxed wireframes.
- **Single-Accent Discipline**: Solid champagne gold fill (`bg-champagne text-obsidian`) is reserved exclusively for primary conversion CTAs. Active selectors/chips use translucent champagne tint (`border-champagne/80 bg-champagne/15 text-champagne`), and `SupplyModeStage` uses frameless underlined tabs.
- **No Scroll-Jacking / No Fade-In Slop**: Above-the-fold hero uses clean mount reveal only; lower sections render immediately with sharp micro-interactions (`press-scale`, sibling spotlight dimming, subtle image hover zoom).

### Rejected Approaches (DO NOT Repeat)
- ❌ Warm brown-black / carbon palette (`#0E0D0C`, `#161513`, `#141311`, `#F4F1EA`) — explicitly rejected by Cason as muddy compared to crisp `#0B0D10` obsidian.
- ❌ Solid bright-white active toggle chips on dark backgrounds — rejected.
- ❌ Monochrome drawn social icons or boxed/bordered social icon dock in the top header — rejected.
- ❌ Heavy horizontal/vertical divider lines, 4-sided wireframe cages, or boxed `+`/`-` accordion buttons — rejected.
- ❌ Long text walls, 4-box AI stat strips, `A. B.` fragment headings, em-dash spam, or `<pre>` WhatsApp message dump boxes — rejected.

---

## 4. Repository Architecture & Key Files

```text
src/
├── app/
│   ├── layout.tsx               # Archivo font, global metadata, SiteHeader, SiteFooter, MobileActionBar
│   ├── globals.css              # Design tokens, grain-overlay, factory-grade, product-ground-shadow, social spotlight CSS
│   ├── page.tsx                 # 6-band Home: Hero -> Cason Rules -> Stone Lookbook -> Factory Wall -> Supply Modes -> Direct Inquiry
│   ├── collection/page.tsx      # 14 representative SKUs with category filter + spec modal
│   ├── factory/page.tsx         # Baigou sewing lines, 6,000 m² warehouse, materials & 4-stage QC
│   ├── cason/page.tsx           # Personal principal page, 4 rules, live video walk-through CTA
│   ├── oem/page.tsx             # Ready stock vs OEM, branding methods, buyer FAQ
│   ├── contact/page.tsx         # Direct WhatsApp qualifier + email + Baigou address
│   ├── not-found.tsx · robots.ts · sitemap.ts
├── components/
│   ├── site-header.tsx          # Solid #0B0D10 sticky header, frameless TopSocialDock, green-icon WhatsApp CTA, mobile drawer
│   ├── site-footer.tsx          # Open 4-column frameless SocialMatrixGrid, nav, inline CopyEmailButton
│   ├── social-icons.tsx         # Official full-color SVGs (Facebook, Instagram w/ useId(), TikTok, YouTube, WhatsApp) + mono WhatsAppIcon
│   ├── social-matrix.tsx        # TopSocialDock, HeroSocialRail, SocialMatrixGrid
│   ├── hero-stage.tsx           # Zero-product real floor Hero, dual-mode photo/video container, seamless gradient bottom proof bar
│   ├── atmospheric-backdrop.tsx # Banner-language 3-panel factory triptych & single material-roll obsidian backdrops
│   ├── cason-rules-stage.tsx    # Cason workshop photo + minimal frameless 4-rule accordion
│   ├── collection-lookbook.tsx  # Warm stone #F4F2ED interactive 4-category lookbook with contact shadows
│   ├── collection-browser.tsx   # /collection filterable catalog + lightbox detail drawer
│   ├── supply-mode-stage.tsx    # Frameless underlined Ready Stock / OEM switcher + 4-step process track
│   ├── whatsapp-qualifier.tsx   # Seamless 3-row interactive WhatsApp brief builder + frameless right contact desk
│   ├── copy-email-button.tsx    # 1-click copy email with animated icon morph
│   ├── faq-accordion.tsx        # Frameless /oem FAQ accordion
│   └── mobile-action-bar.tsx    # Fixed mobile bottom WhatsApp + Copy Email bar
├── content/en.ts                # All English editorial copy (passed Taste Skill copy-lint: 0 FAIL, 0 WARN)
└── data/
    ├── site.ts                  # Brand constants, WhatsApp URL builders, social channels, nav items
    ├── catalog.ts               # 4 core categories + 14 curated SKU specs
    └── media-manifest.ts        # Central paths for all photos + hero.videoEnabled toggle
public/media/                    # Real optimized photos + public/media/README.md (1:1 replacement map)
```

---

## 5. Windows / Local Engineering Gotchas

1. **Always use `npm.cmd`** in Windows PowerShell 5.1 (`& npm.cmd run build`, `& npm.cmd run typecheck`, `& npm.cmd run lint`, `& npm.cmd run dev`) — `npm.ps1` is blocked by execution policy.
2. **Benign Next.js SWC Warning**: `next build` logs `@next/swc-win32-x64-msvc` fallback to WASM — this is harmless; build succeeds with exit code `0`.
3. **Tailwind CSS v3 Opacity Modifiers**: Only multiples of `5` (`0, 5, 10, 15, ... 95, 100`) exist by default in Tailwind v3. Always use multiples of 5 (e.g., `bg-champagne/15`, `border-white/15`) or arbitrary brackets (`border-white/[0.06]`) — never bare `/12`, `/14`, `/96` which silently fail to compile!
4. **File Encoding**: Always save source files as **UTF-8 without BOM** (avoid Windows PowerShell 5.1 `Set-Content` without explicit UTF-8).
5. **Visual Verification**: If capturing mobile `390px` screenshots in headless Edge on Windows, use Chrome DevTools Protocol (`Emulation.setDeviceMetricsOverride`) because OS minimum window width clamps `--window-size=390,844` to ~500px.

---

## 6. Pending Next Steps for the Next Session

1. **User Interactive Preview or Production Deploy**:
   - **Option A (Local Preview)**: Run `& npm.cmd run dev` so Cason can test hover/click states in his browser at `http://localhost:3000`.
   - **Option B (Deploy to Production)**: Once Cason approves, commit all staged changes on `main` and `git push origin main` to trigger Vercel deploy to `rovonglobal.com`. (Never commit/push without explicit approval.)
2. **Future Media Upgrade (1:1 Drop-In, Zero Code Edits)**:
   - Replace placeholder real photos in `public/media/` following `public/media/README.md`.
   - When a cinema-grade 6–10s silent workshop video (`public/media/hero/hero-loop.mp4`, ≤6MB, 1080p) is ready, set `hero.videoEnabled: true` in `src/data/media-manifest.ts`.
3. **Optional Post-Launch Additions**:
   - Add multi-language routing (`ES`, `AR` RTL, `RU`) duplicating `src/content/en.ts`.

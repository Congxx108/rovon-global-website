# CASON / ROVON — Direct China Bag Factory Website

Architectural B2B website for **Cason** and **ROVON Global** (`rovonglobal.com`), rooted in Baigou, Hebei, China.

## Core Architecture
- **AI Agent / New Session Handoff**: Read [`HANDOFF.md`](./HANDOFF.md) first for full design guardrails, business facts, motion system, file map, and deployment status.
- **Stack**: Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS
- **Design Language**: Matte Obsidian (`#0B0D10`) + Obsidian-Framed Warm Architectural Stone (`#F4F2ED`) Product Stage + Champagne Gold (`#E8D6B0`) Micro-Accents + Upright `Instrument Serif` / `Archivo` / `IBM Plex Mono` Trio + Merged Transparent-to-Obsidian Fixed Header + Frameless Official Full-Color Platform Icons
- **Routes**: `/` · `/collection` · `/factory` · `/cason` · `/oem` · `/contact` · `/wa/{en,es,ar,ru}` (dynamic `307` WhatsApp router) · `/llms.txt`
- **Legacy Backup**: Original pre-redesign codebase preserved in Git branch `backup/legacy-v1`

## Updating Media & Links (No Layout Code Needed)
- **Replace Photos / Drop-In Hero Video**: Replace files inside `public/media/` following `public/media/README.md`. To enable a silent Hero video loop, add `public/media/hero/hero-loop.mp4` and set `hero.videoEnabled = true` in `src/data/media-manifest.ts`.
- **Social Channels & Contact**: Edit `src/data/site.ts` (Primary WhatsApp `+86 153 0260 5504`, `cason@rovonglobal.com`, `No. 378, Wuyi East Road, Baigou`, active Facebook / Instagram / TikTok / YouTube).
- **WhatsApp Dynamic Rotation Pools**: Configure Vercel env vars `WA_POOL_ROTATION` (4-number pool for `/wa/{en,es,ar,ru}`), `WA_POOL_PRIMARY` (`?pool=primary` / `?src=web`), optional `WA_POOL_{EN,ES,AR,RU}`, or `WA_POOL_DISABLED` (emergency removal) without changing code or public links. See `src/lib/whatsapp-routing.ts`.
- **Curated Catalog**: Edit `src/data/catalog.ts`.

## Local Development
```bash
npm install
npm run dev
npm run typecheck
npm run build
```

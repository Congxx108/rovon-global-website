# ROVON Media Replacement Guide (1:1 Shot List)

Replace any placeholder image below with a newly photographed file using the **exact same filename**—zero code edits required.

## Hero (Dual-Mode Photo + Drop-in Video)
- `hero/hero-poster.jpg` — `16:9` (≥2400px wide). Keep Cason and the main workshop floor centered in the upper ~60% of the frame; leave clean depth along the lower ~35% for the bottom-split headline, CTA, and 4-column proof rail.
- `hero/hero-loop.mp4` — Optional `16:9`, 1080p, muted, ≤6MB, 6–10s slow steady walk-through. Once added, set `hero.videoEnabled: true` in `src/data/media-manifest.ts`.

## Cason Principal Portraits
- `cason/cason-floor-portrait.jpg` — `4:5` or `4:4.6` vertical documentary shot on the workshop floor (head positioned in upper-middle third).
- `cason/cason-inspecting.jpg` — `3:2` horizontal shot inspecting stitching/zippers.

## Factory Documentary Chapters
- `factory/04-qc-craft-detail.jpg` — Primary wide industrial cutting/workshop shot (`21:9` on `/factory` cinema hero and `16:11` on Homepage Factory Spread).
- `factory/02-warehouse-racks.jpg` — `16:10` or `3:2` 6,000 m² high-bay finished warehouse.
- `factory/03-material-rolls.jpg` — `4:3` or `16:10` raw PU, coated fabric & Oxford rolls.
- `factory/01-sewing-lines.jpg` — `4:3` or `16:9` wide perspective of the 50 sewing lines (used on `/factory` secondary spread and `/cason` backdrop).
- `factory/05-packing-cargo.jpg` — Optional `4:3` export cartons / China Cargo dispatch shot (reserved in `media-manifest.ts` for future replacement with a distinct carton-loading photo).

## Core 4 Category & Curated Collection Placeholders
- `catalog/hero-travel.png`, `hero-backpack.png`, `hero-crossbody.png`, `hero-chest.jpg`
- `catalog/items/rv-tr-01..04`, `rv-bp-01..03`, `rv-cb-01..04`, `rv-cw-01..03`
  - Transparent PNG cutouts (`isCutout: true` in `src/data/catalog.ts`) float cleanly on the `#EAE6DE` warm stone plinth with grounded contact shadows.
  - Pure-white `#FFFFFF` studio JPGs (`blendMultiply: true` in `src/data/catalog.ts`, currently `rv-bp-02` & `rv-bp-03`) dissolve seamlessly into the `#EAE6DE` warm stone plinth via `mix-blend-multiply`.
  - Full-frame editorial JPGs (`isCutout: false`) fill the `4:5` portrait lookbook frame edge-to-edge with a crisp `1px` inset outline.

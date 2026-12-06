# ROVON Media Replacement Guide (1:1 Shot List)

Replace any placeholder image below with a newly photographed file using the **exact same filename**—zero code edits required.

## Hero (Dual-Mode Photo + Drop-in Video)
- `hero/hero-poster.jpg` — `16:9` (≥2400px wide). Keep subject/lines weighted to the right 60%; leave dark depth on the left 40% for typography.
- `hero/hero-loop.mp4` — Optional `16:9`, 1080p, muted, ≤6MB, 6–10s slow steady walk-through. Once added, set `hero.videoEnabled: true` in `src/data/media-manifest.ts`.

## Cason Principal Portraits
- `cason/cason-floor-portrait.jpg` — `4:5` vertical documentary shot on the workshop floor.
- `cason/cason-inspecting.jpg` — `3:2` horizontal shot inspecting stitching/zippers.

## Factory Documentary Chapters
- `factory/01-sewing-lines.jpg` — `16:9` wide perspective of the 50 sewing lines.
- `factory/02-warehouse-racks.jpg` — `16:10` or `3:2` 6,000 m² high-bay finished warehouse.
- `factory/03-material-rolls.jpg` — `16:10` or `4:3` raw PU, coated fabric & Oxford rolls.
- `factory/04-qc-craft-detail.jpg` — `3:2` close-up of zippers, stitching, and waterproof fabric.
- `factory/05-packing-cargo.jpg` — `4:3` export cartons / China Cargo dispatch.

## Core 4 Category & Curated Collection Placeholders
- `catalog/hero-travel.png`, `hero-backpack.png`, `hero-crossbody.png`, `hero-chest.jpg`
- `catalog/items/rv-tr-01..04`, `rv-bp-01..03`, `rv-cb-01..04`, `rv-cw-01..03`
  - Transparent PNG cutouts (`isCutout: true` in `src/data/catalog.ts`) float cleanly on the `#EAE6DE` warm stone plinth.
  - Full-frame studio/editorial JPGs (`isCutout: false`) fill the frame edge-to-edge with a crisp `1px` inset outline.

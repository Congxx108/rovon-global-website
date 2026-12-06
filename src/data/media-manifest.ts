/**
 * 1:1 Media Manifest & Photography Replacement Registry
 * -----------------------------------------------------
 * Every visual slot across rovonglobal.com maps directly to a deterministic file
 * inside /public/media/. When you shoot new cinema-grade photography or a silent
 * 6–10s Hero ambient video, drop the replacement file into the exact same path
 * (and set hero.videoEnabled = true for the video loop) — zero layout edits needed.
 */

export const mediaManifest = {
  hero: {
    poster: "/media/hero/hero-poster.jpg",
    video: "/media/hero/hero-loop.mp4",
    // Flip to true once /public/media/hero/hero-loop.mp4 (1080p, muted, <= 6MB, 6–10s) is uploaded
    videoEnabled: false,
    alt: "Cason standing in the center of the ROVON bag manufacturing sewing floor in Baigou, China",
  },
  cason: {
    floorPortrait: "/media/cason/cason-floor-portrait.jpg",
    floorPortraitAlt: "Cason inspecting bulk black bags on the ROVON production line",
    inspecting: "/media/cason/cason-inspecting.jpg",
    inspectingAlt: "Cason reviewing stitching quality directly beside a sewing workstation",
  },
  factory: {
    sewingLines: "/media/factory/01-sewing-lines.jpg",
    sewingLinesAlt: "ROVON 50-line sewing workshop operating in Baigou, Hebei",
    warehouseRacks: "/media/factory/02-warehouse-racks.jpg",
    warehouseRacksAlt: "ROVON 6,000 square meter high-bay finished bag stock warehouse",
    materialRolls: "/media/factory/03-material-rolls.jpg",
    materialRollsAlt: "Stacked PU, coated fabric, Oxford, and nylon material rolls in raw material storage",
    qcCraftDetail: "/media/factory/04-qc-craft-detail.jpg",
    qcCraftDetailAlt: "Production machinery and line inspection inside ROVON workshop",
    packingCargo: "/media/factory/05-packing-cargo.jpg",
    packingCargoAlt: "Wrapped bulk cartons and ready-stock inventory staged for China Cargo dispatch",
  },
  categories: {
    travel: "/media/catalog/hero-travel.png",
    backpack: "/media/catalog/hero-backpack.png",
    crossbody: "/media/catalog/hero-crossbody.png",
    chest: "/media/catalog/hero-chest.jpg",
  },
} as const;

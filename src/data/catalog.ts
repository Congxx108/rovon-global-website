export type CategorySlug = "travel" | "backpack" | "crossbody" | "chest";

export interface CategoryMeta {
  slug: CategorySlug;
  index: string;
  name: string;
  shortName: string;
  tagline: string;
  materials: string;
  moqNote: string;
  heroImage: string;
  isCutout: boolean;
}

export interface ProductItem {
  code: string;
  name: string;
  category: CategorySlug;
  categoryLabel: string;
  image: string;
  isCutout: boolean;
  /** Dissolve pure-white studio JPG backdrops into warm stone plinth via mix-blend-multiply */
  blendMultiply?: boolean;
  material: string;
  waterResistance: string;
  structure: string;
  dimensions: string;
  moq: string;
  supplyMode: "Ready Stock & OEM" | "Ready Stock / Mixed OK" | "OEM / Custom Logo";
  customOptions: string[];
  notes: string;
}

export const coreCategories: CategoryMeta[] = [
  {
    slug: "travel",
    index: "01",
    name: "Travel & Duffel Bags",
    shortName: "Travel & Duffel",
    tagline: "Structured weekenders, gym duffels, and short-haul carryalls built for heavy daily transit.",
    materials: "Matte PU · Coated Film Fabric · Heavy Oxford",
    moqNote: "MOQ 100 pcs · Single or Mixed",
    heroImage: "/media/catalog/hero-travel.png",
    isCutout: true,
  },
  {
    slug: "backpack",
    index: "02",
    name: "Backpacks",
    shortName: "Backpacks",
    tagline: "Clean architectural commuter and laptop packs with reinforced shoulder straps and structured panels.",
    materials: "Coated Oxford · Ballistic Nylon · Matte PU",
    moqNote: "MOQ 100 pcs · Single or Mixed",
    heroImage: "/media/catalog/hero-backpack.png",
    isCutout: true,
  },
  {
    slug: "crossbody",
    index: "03",
    name: "Shoulder & Crossbody",
    shortName: "Crossbody",
    tagline: "Daily urban messengers and vertical shoulder bags engineered for crisp shape retention and high sell-through.",
    materials: "Water-Repellent Coated Fabric · Textured PU · Nylon",
    moqNote: "MOQ 100 pcs · Single or Mixed",
    heroImage: "/media/catalog/hero-crossbody.png",
    isCutout: true,
  },
  {
    slug: "chest",
    index: "04",
    name: "Chest & Waist Bags",
    shortName: "Chest & Waist",
    tagline: "High-velocity ergonomic slings and compact waist packs built for repeat wholesale replenishment.",
    materials: "Coated Matte Nylon · High-Density Oxford · PU Trim",
    moqNote: "MOQ 100 pcs · Single or Mixed",
    heroImage: "/media/catalog/hero-chest.jpg",
    isCutout: false,
  },
];

export const curatedProducts: ProductItem[] = [
  // 01. Travel & Duffel
  {
    code: "RV-TR-01",
    name: "Architectural Matte Black Duffel",
    category: "travel",
    categoryLabel: "Travel & Duffel",
    image: "/media/catalog/items/rv-tr-01.png",
    isCutout: true,
    material: "Matte Film-Coated Fabric + Reinforced Webbing",
    waterResistance: "Water-repellent exterior coating",
    structure: "Wide-mouth main bay, separate shoe compartment, detachable shoulder strap",
    dimensions: "48 × 25 × 24 cm (Reference Spec)",
    moq: "100 pcs (Mix OK)",
    supplyMode: "Ready Stock & OEM",
    customOptions: ["Metal logo plate", "Debossed PU patch", "Custom zipper pulls", "Colorway batching"],
    notes: "Representative factory build. Request current ready-stock colors and bulk spec sheet via WhatsApp.",
  },
  {
    code: "RV-TR-02",
    name: "Sand-Stone Weekender Carryall",
    category: "travel",
    categoryLabel: "Travel & Duffel",
    image: "/media/catalog/items/rv-tr-02.png",
    isCutout: true,
    material: "High-Density Oxford + Contrast PU Base Trim",
    waterResistance: "Splash-resistant finish",
    structure: "Reinforced double handles, side zip pockets, structured base panel",
    dimensions: "50 × 26 × 25 cm (Reference Spec)",
    moq: "100 pcs (Mix OK)",
    supplyMode: "Ready Stock & OEM",
    customOptions: ["Woven brand label", "Silicone patch", "Custom strap webbing"],
    notes: "Balanced weight-to-volume silhouette popular across wholesale retail stores.",
  },
  {
    code: "RV-TR-03",
    name: "Twin-Pocket Transit Holdall",
    category: "travel",
    categoryLabel: "Travel & Duffel",
    image: "/media/catalog/items/rv-tr-03.jpg",
    isCutout: false,
    material: "Dense Matte Nylon + Heavy-Gauge Dual Zippers",
    waterResistance: "Water-repellent surface",
    structure: "Twin front quick-access zip bays, luggage trolley sleeve, padded grip wrap",
    dimensions: "49 × 24 × 27 cm (Reference Spec)",
    moq: "100 pcs (Mix OK)",
    supplyMode: "Ready Stock / Mixed OK",
    customOptions: ["Private-label metal tag", "Inner lining print", "Hangtag & polybag"],
    notes: "Built for multi-day business trips and high-margin retail displays.",
  },
  {
    code: "RV-TR-04",
    name: "Reflective-Trim Gym & Travel Duffel",
    category: "travel",
    categoryLabel: "Travel & Duffel",
    image: "/media/catalog/items/rv-tr-04.jpg",
    isCutout: false,
    material: "Water-Repellent Coated Film Fabric + Matte Hardware",
    waterResistance: "Water-resistant coated panel",
    structure: "Front organizer zip bay, wet/dry separation pocket, dual heavy webbing straps",
    dimensions: "47 × 23 × 25 cm (Reference Spec)",
    moq: "100 pcs (Mix OK)",
    supplyMode: "Ready Stock & OEM",
    customOptions: ["Screen-print logo", "Rubber zipper pull", "Custom reflective trim"],
    notes: "Clean dark exterior with reliable zipper alignment tested at final QC.",
  },

  // 02. Backpacks
  {
    code: "RV-BP-01",
    name: "Structured Commuter Laptop Pack",
    category: "backpack",
    categoryLabel: "Backpacks",
    image: "/media/catalog/items/rv-bp-01.png",
    isCutout: true,
    material: "Matte Coated Oxford + PU Front Reinforcement",
    waterResistance: "Water-repellent coated body",
    structure: "Padded 15.6-inch laptop bay, clean hidden front zip, ergonomic mesh back panel",
    dimensions: "44 × 30 × 15 cm (Reference Spec)",
    moq: "100 pcs (Mix OK)",
    supplyMode: "Ready Stock & OEM",
    customOptions: ["Matte metal logo", "Debossed PU badge", "Custom interior dividers"],
    notes: "Core flagship silhouette designed to hold crisp box geometry even when half-loaded.",
  },
  {
    code: "RV-BP-02",
    name: "Urban Business Pro Backpack",
    category: "backpack",
    categoryLabel: "Backpacks",
    image: "/media/catalog/items/rv-bp-02.jpg",
    isCutout: false,
    blendMultiply: true,
    material: "Textured High-Density Oxford + PU Bottom Guard",
    waterResistance: "Splash-resistant weave",
    structure: "Dual main compartments, quick-grab top pocket, reinforced stitch load points",
    dimensions: "45 × 31 × 16 cm (Reference Spec)",
    moq: "100 pcs (Mix OK)",
    supplyMode: "Ready Stock & OEM",
    customOptions: ["OEM logo plate", "Custom hardware finish", "Export carton marking"],
    notes: "Reliable year-round reorder model for distributors and corporate gifting.",
  },
  {
    code: "RV-BP-03",
    name: "Multi-Bay Everyday Utility Pack",
    category: "backpack",
    categoryLabel: "Backpacks",
    image: "/media/catalog/items/rv-bp-03.jpg",
    isCutout: false,
    blendMultiply: true,
    material: "Matte Film Fabric + Ripstop Nylon Side Pockets",
    waterResistance: "Water-repellent front shell",
    structure: "Layered organizer pockets, side compression straps, bar-tack reinforced shoulder straps",
    dimensions: "46 × 31 × 17 cm (Reference Spec)",
    moq: "100 pcs (Mix OK)",
    supplyMode: "Ready Stock / Mixed OK",
    customOptions: ["Woven patch", "Custom pull cords", "Color assortment"],
    notes: "Engineered for heavy daily use with double-stitched top handle anchorage.",
  },

  // 03. Shoulder & Crossbody
  {
    code: "RV-CB-01",
    name: "Minimalist Matte Vertical Crossbody",
    category: "crossbody",
    categoryLabel: "Shoulder & Crossbody",
    image: "/media/catalog/items/rv-cb-01.png",
    isCutout: true,
    material: "Smooth Matte PU + High-Density Polyester Lining",
    waterResistance: "Wipe-clean water-resistant PU",
    structure: "Slim architectural profile, front slip zip, adjustable nylon shoulder webbing",
    dimensions: "26 × 21 × 7 cm (Reference Spec)",
    moq: "100 pcs (Mix OK)",
    supplyMode: "Ready Stock & OEM",
    customOptions: ["Blind debossed logo", "Gunmetal hardware", "Custom strap weave"],
    notes: "Clean unbranded-ready face ideal for private-label wholesale brands.",
  },
  {
    code: "RV-CB-02",
    name: "Graphite Check Structured Messenger",
    category: "crossbody",
    categoryLabel: "Shoulder & Crossbody",
    image: "/media/catalog/items/rv-cb-02.png",
    isCutout: true,
    material: "Embossed Geometric PU + Heavy Zip Closure",
    waterResistance: "Water-resistant textured PU",
    structure: "Structured rectangular silhouette, interior tablet divider, rear security zip",
    dimensions: "27 × 22 × 8 cm (Reference Spec)",
    moq: "100 pcs (Mix OK)",
    supplyMode: "Ready Stock & OEM",
    customOptions: ["Custom metal plaque", "Branded zipper pullers", "Dust bag packaging"],
    notes: "Distinct tactile pattern with high perceived retail value and strong repeat demand.",
  },
  {
    code: "RV-CB-03",
    name: "Wide-Format Daily Utility Messenger",
    category: "crossbody",
    categoryLabel: "Shoulder & Crossbody",
    image: "/media/catalog/items/rv-cb-03.jpg",
    isCutout: false,
    material: "Washed Matte Nylon + Reinforced Seam Binding",
    waterResistance: "Water-repellent nylon shell",
    structure: "Horizontal carry capacity, twin front pleated pockets, wide comfort strap",
    dimensions: "34 × 24 × 11 cm (Reference Spec)",
    moq: "100 pcs (Mix OK)",
    supplyMode: "Ready Stock / Mixed OK",
    customOptions: ["Silicone brand patch", "Custom label", "Multi-color pack"],
    notes: "Lightweight relaxed silhouette built for urban commuting and retail variety packs.",
  },
  {
    code: "RV-CB-04",
    name: "Compact Ripstop Everyday Crossbody",
    category: "crossbody",
    categoryLabel: "Shoulder & Crossbody",
    image: "/media/catalog/items/rv-cb-04.jpg",
    isCutout: false,
    material: "Grid Ripstop Oxford + Smooth Heavy-Tooth Zippers",
    waterResistance: "Splash-resistant finish",
    structure: "Top grab handle, 3 tiered zip compartments, abrasion-resistant base",
    dimensions: "24 × 19 × 8 cm (Reference Spec)",
    moq: "100 pcs (Mix OK)",
    supplyMode: "Ready Stock & OEM",
    customOptions: ["Custom round emblem", "Zipper pull molding", "OEM hangtag"],
    notes: "Fast-moving wholesale staple with low defect rate and clean seam construction.",
  },

  // 04. Chest & Waist
  {
    code: "RV-CW-01",
    name: "Stealth Contour Chest Sling",
    category: "chest",
    categoryLabel: "Chest & Waist",
    image: "/media/catalog/items/rv-cw-01.jpg",
    isCutout: false,
    material: "Matte Coated Film Fabric + Breathable Mesh Back",
    waterResistance: "Water-repellent coated exterior",
    structure: "Ergonomic body-hug contour, dual front zip bays, left/right D-ring strap switch",
    dimensions: "31 × 17 × 8 cm (Reference Spec)",
    moq: "100 pcs (Mix OK)",
    supplyMode: "Ready Stock & OEM",
    customOptions: ["Tonal heat-transfer logo", "Rubber emblem", "Custom webbing print"],
    notes: "Top-velocity wholesale SKU — easy to mix across colors inside a 100-piece starter order.",
  },
  {
    code: "RV-CW-02",
    name: "Diagonal-Zip Ergonomic Sling",
    category: "chest",
    categoryLabel: "Chest & Waist",
    image: "/media/catalog/items/rv-cw-02.jpg",
    isCutout: false,
    material: "Smooth Matte Coated Nylon + Alloy Adjuster Buckle",
    waterResistance: "Water-repellent surface",
    structure: "Quick-access diagonal front pocket, padded back panel, concealed rear phone slot",
    dimensions: "32 × 18 × 9 cm (Reference Spec)",
    moq: "100 pcs (Mix OK)",
    supplyMode: "Ready Stock / Mixed OK",
    customOptions: ["Screen print / metal tag", "Custom pull tabs", "Mixed color cartons"],
    notes: "High repeat-order chest bag built on dedicated small-goods sewing lines.",
  },
  {
    code: "RV-CW-03",
    name: "Olive-Stone Compact Utility Sling",
    category: "chest",
    categoryLabel: "Chest & Waist",
    image: "/media/catalog/items/rv-cw-03.jpg",
    isCutout: false,
    material: "High-Density Matte Nylon + Color-Matched Webbing",
    waterResistance: "Splash-resistant coated fabric",
    structure: "Dual full-length zip bays, structured gusset, heavy-duty swivel hardware",
    dimensions: "30 × 17 × 8 cm (Reference Spec)",
    moq: "100 pcs (Mix OK)",
    supplyMode: "Ready Stock & OEM",
    customOptions: ["Custom colorway dye-lot", "Jacquard webbing strap", "Private label"],
    notes: "Available in stealth black and neutral earth tones for curated retail assortments.",
  },
];

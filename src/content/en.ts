export const enContent = {
  hero: {
    headlineLine1: "Direct Bag Factory",
    headlineLine2: "in Baigou, China",
    primaryCta: "WhatsApp Cason",
    secondaryCta: "Browse 4 core lines",
  },
  straightTalk: {
    title: "Four rules on the Baigou floor",
    lead: "Direct factory supply without trading-company markups.",
    rules: [
      {
        id: "direct",
        index: "01",
        label: "Direct principal",
        title: "Deal directly with Cason, not a sales desk",
        bodyPrefix: "Message Cason directly on WhatsApp or book a ",
        bodyHighlight: "live video walk-through of our sewing lines",
        bodySuffix: " before any deposit.",
      },
      {
        id: "spec",
        index: "02",
        label: "Locked spec",
        title: "Bulk runs match your confirmed sample",
        bodyPrefix: "PU grade, water-repellent coating, Oxford, nylon, and zippers are locked pre-cut. ",
        bodyHighlight: "We never call PU genuine leather.",
        bodySuffix: "",
      },
      {
        id: "moq",
        index: "03",
        label: "MOQ 100",
        title: "Start at 100 pieces to test local demand",
        bodyPrefix: "Order ",
        bodyHighlight: "100 pieces single-style or mixed",
        bodySuffix: " across warehouse models and colors.",
      },
      {
        id: "terms",
        index: "04",
        label: "Written terms",
        title: "Factory quote and China Cargo handoff upfront",
        bodyPrefix: "Unit pricing, carton counts, and delivery to your ",
        bodyHighlight: "Guangzhou, Yiwu, or Shenzhen Cargo",
        bodySuffix: " agent confirmed in writing first.",
      },
    ],
  },
  collections: {
    title: "Four core men's bag lines",
    subtitle: "Ready stock or custom OEM. Quoted per order on WhatsApp.",
    cta: "See all 14 sample models",
  },
  factoryProof: {
    title: "Inside the Baigou workshop",
    subtitle: "Verify our cutting tables, warehouse racks, and raw fabric rolls live.",
    cta: "Inspect factory & QC",
    videoTourCta: "Book live video tour",
  },
  supplyModes: {
    title: "Ready stock or private-label OEM",
    paths: [
      {
        id: "ready-stock" as const,
        tabLabel: "Ready stock & mixed",
        headline: "Mixed wholesale lots from our 6,000 m² warehouse",
        specs: [
          { k: "Minimum order", v: "100 pcs (mix styles and colors)" },
          { k: "Verification", v: "Live stock video before packing" },
          { k: "Cargo handoff", v: "Guangzhou, Yiwu, or Shenzhen Cargo" },
        ],
        cta: "Check current ready stock",
        waTopic: "ready stock and mixed wholesale (MOQ 100 pcs)",
      },
      {
        id: "oem-odm" as const,
        tabLabel: "OEM / custom logo",
        headline: "Private-label bags built on our 50 sewing lines",
        specs: [
          { k: "Logo craft", v: "Metal plate, debossed PU, woven tag, or print" },
          { k: "Core fabrics", v: "PU, water-repellent coated film, Oxford, nylon" },
          { k: "Bulk QC", v: "Approved pre-production sample locked for cutting" },
        ],
        cta: "Request an OEM quote",
        waTopic: "OEM / ODM custom bag production",
      },
    ],
    workflowSteps: [
      { step: "01", title: "Category & Cargo", detail: "Send your short WhatsApp brief" },
      { step: "02", title: "Live catalog & quote", detail: "Per-order factory pricing" },
      { step: "03", title: "Sample or stock check", detail: "Approve before packing" },
      { step: "04", title: "QC & Cargo delivery", detail: "To your China forwarder" },
    ],
  },
  conversion: {
    title: "Message Cason directly",
    subtitle: "Pick your lines and destination to open a pre-filled WhatsApp brief.",
  },
  faq: [
    {
      q: "What is your minimum order quantity (MOQ)?",
      a: "100 pieces. On ready stock, you can mix styles and colors to reach 100 pieces. For custom OEM logos or specialized material runs, exact colorway MOQ is confirmed directly on WhatsApp.",
    },
    {
      q: "Why are prices not listed on the website?",
      a: "Factory unit cost depends on order volume, fabric grade (PU, coated film, Oxford, or nylon), hardware finish, and logo tooling. Message your target styles and quantity on WhatsApp for an accurate factory quote.",
    },
    {
      q: "Do I need a China Cargo freight forwarder?",
      a: "Most wholesale buyers use a China Cargo agent in Guangzhou, Yiwu, or Shenzhen for smoother local customs clearance and lower freight rates. We deliver directly to their warehouse with your shipping marks. If you do not have one yet, mention your country on WhatsApp.",
    },
    {
      q: "Are your bags made of genuine leather?",
      a: "No. We state materials plainly: we produce durable PU, water-repellent coated film fabrics, high-density Oxford, and nylon built for daily wear and healthy wholesale margins.",
    },
    {
      q: "How do I verify ROVON is a real factory?",
      a: "Watch daily workshop clips on Facebook, Instagram, TikTok, and YouTube, or request a live WhatsApp video walk-through of our Baigou sewing floor and warehouse before placing any deposit.",
    },
    {
      q: "Do you also supply women's ready-stock lots?",
      a: "Our core identity focuses on our four men's and functional bag lines. We occasionally hold supplementary women's ready-stock mixed lots; ask on WhatsApp if you would like to see current warehouse availability.",
    },
  ],
} as const;

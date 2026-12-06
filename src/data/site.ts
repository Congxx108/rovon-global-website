export type SocialPlatformId = "facebook" | "instagram" | "tiktok" | "youtube";

export interface SocialChannel {
  id: SocialPlatformId;
  index: string;
  name: string;
  shortLabel: string;
  handle: string;
  note: string;
  href: string;
  active: boolean;
}

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://rovonglobal.com").replace(/\/+$/, "");
const whatsappNumber = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "8615302605504").replace(/\D/g, "");

export const socialChannels: SocialChannel[] = [
  {
    id: "facebook",
    index: "01",
    name: "Facebook",
    shortLabel: "FB",
    handle: "Cason.ROVON Global Bags",
    note: "Daily factory updates & new stock releases",
    href: "https://www.facebook.com/profile.php?id=61574281337883",
    active: true,
  },
  {
    id: "instagram",
    index: "02",
    name: "Instagram",
    shortLabel: "IG",
    handle: "@cason.bagfactory",
    note: "Close-up fabrics, stitching & sample previews",
    href: "https://www.instagram.com/cason.bagfactory",
    active: true,
  },
  {
    id: "tiktok",
    index: "03",
    name: "TikTok",
    shortLabel: "TT",
    handle: "@cason.rovonglobal_bags",
    note: "Live sewing lines, warehouse walks & sourcing talks",
    href: "https://www.tiktok.com/@cason.rovonglobal_bags",
    active: true,
  },
  {
    id: "youtube",
    index: "04",
    name: "YouTube",
    shortLabel: "YT",
    handle: "@Cason.RovonGlobalBags",
    note: "Full floor walk-throughs & OEM production breakdowns",
    href: process.env.NEXT_PUBLIC_YOUTUBE_URL ?? "https://www.youtube.com/@Cason.RovonGlobalBags",
    active: true,
  },
];

export const activeSocialChannels = socialChannels.filter((c) => c.active && c.href);

export const siteConfig = {
  principal: "Cason",
  factoryBrand: "ROVON",
  brandTitle: "CASON · ROVON",
  legalName: "ROVON Global",
  siteUrl,
  description:
    "Direct bag manufacturing and wholesale supply from Cason at ROVON in Baigou, China. 50 sewing lines, 6,000 m² warehouse, 400+ skilled workers, and MOQ 100 pcs across Travel, Backpacks, Crossbody, and Chest & Waist bags.",
  email: "cason@rovonglobal.com",
  whatsappNumber,
  whatsappDisplay: "+86 153 0260 5504",
  address: "No. 376, Wuyi East Road, Baigou Town, Gaobeidian City, Hebei, China",
  addressShort: "No. 376, Wuyi East Rd · Baigou, Hebei, China",
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("No. 376, Wuyi East Road, Baigou Town, Gaobeidian City, Hebei, China"),
  navItems: [
    { label: "Collection", href: "/collection" },
    { label: "Factory", href: "/factory" },
    { label: "Cason", href: "/cason" },
    { label: "OEM / MOQ", href: "/oem" },
    { label: "Contact", href: "/contact" },
  ],
  factoryMetrics: [
    {
      value: "50",
      unit: "Lines",
      label: "In-house Sewing Lines",
      detail: "Dedicated workshops in Baigou",
    },
    {
      value: "6,000",
      unit: "m²",
      label: "Finished Stock Warehouse",
      detail: "High-bay ready-stock inventory",
    },
    {
      value: "400+",
      unit: "Staff",
      label: "Skilled Production Workers",
      detail: "Cutting, stitching, QC & packing",
    },
    {
      value: "~5,000",
      unit: "pcs / day*",
      label: "Average Daily Shipments",
      detail: "*Actual daily dispatch volume",
    },
  ],
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildQuickWhatsAppUrl(context?: string): string {
  const text = context
    ? `Hi Cason, I visited rovonglobal.com and want to ask about ${context}.`
    : "Hi Cason, I visited rovonglobal.com. I'd like to see your current bag catalog and discuss wholesale / OEM terms.";
  return buildWhatsAppUrl(text);
}

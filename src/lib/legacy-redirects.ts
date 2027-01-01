import type { Redirect } from "next/dist/lib/load-custom-routes";

/**
 * Permanent redirects (HTTP 308) from legacy v1 sitemap routes to their
 * canonical v12 destinations.
 *
 * Design rules:
 * - Single hop directly to the final destination (no redirect chains).
 * - Public catalog routes always map to public `/collection` (never to private
 *   priced catalog links).
 * - Category legacy slugs map to `/collection?category=<slug>`, which
 *   `CollectionBrowser` reads natively.
 * - Legacy routes without a true content equivalent (`/products/womens-backpacks`,
 *   `/markets`, `/markets/*`) intentionally remain HTTP 404 to avoid soft-404
 *   penalties in Google Search.
 */
interface LegacyRedirectRule {
  source: string;
  destination: string;
}

const LEGACY_REDIRECT_RULES: readonly LegacyRedirectRule[] = [
  // 1. Public catalog & men's core bag lines -> /collection
  { source: "/products", destination: "/collection" },
  { source: "/catalog", destination: "/collection" },
  { source: "/products/mens-bags", destination: "/collection" },
  { source: "/products/travel-bags", destination: "/collection?category=travel" },
  { source: "/products/backpacks", destination: "/collection?category=backpack" },
  { source: "/products/crossbody-bags", destination: "/collection?category=crossbody" },
  { source: "/products/chest-bags", destination: "/collection?category=chest" },
  { source: "/products/waist-bags", destination: "/collection?category=chest" },

  // 2. Factory & QC verification -> /factory
  { source: "/manufacturing", destination: "/factory" },
  { source: "/manufacturing/factory-overview", destination: "/factory" },
  { source: "/manufacturing/quality-control", destination: "/factory" },

  // 3. Principal & brand story -> /cason
  { source: "/about", destination: "/cason" },

  // 4. Ready stock, wholesale terms, OEM/ODM, packing & FAQ -> /oem
  { source: "/oem-odm", destination: "/oem" },
  { source: "/products/oem-odm-custom-bags", destination: "/oem" },
  { source: "/faq", destination: "/oem" },
  { source: "/ready-stock", destination: "/oem" },
  { source: "/products/ready-stock", destination: "/oem" },
  { source: "/wholesale-solutions", destination: "/oem" },
  { source: "/manufacturing/packing-shipping", destination: "/oem" },
];

export const legacyRedirects: Redirect[] = LEGACY_REDIRECT_RULES.map((rule) => ({
  ...rule,
  permanent: true,
}));

import { activeSocialChannels, siteConfig } from "@/data/site";
import { enContent } from "@/content/en";

export function buildSiteGraphJsonLd() {
  const organizationId = `${siteConfig.siteUrl}/#organization`;
  const websiteId = `${siteConfig.siteUrl}/#website`;
  const founderId = `${siteConfig.siteUrl}/#cason`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "LocalBusiness"],
        "@id": organizationId,
        name: siteConfig.legalName,
        alternateName: [siteConfig.brandTitle, "ROVON Bag Factory"],
        url: siteConfig.siteUrl,
        image: `${siteConfig.siteUrl}/media/hero/hero-poster.jpg`,
        logo: `${siteConfig.siteUrl}/media/hero/hero-poster.jpg`,
        description: siteConfig.description,
        email: siteConfig.email,
        telephone: siteConfig.whatsappDisplay,
        founder: {
          "@type": "Person",
          "@id": founderId,
          name: siteConfig.principal,
          jobTitle: "Founder & Factory Principal",
          url: `${siteConfig.siteUrl}/cason`,
        },
        address: {
          "@type": "PostalAddress",
          streetAddress: "No. 378, Wuyi East Road, Baigou Town",
          addressLocality: "Gaobeidian",
          addressRegion: "Hebei",
          postalCode: "074004",
          addressCountry: "CN",
        },
        areaServed: [
          "Africa",
          "Middle East",
          "North Africa",
          "Latin America",
          "Central Asia",
          "Russia",
          "Worldwide",
        ],
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "sales",
            name: `${siteConfig.principal} — ${siteConfig.legalName} B2B Wholesale & OEM`,
            telephone: siteConfig.whatsappDisplay,
            email: siteConfig.email,
            url: `${siteConfig.siteUrl}/wa/en?pool=primary`,
            availableLanguage: ["English", "Spanish", "Arabic", "Russian"],
          },
        ],
        knowsAbout: [
          "Wholesale Men's Bags",
          "Travel and Duffel Bag Manufacturing",
          "Backpack OEM and ODM Production",
          "Shoulder and Crossbody Bag Wholesale",
          "Chest and Waist Bag Manufacturing",
          "China Cargo B2B Bag Supply",
        ],
        sameAs: activeSocialChannels.map((channel) => channel.href),
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        name: `${siteConfig.brandTitle} — ${siteConfig.legalName}`,
        url: siteConfig.siteUrl,
        description: siteConfig.description,
        inLanguage: "en",
        publisher: {
          "@id": organizationId,
        },
      },
    ],
  };
}

export function buildFaqPageJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: enContent.faq.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };
}

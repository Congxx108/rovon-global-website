import type { Metadata } from "next";
import { siteConfig } from "@/data/site";

export const homeTitle = "CASON / ROVON — Direct Bag Factory in Baigou, China";

export function pageMetadata(
  path: `/${string}`,
  { title, description = siteConfig.description }: { title?: string; description?: string } = {},
): Metadata {
  const canonical = new URL(path, siteConfig.siteUrl).href;
  const shareTitle = title ? `${title} | CASON / ROVON` : homeTitle;

  return {
    ...(title && { title }),
    description,
    alternates: { canonical },
    openGraph: {
      type: "website",
      locale: "en_US",
      url: canonical,
      siteName: "CASON / ROVON",
      title: shareTitle,
      description,
      images: [
        {
          url: "/media/hero/hero-poster.jpg",
          width: 1920,
          height: 1080,
          alt: "Cason on the ROVON bag manufacturing floor in Baigou, China",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
      description,
      images: ["/media/hero/hero-poster.jpg"],
    },
  };
}

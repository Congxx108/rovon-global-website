import type { Metadata, Viewport } from "next";
import { Archivo, IBM_Plex_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/data/site";
import { buildSiteGraphJsonLd } from "@/lib/json-ld";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { MobileActionBar } from "@/components/mobile-action-bar";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal"],
  display: "swap",
  variable: "--font-serif",
});

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-archivo",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-mono",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0B0D10",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: "CASON / ROVON — Direct Bag Factory in Baigou, China",
    template: "%s | CASON / ROVON",
  },
  description: siteConfig.description,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.siteUrl,
    siteName: "CASON / ROVON",
    title: "CASON / ROVON — Direct Bag Factory in Baigou, China",
    description: siteConfig.description,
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
    title: "CASON / ROVON — Direct Bag Factory in Baigou, China",
    description: siteConfig.description,
    images: ["/media/hero/hero-poster.jpg"],
  },
  verification: {
    other: {
      "facebook-domain-verification": "vs3yc7725w4m16e0todawa7sm3zm98",
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      dir="ltr"
      className={`${instrumentSerif.variable} ${archivo.variable} ${ibmPlexMono.variable}`}
    >
      <body className="font-sans bg-obsidian text-ink-light selection:bg-champagne/25 selection:text-ink-light">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(buildSiteGraphJsonLd()) }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:start-3 focus:z-50 focus:bg-champagne focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-obsidian"
        >
          Skip to main content
        </a>

        <SiteHeader />

        <main id="main-content" tabIndex={-1} className="min-w-0">
          {children}
        </main>

        <SiteFooter />
        <MobileActionBar />
      </body>
    </html>
  );
}

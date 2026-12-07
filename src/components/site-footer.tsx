import Link from "next/link";
import { siteConfig } from "@/data/site";
import { BaigouFactoryMap } from "./baigou-factory-map";
import { CopyEmailButton } from "./copy-email-button";
import { SocialMatrixGrid } from "./social-matrix";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.06] bg-obsidian text-ink-light pb-24 md:pb-0">
      <div className="mx-auto w-full max-w-editorial px-5 sm:px-8 lg:px-12 py-16 sm:py-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-10">
          <h2 className="font-serif text-[clamp(1.85rem,3vw,2.6rem)] font-normal leading-[1.08] tracking-heading text-balance">
            Daily workshop channels
          </h2>
          <p className="text-sm text-ink-secondary">
            Real sewing floor and warehouse drops posted by Cason.
          </p>
        </div>

        <SocialMatrixGrid />

        <div className="mt-16 pt-10 border-t border-white/[0.06] flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-6 min-w-0">
            <BaigouFactoryMap variant="footer" />

            <div className="min-w-0">
              <div className="inline-flex items-center gap-2">
                <span className="text-sm font-semibold tracking-[0.14em] uppercase">CASON</span>
                <span className="text-champagne-dim" aria-hidden="true">/</span>
                <span className="text-sm font-normal tracking-[0.18em] uppercase text-ink-secondary">
                  ROVON
                </span>
              </div>
              <p className="mt-2 max-w-[34ch] text-[0.8125rem] leading-[1.55] text-ink-meta text-pretty">
                {siteConfig.address}
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center lg:flex-col lg:items-end gap-4">
            <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
              <Link href="/" className="editorial-link text-ink-secondary hover:text-ink-light transition-colors duration-200">
                Home
              </Link>
              {siteConfig.navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="editorial-link text-ink-secondary hover:text-ink-light transition-colors duration-200"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <CopyEmailButton variant="inline" />
          </div>
        </div>

        <div className="mt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[0.8125rem] text-ink-meta">
          <p>© {year} CASON / ROVON Global.</p>
          <p>
            WhatsApp <bdi className="font-mono tabular-nums text-ink-secondary">{siteConfig.whatsappDisplay}</bdi> · Avg. daily shipments ~5,000 pcs.
          </p>
        </div>
      </div>
    </footer>
  );
}

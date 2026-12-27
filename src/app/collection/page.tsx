import { Suspense } from "react";
import { pageMetadata } from "@/lib/page-metadata";
import { buildQuickWhatsAppUrl } from "@/data/site";
import { AtmosphericBackdrop } from "@/components/atmospheric-backdrop";
import { CollectionBrowser } from "@/components/collection-browser";
import { MotionReveal } from "@/components/motion-primitives";
import { WhatsAppIcon } from "@/components/social-icons";

export const metadata = pageMetadata("/collection", {
  title: "Curated Bag Collection",
  description:
    "Explore ROVON's 4 core men's and functional bag lines: Travel & Duffel Bags, Backpacks, Shoulder & Crossbody, and Chest & Waist Bags. MOQ 100 pcs, ready stock and OEM/ODM.",
});

export default function CollectionPage() {
  return (
    <>
      <section className="relative isolate pt-[124px] sm:pt-[148px] pb-16 sm:pb-24">
        <AtmosphericBackdrop mode="triptych" intensity="subtle" />
        <div className="mx-auto w-full max-w-editorial px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="font-mono text-[0.8125rem] text-champagne-dim">
                04 Core lines · 14 Reference builds
              </p>
              <h1 className="mt-3 font-serif text-[clamp(2.75rem,5.2vw,4.65rem)] font-normal leading-[1.03] tracking-display text-ink-light text-balance">
                Curated men&apos;s <span className="text-champagne">bag range</span>
              </h1>
              <p className="mt-4 text-base sm:text-[1.0625rem] leading-[1.6] text-ink-secondary text-pretty max-w-[50ch]">
                Matte PU, water-repellent coated fabrics, Oxford, and nylon across four core lines.{" "}
                <span className="font-medium text-ink-light">Select any piece for full specs</span>, or message Cason for live stock.
              </p>
            </div>
            <a
              href={buildQuickWhatsAppUrl("the full live ready-stock catalog")}
              target="_blank"
              rel="noopener noreferrer"
              className="press-scale btn-lift inline-flex h-12 shrink-0 items-center gap-2.5 self-start lg:self-end bg-champagne px-6 text-sm font-semibold text-obsidian hover:bg-champagne-hover"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>Request live catalog</span>
            </a>
          </div>
        </div>
      </section>

      {/* Architectural Inset Warm-Stone Plinth matching Homepage */}
      <section className="bg-obsidian-matte px-3 sm:px-5 lg:px-8 py-6 sm:py-8 lg:py-10">
        <div className="stone-surface mx-auto max-w-[1440px] bg-stone-gallery text-ink-dark py-14 sm:py-20">
          <div className="mx-auto w-full max-w-editorial px-5 sm:px-8 lg:px-12">
            <Suspense
              fallback={
                <div className="py-12 text-sm text-ink-muted">Loading representative catalog…</div>
              }
            >
              <CollectionBrowser />
            </Suspense>
          </div>
        </div>
      </section>

      <section className="bg-obsidian-matte py-20 sm:py-24">
        <MotionReveal className="mx-auto flex w-full max-w-editorial flex-col lg:flex-row lg:items-center justify-between gap-6 px-5 sm:px-8 lg:px-12">
          <div className="max-w-xl">
            <h2 className="font-serif text-[clamp(2rem,3.4vw,3rem)] font-normal leading-[1.08] tracking-heading text-ink-light text-balance">
              Fresh models rotate weekly in our 6,000 m² warehouse
            </h2>
          </div>
          <a
            href={buildQuickWhatsAppUrl("current weekly ready-stock models and bulk quotes")}
            target="_blank"
            rel="noopener noreferrer"
            className="press-scale btn-lift inline-flex h-12 shrink-0 items-center gap-2.5 self-start lg:self-center bg-champagne px-6 text-sm font-semibold text-obsidian hover:bg-champagne-hover"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span>Message Cason on WhatsApp</span>
          </a>
        </MotionReveal>
      </section>
    </>
  );
}

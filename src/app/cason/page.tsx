import { pageMetadata } from "@/lib/page-metadata";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { mediaManifest } from "@/data/media-manifest";
import { buildQuickWhatsAppUrl, siteConfig } from "@/data/site";
import { AtmosphericBackdrop } from "@/components/atmospheric-backdrop";
import { MotionReveal, ParallaxMediaFrame } from "@/components/motion-primitives";
import { WhatsAppIcon } from "@/components/social-icons";

export const metadata = pageMetadata("/cason", {
  title: "About Cason",
  description:
    "Meet Cason, principal of ROVON in Baigou, China. Direct workshop communication, zero trading-company middlemen, and 4 clear ground rules for wholesale bag buyers.",
});

const PRINCIPAL_COMMITMENTS = [
  {
    index: "01",
    label: "Direct accountability",
    title: "Messages go straight to the floor",
    body: "Speak directly with Cason on WhatsApp or join a live video walk-through before any deposit.",
  },
  {
    index: "02",
    label: "Material clarity",
    title: "Every fabric grade locked pre-cut",
    body: "Matte PU, water-repellent coated film, Oxford, and nylon confirmed on your sample — never called genuine leather.",
  },
  {
    index: "03",
    label: "Market testing",
    title: "100-piece wholesale entry from stock",
    body: "Order 100 pieces in one model or mixed across active warehouse styles and colors.",
  },
  {
    index: "04",
    label: "Written dispatch",
    title: "Quotes and Cargo handoff upfront",
    body: "Unit pricing, carton counts, and delivery to Guangzhou, Yiwu, or Shenzhen Cargo confirmed in writing.",
  },
];

export default function CasonPage() {
  return (
    <>
      <section className="relative isolate pt-[124px] sm:pt-[148px] pb-16 sm:pb-24">
        <AtmosphericBackdrop mode="single" imageSrc={mediaManifest.factory.sewingLines} intensity="subtle" />
        <div className="mx-auto w-full max-w-editorial px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-7">
              <p className="font-mono text-[0.8125rem] text-champagne-dim">
                Factory Principal · Baigou, China
              </p>
              <h1 className="mt-3 font-serif text-[clamp(2.75rem,5.2vw,4.65rem)] font-normal leading-[1.03] tracking-display text-ink-light text-balance">
                Cason, principal <span className="text-champagne">on the Baigou floor</span>
              </h1>
              <p className="mt-5 text-base sm:text-lg leading-[1.6] text-ink-secondary text-pretty max-w-[46ch]">
                I run ROVON directly beside our sewing lines. When you message WhatsApp, you talk directly to the person overseeing{" "}
                <span className="font-medium text-ink-light">fabric buying, stitching QC, and China Cargo handoff</span>.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href={buildQuickWhatsAppUrl("direct factory sourcing with you")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="press-scale btn-lift inline-flex h-12 items-center gap-2.5 bg-champagne px-6 text-sm font-semibold text-obsidian hover:bg-champagne-hover"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>WhatsApp Cason</span>
                </a>
                <span className="font-mono text-[0.8125rem] text-ink-secondary">
                  <bdi className="tabular-nums">{siteConfig.whatsappDisplay}</bdi> · {siteConfig.email}
                </span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <ParallaxMediaFrame
                src={mediaManifest.cason.floorPortrait}
                alt={mediaManifest.cason.floorPortraitAlt}
                sizes="(max-width: 1024px) 100vw, 42vw"
                priority
                className="aspect-[4/4.6] w-full"
                imgClassName="object-[50%_20%]"
                range={16}
                develop={false}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-obsidian-matte py-20 sm:py-24 lg:py-28">
        <div className="mx-auto w-full max-w-editorial px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5">
              <MotionReveal>
                <h2 className="font-serif text-[clamp(2.1rem,3.6vw,3.1rem)] font-normal leading-[1.06] tracking-heading text-ink-light text-balance">
                  How every wholesale order is handled
                </h2>
              </MotionReveal>
              <MotionReveal variant="clip" delay={100} className="mt-7">
                <ParallaxMediaFrame
                  src={mediaManifest.cason.inspecting}
                  alt={mediaManifest.cason.inspectingAlt}
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="aspect-[3/2] w-full"
                  range={14}
                  develop={false}
                />
              </MotionReveal>
            </div>

            <div className="lg:col-span-7 divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {PRINCIPAL_COMMITMENTS.map((rule, idx) => (
                <MotionReveal key={rule.index} delay={idx * 75}>
                  <div className="py-5 sm:py-6 flex items-baseline gap-5">
                    <span aria-hidden="true" className="font-mono text-[0.8125rem] tabular-nums text-champagne-dim shrink-0">
                      {rule.index}
                    </span>
                    <div className="min-w-0">
                      <span className="text-[0.8125rem] font-medium text-ink-meta">
                        {rule.label}
                      </span>
                      <h3 className="mt-1 font-serif text-[1.5rem] sm:text-[1.7rem] font-normal leading-[1.15] text-ink-light">
                        {rule.title}
                      </h3>
                      <p className="mt-1.5 text-[0.9375rem] leading-[1.6] text-ink-secondary text-pretty">
                        {rule.body}
                      </p>
                    </div>
                  </div>
                </MotionReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="relative isolate py-20 sm:py-24">
        <AtmosphericBackdrop mode="triptych" intensity="subtle" />
        <MotionReveal className="mx-auto flex w-full max-w-editorial flex-col lg:flex-row lg:items-center justify-between gap-8 px-5 sm:px-8 lg:px-12">
          <h2 className="max-w-xl font-serif text-[clamp(2rem,3.4vw,3rem)] font-normal leading-[1.08] tracking-heading text-ink-light text-balance">
            Walk our Baigou sewing floor live on WhatsApp video before placing a deposit
          </h2>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={buildQuickWhatsAppUrl("booking a live video walk-through with Cason")}
              target="_blank"
              rel="noopener noreferrer"
              className="press-scale btn-lift inline-flex h-12 items-center bg-champagne px-6 text-sm font-semibold text-obsidian hover:bg-champagne-hover"
            >
              Book live video tour
            </a>
            <Link
              href="/factory"
              className="press-scale btn-lift group inline-flex h-12 items-center gap-2 border border-white/35 bg-obsidian/80 px-6 text-sm font-medium text-ink-light hover:border-champagne hover:text-champagne"
            >
              <span>Inspect ROVON factory</span>
              <ArrowRight
                className="h-4 w-4 rtl:rotate-180 motion-safe:transition-transform duration-150 ease-ui motion-safe:group-hover:translate-x-[3px] rtl:motion-safe:group-hover:-translate-x-[3px]"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </Link>
          </div>
        </MotionReveal>
      </section>
    </>
  );
}

import { pageMetadata } from "@/lib/page-metadata";
import { enContent } from "@/content/en";
import { mediaManifest } from "@/data/media-manifest";
import { buildQuickWhatsAppUrl } from "@/data/site";
import { buildFaqPageJsonLd } from "@/lib/json-ld";
import { AtmosphericBackdrop } from "@/components/atmospheric-backdrop";
import { FaqAccordion } from "@/components/faq-accordion";
import { DrawRule, MotionReveal } from "@/components/motion-primitives";
import { SupplyModeStage } from "@/components/supply-mode-stage";
import { WhatsAppIcon } from "@/components/social-icons";

export const metadata = pageMetadata("/oem", {
  title: "OEM / ODM, MOQ 100 & FAQ",
  description:
    "Clear B2B bag supply terms from ROVON: MOQ 100 pcs (single or mixed ready stock), OEM/ODM custom logo methods, fabric transparency, China Cargo handoff, and buyer FAQ.",
});

const LOGO_METHODS = [
  {
    index: "01",
    name: "Matte metal plate",
    detail: "Gunmetal, brushed black, or alloy plaques riveted to PU or coated panels.",
  },
  {
    index: "02",
    name: "Debossed PU patch",
    detail: "Tonal heat-stamped branding with crisp depth and zero peeling.",
  },
  {
    index: "03",
    name: "Woven or silicone tag",
    detail: "High-density seam tabs or molded rubber emblems stitched in line.",
  },
  {
    index: "04",
    name: "Hardware and carton marks",
    detail: "Custom zipper pullers, interior labels, polybags, and export shipping marks.",
  },
];

export default function OemPage() {
  const { faq } = enContent;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqPageJsonLd()) }}
      />
      <section className="relative isolate pt-[124px] sm:pt-[148px] pb-16 sm:pb-24">
        <AtmosphericBackdrop mode="triptych" intensity="rich" />
        <div className="mx-auto w-full max-w-editorial px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="font-mono text-[0.8125rem] text-champagne-dim">
                MOQ 100 pcs · Ready stock &amp; Custom OEM
              </p>
              <h1 className="mt-3 font-serif text-[clamp(2.75rem,5.2vw,4.65rem)] font-normal leading-[1.03] tracking-display text-ink-light text-balance">
                Wholesale MOQ 100 <span className="text-champagne">and custom OEM</span>
              </h1>
              <p className="mt-4 text-base sm:text-lg leading-[1.6] text-ink-secondary text-pretty max-w-[48ch]">
                Pull <span className="font-medium text-ink-light">mixed ready stock from our 6,000 m² warehouse</span> or run your private-label logo across 50 sewing lines.
              </p>
            </div>
            <a
              href={buildQuickWhatsAppUrl("OEM / ODM custom logo options and MOQ 100 wholesale terms")}
              target="_blank"
              rel="noopener noreferrer"
              className="press-scale btn-lift inline-flex h-12 shrink-0 items-center gap-2.5 self-start lg:self-end bg-champagne px-6 text-sm font-semibold text-obsidian hover:bg-champagne-hover"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>Discuss your specification</span>
            </a>
          </div>
        </div>
      </section>

      <section className="bg-obsidian-matte py-20 sm:py-24 lg:py-28">
        <div className="mx-auto w-full max-w-editorial px-5 sm:px-8 lg:px-12">
          <SupplyModeStage />
        </div>
      </section>

      <section className="relative isolate py-20 sm:py-24 lg:py-28">
        <AtmosphericBackdrop mode="single" imageSrc={mediaManifest.factory.materialRolls} intensity="subtle" />
        <div className="mx-auto w-full max-w-editorial px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <MotionReveal className="lg:col-span-4">
              <h2 className="font-serif text-[clamp(2.1rem,3.6vw,3.1rem)] font-normal leading-[1.06] tracking-heading text-ink-light text-balance">
                Custom branding executed on the line
              </h2>
              <p className="mt-3 text-sm sm:text-base text-ink-secondary text-pretty">
                Four factory-standard finishes applied directly during assembly.
              </p>
            </MotionReveal>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8">
              {LOGO_METHODS.map((item, idx) => (
                <div key={item.name}>
                  <DrawRule delay={idx * 75} />
                  <MotionReveal delay={60 + idx * 80} className="pt-5">
                    <span aria-hidden="true" className="font-serif text-[1.75rem] font-normal leading-none tabular-nums text-champagne">
                      {item.index}
                    </span>
                    <h3 className="mt-2.5 text-base font-medium text-ink-light">{item.name}</h3>
                    <p className="mt-1.5 text-sm leading-[1.58] text-ink-secondary text-pretty">
                      {item.detail}
                    </p>
                  </MotionReveal>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-obsidian-matte py-20 sm:py-24 lg:py-28">
        <div className="mx-auto w-full max-w-editorial px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <MotionReveal className="lg:col-span-4 lg:sticky lg:top-24">
              <h2 className="font-serif text-[clamp(2.1rem,3.6vw,3.1rem)] font-normal leading-[1.06] tracking-heading text-ink-light text-balance">
                Common buyer questions
              </h2>
              <p className="mt-3 text-sm sm:text-base text-ink-secondary text-pretty">
                Direct answers on MOQ 100, materials, pricing, and China Cargo delivery.
              </p>
            </MotionReveal>

            <div className="lg:col-span-8">
              <FaqAccordion items={faq} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

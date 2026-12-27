import { pageMetadata } from "@/lib/page-metadata";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { enContent } from "@/content/en";
import { mediaManifest } from "@/data/media-manifest";
import { buildQuickWhatsAppUrl } from "@/data/site";
import { AtmosphericBackdrop } from "@/components/atmospheric-backdrop";
import { CasonRulesStage } from "@/components/cason-rules-stage";
import { CollectionLookbook } from "@/components/collection-lookbook";
import { HeroStage } from "@/components/hero-stage";
import {
  DrawRule,
  MotionReveal,
  OdometerNumber,
  ParallaxMediaFrame,
} from "@/components/motion-primitives";
import { SupplyModeStage } from "@/components/supply-mode-stage";
import { WhatsAppQualifier } from "@/components/whatsapp-qualifier";

export const metadata = pageMetadata("/");

export default function HomePage() {
  const { collections, factoryProof, conversion } = enContent;

  return (
    <>
      {/* 1 · Full-viewport Baigou Floor Hero (Upright Serif + Champagne highlight + Animated Counters) */}
      <HeroStage />

      {/* 2 · Cason on the Floor & 4 Operating Rules (Balanced editorial breathing room) */}
      <section className="bg-obsidian-matte py-20 sm:py-24 lg:py-28">
        <div className="mx-auto w-full max-w-editorial px-5 sm:px-8 lg:px-12">
          <CasonRulesStage />
        </div>
      </section>

      {/* 3 · Architectural Inset Warm-Stone Monograph Plinth (Balanced obsidian framing) */}
      <section className="bg-obsidian-matte px-3 sm:px-5 lg:px-8 py-6 sm:py-8 lg:py-10">
        <div className="stone-surface mx-auto max-w-[1440px] bg-stone-gallery text-ink-dark py-16 sm:py-20 lg:py-24">
          <div className="mx-auto w-full max-w-editorial px-5 sm:px-8 lg:px-12">
            <MotionReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="max-w-2xl">
                <p className="font-mono text-[0.8125rem] text-ink-muted">
                  Core Collection · MOQ 100 pcs
                </p>
                <h2 className="mt-2 font-serif text-[clamp(2.35rem,4.1vw,3.65rem)] font-normal leading-[1.05] tracking-heading text-ink-dark text-balance">
                  {collections.title}
                </h2>
                <p className="mt-2.5 text-[0.9375rem] sm:text-base leading-[1.6] text-ink-muted text-pretty max-w-[54ch]">
                  {collections.subtitle}
                </p>
              </div>

              <Link
                href="/collection"
                className="press-scale btn-lift group inline-flex h-11 shrink-0 items-center gap-2 self-start lg:self-end border border-obsidian bg-obsidian px-5 text-sm font-medium text-ink-light hover:bg-obsidian-elevated"
              >
                <span>{collections.cta}</span>
                <ArrowRight
                  className="h-4 w-4 rtl:rotate-180 motion-safe:transition-transform duration-150 ease-ui motion-safe:group-hover:translate-x-[3px] rtl:motion-safe:group-hover:-translate-x-[3px]"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </Link>
            </MotionReveal>

            <CollectionLookbook />
          </div>
        </div>
      </section>

      {/* 4 · Inside ROVON — Asymmetric Stepped Documentary Spread with Scroll Parallax & Animated Counters */}
      <section className="bg-obsidian-matte py-20 sm:py-24 lg:py-28">
        <div className="mx-auto w-full max-w-editorial px-5 sm:px-8 lg:px-12">
          <MotionReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <h2 className="font-serif text-[clamp(2.35rem,4.1vw,3.65rem)] font-normal leading-[1.05] tracking-heading text-ink-light text-balance">
                {factoryProof.title}
              </h2>
              <p className="mt-2.5 text-[0.9375rem] sm:text-base leading-[1.6] text-ink-secondary text-pretty max-w-[54ch]">
                {factoryProof.subtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={buildQuickWhatsAppUrl("booking a live WhatsApp video walk-through of the ROVON factory")}
                target="_blank"
                rel="noopener noreferrer"
                className="press-scale btn-lift inline-flex h-11 items-center border border-champagne/60 px-5 text-sm font-medium text-champagne hover:bg-champagne hover:text-obsidian"
              >
                {factoryProof.videoTourCta}
              </a>
              <Link
                href="/factory"
                className="press-scale btn-lift group inline-flex h-11 items-center gap-2 border border-white/35 px-5 text-sm font-medium text-ink-light hover:border-white/60"
              >
                <span>{factoryProof.cta}</span>
                <ArrowRight
                  className="h-4 w-4 rtl:rotate-180 motion-safe:transition-transform duration-150 ease-ui motion-safe:group-hover:translate-x-[3px] rtl:motion-safe:group-hover:-translate-x-[3px]"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </Link>
            </div>
          </MotionReveal>

          {/* Asymmetric Architectural Editorial Spread */}
          <div className="mt-10 lg:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-7 items-start">
            <div className="lg:col-span-7 space-y-6">
              <MotionReveal variant="clip" delay={60}>
                <ParallaxMediaFrame
                  src={mediaManifest.factory.qcCraftDetail}
                  alt={mediaManifest.factory.qcCraftDetailAlt}
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="aspect-[16/11] w-full"
                  range={20}
                  develop
                />
              </MotionReveal>

              <div>
                <DrawRule delay={120} />
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-5 sm:gap-6 pt-5">
                  <MotionReveal delay={140} className="min-w-0">
                    <p className="font-serif text-[2rem] sm:text-[2.35rem] font-normal leading-none text-ink-light tabular-nums">
                      50
                    </p>
                    <p className="mt-1.5 font-mono text-[0.8125rem] text-ink-secondary">Sewing lines</p>
                  </MotionReveal>
                  <MotionReveal delay={200} className="min-w-0">
                    <p className="font-serif text-[2rem] sm:text-[2.35rem] font-normal leading-none text-ink-light tabular-nums">
                      6,000 m²
                    </p>
                    <p className="mt-1.5 font-mono text-[0.8125rem] text-ink-secondary">High-bay warehouse</p>
                  </MotionReveal>
                  <MotionReveal delay={260} className="min-w-0 col-span-2 sm:col-span-1">
                    <p className="font-serif text-[2rem] sm:text-[2.35rem] font-normal leading-none text-champagne">
                      <OdometerNumber value="~5,000" />
                    </p>
                    <p className="mt-1.5 font-mono text-[0.8125rem] text-champagne-dim">Avg. daily shipments</p>
                  </MotionReveal>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-5 lg:gap-7 lg:pt-8">
              <MotionReveal variant="clip" delay={140}>
                <ParallaxMediaFrame
                  src={mediaManifest.factory.warehouseRacks}
                  alt={mediaManifest.factory.warehouseRacksAlt}
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="aspect-[16/10] w-full"
                  range={16}
                  develop={false}
                />
              </MotionReveal>

              {/* Deliberately inset right-aligned plate creating architectural negative space */}
              <MotionReveal variant="clip" delay={220} className="w-full lg:w-[82%] lg:ms-auto">
                <ParallaxMediaFrame
                  src={mediaManifest.factory.materialRolls}
                  alt={mediaManifest.factory.materialRollsAlt}
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="aspect-[4/3] w-full"
                  range={14}
                  develop={false}
                />
              </MotionReveal>
            </div>
          </div>
        </div>
      </section>

      {/* 5 · Ready Stock or Private-Label OEM — Balanced Breathing Room over Banner Triptych */}
      <section className="relative isolate py-20 sm:py-24 lg:py-28">
        <AtmosphericBackdrop mode="triptych" intensity="rich" />
        <div className="mx-auto w-full max-w-editorial px-5 sm:px-8 lg:px-12">
          <SupplyModeStage />
        </div>
      </section>

      {/* 6 · Direct WhatsApp Inquiry — Balanced Breathing Room over Material-Roll Obsidian Backdrop */}
      <section id="direct-inquiry" className="relative isolate py-20 sm:py-24 lg:py-28">
        <AtmosphericBackdrop
          mode="single"
          imageSrc={mediaManifest.factory.materialRolls}
          intensity="subtle"
        />
        <div className="mx-auto w-full max-w-editorial px-5 sm:px-8 lg:px-12">
          <MotionReveal className="max-w-2xl mb-10 sm:mb-12">
            <h2 className="font-serif text-[clamp(2.35rem,4.1vw,3.65rem)] font-normal leading-[1.05] tracking-heading text-ink-light text-balance">
              {conversion.title}
            </h2>
            <p className="mt-2.5 text-[0.9375rem] sm:text-base leading-[1.6] text-ink-secondary text-pretty">
              {conversion.subtitle}
            </p>
          </MotionReveal>

          <WhatsAppQualifier />
        </div>
      </section>
    </>
  );
}

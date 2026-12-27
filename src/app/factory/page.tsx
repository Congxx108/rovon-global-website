import { pageMetadata } from "@/lib/page-metadata";
import { mediaManifest } from "@/data/media-manifest";
import { buildQuickWhatsAppUrl } from "@/data/site";
import { AtmosphericBackdrop } from "@/components/atmospheric-backdrop";
import {
  DrawRule,
  MotionReveal,
  OdometerNumber,
  ParallaxMediaFrame,
} from "@/components/motion-primitives";
import { WhatsAppIcon } from "@/components/social-icons";

export const metadata = pageMetadata("/factory", {
  title: "ROVON Factory & QC Verification",
  description:
    "Verify ROVON's real Baigou bag factory: 50 sewing lines, 6,000 m² warehouse, 400+ workers, raw material storage, 4-stage QC checkpoints, and China Cargo delivery.",
});

const FACTORY_FIGURES = [
  { value: "50", label: "In-house sewing lines", note: "Grouped by bag construction", focal: false },
  { value: "6,000 m²", label: "Finished stock warehouse", note: "Ready for 100-piece mixed pulls", focal: true },
  { value: "400+", label: "Skilled workshop staff", note: "Cutting, stitching, QC, packing", focal: false },
  { value: "~5,000", label: "Avg. daily shipments", note: "Actual daily dispatch volume", focal: true },
] as const;

const QC_STAGES = [
  {
    step: "01",
    title: "Incoming rolls",
    detail: "PU grade, coating, zippers, and dye batch checked pre-cut.",
  },
  {
    step: "02",
    title: "Line stitch audit",
    detail: "Seam density and handle bar-tacks inspected on 50 lines.",
  },
  {
    step: "03",
    title: "Finished bag QC",
    detail: "Zipper cycles, lining, and matte surface checked pre-bagging.",
  },
  {
    step: "04",
    title: "Cargo handoff",
    detail: "Marked export cartons delivered to Guangzhou, Yiwu, or Shenzhen.",
  },
];

export default function FactoryPage() {
  return (
    <>
      {/* Editorial Header merged cleanly behind transparent fixed header */}
      <section className="relative isolate pt-[124px] sm:pt-[148px] pb-16 sm:pb-20">
        <AtmosphericBackdrop mode="single" imageSrc={mediaManifest.factory.warehouseRacks} intensity="subtle" />
        <div className="mx-auto w-full max-w-editorial px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="font-mono text-[0.8125rem] text-champagne-dim">
                No. 376, Wuyi East Road · Baigou, Hebei
              </p>
              <h1 className="mt-3 font-serif text-[clamp(2.75rem,5.2vw,4.65rem)] font-normal leading-[1.03] tracking-display text-ink-light text-balance">
                Baigou production floor <span className="text-champagne">and stockroom</span>
              </h1>
            </div>
            <a
              href={buildQuickWhatsAppUrl("scheduling a live WhatsApp video walk-through of the ROVON factory")}
              target="_blank"
              rel="noopener noreferrer"
              className="press-scale btn-lift inline-flex h-12 shrink-0 items-center gap-2.5 self-start lg:self-end bg-champagne px-6 text-sm font-semibold text-obsidian hover:bg-champagne-hover"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>Book live video tour</span>
            </a>
          </div>
        </div>
      </section>

      {/* Primary Focal Spread: 21:9 Cinema Cutting Floor + Focused Odometer Numerals (ONLY 6,000 m² & ~5,000 roll) */}
      <section className="bg-obsidian-matte pb-16 sm:pb-20 lg:pb-24">
        <div className="mx-auto w-full max-w-editorial px-5 sm:px-8 lg:px-12">
          <ParallaxMediaFrame
            src={mediaManifest.factory.qcCraftDetail}
            alt={mediaManifest.factory.qcCraftDetailAlt}
            sizes="100vw"
            priority
            range={22}
            develop
            className="aspect-[16/9] lg:aspect-[21/9] w-full"
          />

          <div className="mt-9">
            <DrawRule />
            <dl className="grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-6 pt-7">
              {FACTORY_FIGURES.map((item, idx) => (
                <MotionReveal key={item.label} delay={idx * 70} className="min-w-0 flex flex-col">
                  <dt className="order-2 mt-2.5 text-[0.9375rem] font-medium text-ink-light">
                    {item.label}
                  </dt>
                  <dd
                    className={`order-1 font-serif text-[2.25rem] sm:text-[2.75rem] font-normal leading-none ${
                      item.focal ? "text-champagne" : "text-ink-light tabular-nums"
                    }`}
                  >
                    {item.focal ? <OdometerNumber value={item.value} /> : item.value}
                  </dd>
                  <dd className="order-3 mt-0.5 text-[0.8125rem] text-ink-meta">{item.note}</dd>
                </MotionReveal>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Secondary Asymmetric 7 : 5 Visual Spread */}
      <section className="bg-obsidian-matte py-16 sm:py-20 lg:py-24">
        <div className="mx-auto w-full max-w-editorial px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Dominant Plate (7 cols) */}
            <div className="lg:col-span-7">
              <MotionReveal variant="clip">
                <ParallaxMediaFrame
                  src={mediaManifest.factory.warehouseRacks}
                  alt={mediaManifest.factory.warehouseRacksAlt}
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="aspect-[16/10] w-full"
                  range={18}
                  develop={false}
                />
              </MotionReveal>
              <DrawRule delay={100} className="mt-6" />
              <MotionReveal delay={120} className="mt-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                <h2 className="font-serif text-2xl sm:text-[1.85rem] font-normal text-ink-light">
                  6,000 m² finished warehouse
                </h2>
                <p className="text-sm sm:text-[0.9375rem] text-ink-secondary sm:max-w-[38ch]">
                  Pull <span className="font-medium text-ink-light">mixed 100-piece wholesale lots</span> directly without fabric dyeing waits.
                </p>
              </MotionReveal>
            </div>

            {/* Right Stepped Pair (5 cols) */}
            <div className="lg:col-span-5 space-y-6 lg:pt-10">
              <MotionReveal variant="clip" delay={140} className="grid grid-cols-2 gap-3.5">
                <ParallaxMediaFrame
                  src={mediaManifest.factory.materialRolls}
                  alt={mediaManifest.factory.materialRollsAlt}
                  sizes="(max-width: 1024px) 50vw, 22vw"
                  className="aspect-[4/3] w-full"
                  range={12}
                  develop={false}
                />
                <ParallaxMediaFrame
                  src={mediaManifest.factory.sewingLines}
                  alt={mediaManifest.factory.sewingLinesAlt}
                  sizes="(max-width: 1024px) 50vw, 22vw"
                  className="aspect-[4/3] w-full"
                  range={12}
                  develop={false}
                />
              </MotionReveal>

              <DrawRule delay={180} />
              <MotionReveal delay={200}>
                <h2 className="font-serif text-2xl sm:text-[1.85rem] font-normal text-ink-light">
                  In-house materials, stated plainly
                </h2>
                <p className="mt-2 text-sm sm:text-[0.9375rem] leading-[1.6] text-ink-secondary">
                  Matte PU, water-repellent coated fabric, Oxford, and nylon stocked in Baigou.{" "}
                  <span className="font-medium text-ink-light">We never call PU genuine leather.</span>
                </p>
              </MotionReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Crisp Single-Row 4-Stage QC Strip */}
      <section className="relative isolate py-20 sm:py-24 lg:py-28">
        <AtmosphericBackdrop mode="triptych" intensity="subtle" />
        <div className="mx-auto w-full max-w-editorial px-5 sm:px-8 lg:px-12">
          <MotionReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <h2 className="font-serif text-[clamp(2.1rem,3.6vw,3.1rem)] font-normal leading-[1.06] tracking-heading text-ink-light text-balance">
              Four quality checkpoints on every bulk run
            </h2>
            <a
              href={buildQuickWhatsAppUrl("factory verification and QC standards")}
              target="_blank"
              rel="noopener noreferrer"
              className="press-scale btn-lift inline-flex h-11 shrink-0 items-center gap-2.5 self-start lg:self-end bg-champagne px-5 text-sm font-semibold text-obsidian hover:bg-champagne-hover"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>Ask Cason about QC</span>
            </a>
          </MotionReveal>

          <ol className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-8">
            {QC_STAGES.map((stage, idx) => (
              <li key={stage.step} className="min-w-0">
                <DrawRule delay={idx * 75} />
                <MotionReveal delay={60 + idx * 80} className="pt-5">
                  <span className="font-serif text-[1.85rem] font-normal leading-none tabular-nums text-champagne">
                    {stage.step}
                  </span>
                  <h3 className="mt-2.5 text-base font-medium text-ink-light">{stage.title}</h3>
                  <p className="mt-1.5 text-sm leading-[1.58] text-ink-secondary text-pretty">
                    {stage.detail}
                  </p>
                </MotionReveal>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}

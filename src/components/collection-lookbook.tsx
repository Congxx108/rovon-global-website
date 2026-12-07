"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { coreCategories, type CategorySlug } from "@/data/catalog";
import { MotionReveal } from "./motion-primitives";

/**
 * Architectural Warm-Stone Lookbook (#F4F2ED)
 * - Full APG Tabs keyboard support (roving tabIndex, arrow keys, Home/End, tabpanel)
 * - True gliding vertical indicator bar across 01–04 index rows (motion-safe gated)
 * - Sculptural bag cross-fade with reduced-motion opacity fallback
 */
export function CollectionLookbook() {
  const [activeSlug, setActiveSlug] = useState<CategorySlug>("travel");
  const [hasInteracted, setHasInteracted] = useState(false);
  const active = coreCategories.find((c) => c.slug === activeSlug) ?? coreCategories[0];

  const railRef = useRef<HTMLDivElement>(null);
  const mobileTabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const desktopTabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [indicator, setIndicator] = useState<{ top: number; height: number }>({ top: 18, height: 32 });

  useEffect(() => {
    const updateIndicator = () => {
      const btn = desktopTabRefs.current[active.slug];
      if (!btn) return;
      const h = Math.min(36, Math.round(btn.offsetHeight * 0.44));
      const top = Math.round(btn.offsetTop + (btn.offsetHeight - h) / 2);
      setIndicator({ top, height: h });
    };
    updateIndicator();
    window.addEventListener("resize", updateIndicator, { passive: true });
    return () => window.removeEventListener("resize", updateIndicator);
  }, [active.slug]);

  function selectSlug(slug: CategorySlug) {
    if (slug !== activeSlug) {
      setHasInteracted(true);
      setActiveSlug(slug);
    }
  }

  function handleTabKeyDown(
    e: KeyboardEvent<HTMLButtonElement>,
    idx: number,
    orientation: "horizontal" | "vertical",
  ) {
    const isRtl = typeof document !== "undefined" && document.documentElement.dir === "rtl";
    const nextKey = orientation === "vertical" ? "ArrowDown" : isRtl ? "ArrowLeft" : "ArrowRight";
    const prevKey = orientation === "vertical" ? "ArrowUp" : isRtl ? "ArrowRight" : "ArrowLeft";

    let targetIdx = idx;
    if (e.key === nextKey) {
      targetIdx = (idx + 1) % coreCategories.length;
    } else if (e.key === prevKey) {
      targetIdx = (idx - 1 + coreCategories.length) % coreCategories.length;
    } else if (e.key === "Home") {
      targetIdx = 0;
    } else if (e.key === "End") {
      targetIdx = coreCategories.length - 1;
    } else {
      return;
    }

    e.preventDefault();
    const nextCat = coreCategories[targetIdx];
    selectSlug(nextCat.slug);
    const refMap = orientation === "vertical" ? desktopTabRefs : mobileTabRefs;
    refMap.current[nextCat.slug]?.focus();
  }

  return (
    <div className="mt-8 lg:mt-10">
      {/* Mobile Category Tabs */}
      <div
        className="flex flex-wrap gap-2 lg:hidden mb-8"
        role="tablist"
        aria-label="Core bag categories"
        aria-orientation="horizontal"
      >
        {coreCategories.map((cat, idx) => {
          const isCurrent = cat.slug === active.slug;
          return (
            <button
              key={cat.slug}
              id={`lookbook-mobile-tab-${cat.slug}`}
              ref={(el) => {
                mobileTabRefs.current[cat.slug] = el;
              }}
              type="button"
              role="tab"
              aria-selected={isCurrent}
              aria-controls="lookbook-stage-panel"
              tabIndex={isCurrent ? 0 : -1}
              onClick={() => selectSlug(cat.slug)}
              onKeyDown={(e) => handleTabKeyDown(e, idx, "horizontal")}
              className={`press-scale px-4 py-2.5 text-[0.8125rem] font-medium border ${
                isCurrent
                  ? "border-obsidian bg-obsidian text-ink-light"
                  : "border-black/45 bg-transparent text-ink-dark hover:border-obsidian"
              }`}
            >
              {cat.shortName}
            </button>
          );
        })}
      </div>

      {/* Asymmetric 5 : 7 Editorial Lookbook Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Desktop Interactive Editorial Index Rail with True Gliding Indicator */}
        <MotionReveal delay={80} className="hidden lg:flex lg:col-span-5 flex-col justify-between">
          <div
            ref={railRef}
            role="tablist"
            aria-label="Core bag categories"
            aria-orientation="vertical"
            className="relative divide-y divide-black/[0.08] border-y border-black/[0.08]"
          >
            {/* Gliding Obsidian Indicator */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute start-0 w-[2.5px] bg-obsidian motion-safe:transition-transform duration-300 ease-precision"
              style={{
                height: `${indicator.height}px`,
                transform: `translate3d(0, ${indicator.top}px, 0)`,
              }}
            />

            {coreCategories.map((cat, idx) => {
              const isCurrent = cat.slug === active.slug;
              return (
                <button
                  key={cat.slug}
                  id={`lookbook-tab-${cat.slug}`}
                  ref={(el) => {
                    desktopTabRefs.current[cat.slug] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={isCurrent}
                  aria-controls="lookbook-stage-panel"
                  tabIndex={isCurrent ? 0 : -1}
                  onMouseEnter={() => selectSlug(cat.slug)}
                  onClick={() => selectSlug(cat.slug)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx, "vertical")}
                  className="group relative flex w-full items-baseline gap-4 py-5 text-start"
                >
                  <span
                    aria-hidden="true"
                    className={`font-mono text-[0.8125rem] tabular-nums transition-colors motion-safe:transition-[transform,color] duration-250 ease-precision ${
                      isCurrent
                        ? "motion-safe:translate-x-4 rtl:motion-safe:-translate-x-4 text-ink-dark"
                        : "translate-x-0 text-ink-inactive motion-safe:group-hover:translate-x-2 rtl:motion-safe:group-hover:-translate-x-2 group-hover:text-ink-dark"
                    }`}
                  >
                    {cat.index}
                  </span>
                  <div
                    className={`min-w-0 motion-safe:transition-transform duration-250 ease-precision ${
                      isCurrent
                        ? "motion-safe:translate-x-4 rtl:motion-safe:-translate-x-4"
                        : "translate-x-0 motion-safe:group-hover:translate-x-2 rtl:motion-safe:group-hover:-translate-x-2"
                    }`}
                  >
                    <span
                      className={`block font-serif text-[1.95rem] xl:text-[2.25rem] font-normal leading-[1.08] tracking-heading transition-colors duration-200 ${
                        isCurrent ? "text-ink-dark" : "text-ink-inactive group-hover:text-ink-dark"
                      }`}
                    >
                      {cat.name}
                    </span>
                    <span className="mt-1.5 block text-[0.8125rem] font-normal text-ink-muted">
                      {cat.materials}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-6 flex items-center justify-between gap-4 text-[0.8125rem] text-ink-muted">
            <span className="font-mono">MOQ 100 pcs · single or mixed</span>
            <span className="font-medium text-ink-dark">No public pricing</span>
          </div>
        </MotionReveal>

        {/* Right: Oversized Sculptural Product Stage with Quiet Architectural Watermark */}
        <MotionReveal delay={160} className="lg:col-span-7">
          <div
            id="lookbook-stage-panel"
            role="tabpanel"
            aria-labelledby={`lookbook-tab-${active.slug} lookbook-mobile-tab-${active.slug}`}
          >
            <div className="relative aspect-[4/3] sm:aspect-[16/10.5] w-full overflow-hidden">
              {/* Whisper architectural index watermark synced to active category */}
              <span
                key={`wm-${active.slug}`}
                aria-hidden="true"
                className={`pointer-events-none select-none absolute -top-4 end-2 font-serif text-[clamp(8.5rem,15vw,14rem)] font-normal leading-none tracking-[-0.04em] text-obsidian/[0.04] tabular-nums ${
                  hasInteracted ? "animate-swap-text" : ""
                }`}
              >
                {active.index}
              </span>

              {coreCategories.map((cat) => {
                const isCurrent = cat.slug === active.slug;
                return (
                  <div
                    key={cat.slug}
                    aria-hidden={!isCurrent}
                    className={`absolute inset-0 transition-opacity motion-safe:transition-[opacity,transform,filter] duration-500 ease-precision ${
                      isCurrent
                        ? "opacity-100 motion-safe:scale-100 motion-safe:blur-0 pointer-events-auto"
                        : "opacity-0 motion-safe:scale-[1.035] motion-safe:blur-[2px] pointer-events-none"
                    }`}
                  >
                    <Image
                      src={cat.heroImage}
                      alt={cat.name}
                      fill
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      className={
                        cat.isCutout
                          ? "object-contain p-0 sm:p-1 product-ground-shadow"
                          : "object-cover object-center factory-grade-stone ring-1 ring-inset ring-black/10"
                      }
                    />
                  </div>
                );
              })}
            </div>

            <div className="mt-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-t border-black/[0.08] pt-5">
              <div
                key={`desc-${active.slug}`}
                className={`min-w-0 max-w-md ${hasInteracted ? "animate-swap-text" : ""}`}
              >
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-[0.8125rem] text-ink-muted tabular-nums">
                    {active.index} / 04
                  </span>
                  <p className="font-serif text-2xl font-normal leading-tight text-ink-dark">
                    {active.name}
                  </p>
                </div>
                <p className="mt-1.5 text-[0.9375rem] leading-[1.55] text-ink-muted text-pretty">
                  {active.tagline}
                </p>
              </div>

              <Link
                href={`/collection?category=${active.slug}`}
                className="press-scale btn-lift group inline-flex h-11 shrink-0 items-center justify-center gap-2 bg-obsidian px-5 text-sm font-medium text-ink-light hover:bg-obsidian-elevated"
              >
                <span>Inspect {active.shortName}</span>
                <ArrowRight
                  className="h-4 w-4 rtl:rotate-180 motion-safe:transition-transform duration-150 ease-ui motion-safe:group-hover:translate-x-[3px] rtl:motion-safe:group-hover:-translate-x-[3px]"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </MotionReveal>
      </div>
    </div>
  );
}

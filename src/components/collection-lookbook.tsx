"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { coreCategories, type CategorySlug } from "@/data/catalog";
import { MotionReveal } from "./motion-primitives";

/**
 * Architectural Warm-Stone Lookbook (#F4F2ED)
 * - True gliding vertical indicator bar across 01–04 index rows
 * - Sculptural bag cross-fade with scale + micro-blur settle & watermark sync
 * - 4px text-swap animation (skipped on first mount per better-motion)
 */
export function CollectionLookbook() {
  const [activeSlug, setActiveSlug] = useState<CategorySlug>("travel");
  const [hasInteracted, setHasInteracted] = useState(false);
  const active = coreCategories.find((c) => c.slug === activeSlug) ?? coreCategories[0];

  const railRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [indicator, setIndicator] = useState<{ top: number; height: number }>({ top: 18, height: 32 });

  useEffect(() => {
    const btn = itemRefs.current[active.slug];
    if (!btn) return;
    const h = Math.min(36, Math.round(btn.offsetHeight * 0.44));
    const top = Math.round(btn.offsetTop + (btn.offsetHeight - h) / 2);
    setIndicator({ top, height: h });
  }, [active.slug]);

  function selectSlug(slug: CategorySlug) {
    if (slug !== activeSlug) {
      setHasInteracted(true);
      setActiveSlug(slug);
    }
  }

  return (
    <div className="mt-8 lg:mt-10">
      {/* Mobile Category Tabs */}
      <div
        className="flex flex-wrap gap-2 lg:hidden mb-8"
        role="tablist"
        aria-label="Core bag categories"
      >
        {coreCategories.map((cat) => {
          const isCurrent = cat.slug === active.slug;
          return (
            <button
              key={cat.slug}
              type="button"
              role="tab"
              aria-selected={isCurrent}
              onClick={() => selectSlug(cat.slug)}
              className={`press-scale px-4 py-2.5 text-[13px] font-medium border ${
                isCurrent
                  ? "border-obsidian bg-obsidian text-ink-light"
                  : "border-black/20 bg-transparent text-ink-dark hover:border-obsidian"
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
          <div ref={railRef} className="relative divide-y divide-black/[0.08] border-y border-black/[0.08]">
            {/* Gliding Obsidian Indicator */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute start-0 w-[2.5px] bg-obsidian transition-transform duration-300 ease-precision"
              style={{
                height: `${indicator.height}px`,
                transform: `translate3d(0, ${indicator.top}px, 0)`,
              }}
            />

            {coreCategories.map((cat) => {
              const isCurrent = cat.slug === active.slug;
              return (
                <button
                  key={cat.slug}
                  ref={(el) => {
                    itemRefs.current[cat.slug] = el;
                  }}
                  type="button"
                  onMouseEnter={() => selectSlug(cat.slug)}
                  onFocus={() => selectSlug(cat.slug)}
                  onClick={() => selectSlug(cat.slug)}
                  aria-pressed={isCurrent}
                  className="group relative flex w-full items-baseline gap-4 py-5 text-start focus-visible:outline-none"
                >
                  <span
                    aria-hidden="true"
                    className={`font-mono text-[13px] tabular-nums transition-[transform,color] duration-250 ease-precision ${
                      isCurrent
                        ? "translate-x-4 text-ink-dark"
                        : "translate-x-0 text-ink-inactive group-hover:translate-x-2 group-hover:text-ink-dark"
                    }`}
                  >
                    {cat.index}
                  </span>
                  <div
                    className={`min-w-0 transition-transform duration-250 ease-precision ${
                      isCurrent ? "translate-x-4" : "translate-x-0 group-hover:translate-x-2"
                    }`}
                  >
                    <span
                      className={`block font-serif text-[1.95rem] xl:text-[2.25rem] font-normal leading-[1.08] tracking-heading transition-colors duration-200 ${
                        isCurrent ? "text-ink-dark" : "text-ink-inactive group-hover:text-ink-dark"
                      }`}
                    >
                      {cat.name}
                    </span>
                    <span className="mt-1.5 block text-[13px] font-normal text-ink-muted">
                      {cat.materials}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-6 flex items-center justify-between gap-4 text-[13px] text-ink-muted">
            <span className="font-mono">MOQ 100 pcs · single or mixed</span>
            <span className="font-medium text-ink-dark">No public pricing</span>
          </div>
        </MotionReveal>

        {/* Right: Oversized Sculptural Product Stage with Quiet Architectural Watermark */}
        <MotionReveal delay={160} className="lg:col-span-7">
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
                  className={`absolute inset-0 transition-[opacity,transform,filter] duration-500 ease-precision ${
                    isCurrent
                      ? "opacity-100 scale-100 blur-0 pointer-events-auto"
                      : "opacity-0 scale-[1.035] blur-[2px] pointer-events-none"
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
                <span className="font-mono text-[13px] text-ink-muted tabular-nums">
                  {active.index} / 04
                </span>
                <p className="font-serif text-2xl font-normal leading-tight text-ink-dark">
                  {active.name}
                </p>
              </div>
              <p className="mt-1.5 text-[15px] leading-[1.55] text-ink-muted text-pretty">
                {active.tagline}
              </p>
            </div>

            <Link
              href={`/collection?category=${active.slug}`}
              className="press-scale btn-lift group inline-flex h-11 shrink-0 items-center justify-center gap-2 bg-obsidian px-5 text-sm font-medium text-ink-light hover:bg-obsidian-elevated"
            >
              <span>Inspect {active.shortName}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-150 ease-ui group-hover:translate-x-[3px]"
                strokeWidth={1.6}
              />
            </Link>
          </div>
        </MotionReveal>
      </div>
    </div>
  );
}

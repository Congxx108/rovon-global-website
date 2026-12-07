"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";
import { enContent } from "@/content/en";
import { mediaManifest } from "@/data/media-manifest";
import { MotionReveal, ParallaxMediaFrame } from "./motion-primitives";

export function CasonRulesStage() {
  const { straightTalk } = enContent;
  const [openId, setOpenId] = useState<string>("direct");

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
      {/* Left Column (5 cols): Staged Editorial Head + Parallax Documentary Portrait */}
      <div className="lg:col-span-5">
        <MotionReveal>
          <h2 className="font-serif text-[clamp(2.35rem,4.1vw,3.5rem)] font-normal leading-[1.05] tracking-heading text-ink-light text-balance">
            {straightTalk.title}
          </h2>
          <p className="mt-3.5 text-base sm:text-[1.0625rem] leading-[1.58] text-ink-secondary text-pretty max-w-[38ch]">
            {straightTalk.lead}
          </p>
        </MotionReveal>

        <MotionReveal variant="clip" delay={120} className="mt-7">
          <ParallaxMediaFrame
            src={mediaManifest.cason.floorPortrait}
            alt={mediaManifest.cason.floorPortraitAlt}
            sizes="(max-width: 1024px) 100vw, 40vw"
            className="aspect-[5/4] sm:aspect-[4/3.6] w-full"
            imgClassName="object-[50%_22%]"
            range={16}
            develop={false}
          />

          <div className="mt-4 flex items-center justify-between gap-4 text-sm">
            <span className="text-ink-secondary">Cason, Baigou sewing floor</span>
            <Link
              href="/cason"
              className="editorial-link group font-medium text-champagne"
            >
              <span>Meet Cason</span>
              <ArrowRight
                className="h-3.5 w-3.5 rtl:rotate-180 motion-safe:transition-transform duration-150 ease-ui motion-safe:group-hover:translate-x-[3px] rtl:motion-safe:group-hover:-translate-x-[3px]"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </Link>
          </div>
        </MotionReveal>
      </div>

      {/* Right Column (7 cols): Staged Numbered Index Accordion with GPU-composited motion */}
      <div className="lg:col-span-7 lg:mt-8 divide-y divide-white/[0.08] border-y border-white/[0.08]">
        {straightTalk.rules.map((rule, idx) => {
          const isOpen = openId === rule.id;
          const panelId = `rule-panel-${rule.id}`;
          const triggerId = `rule-trigger-${rule.id}`;
          return (
            <MotionReveal key={rule.id} delay={80 + idx * 75}>
              <div className="relative">
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute start-0 top-6 bottom-6 w-[2px] bg-champagne transition-opacity motion-safe:transition-[transform,opacity] duration-300 ease-precision origin-top ${
                    isOpen ? "scale-y-100 opacity-100" : "scale-y-0 opacity-0"
                  }`}
                />
                <button
                  id={triggerId}
                  type="button"
                  onClick={() => setOpenId(isOpen ? "" : rule.id)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="group flex w-full items-start justify-between gap-6 py-5 sm:py-6 text-start"
                >
                  <div
                    className={`flex items-baseline gap-4 sm:gap-5 min-w-0 motion-safe:transition-transform duration-250 ease-precision ${
                      isOpen
                        ? "translate-x-4 rtl:-translate-x-4"
                        : "translate-x-0 motion-safe:group-hover:translate-x-2 rtl:motion-safe:group-hover:-translate-x-2"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`font-mono text-[0.8125rem] tabular-nums shrink-0 transition-colors duration-200 ${
                        isOpen ? "text-champagne" : "text-champagne-dim/70 group-hover:text-champagne"
                      }`}
                    >
                      {rule.index}
                    </span>
                    <div className="min-w-0">
                      <span
                        className={`block text-[0.8125rem] font-medium transition-colors duration-200 ${
                          isOpen ? "text-champagne-dim" : "text-ink-meta"
                        }`}
                      >
                        {rule.label}
                      </span>
                      <h3 className="mt-1 font-serif text-[1.45rem] sm:text-[1.75rem] font-normal leading-[1.15] tracking-heading text-ink-light group-hover:text-champagne transition-colors duration-200 text-balance">
                        {rule.title}
                      </h3>
                    </div>
                  </div>

                  <span
                    aria-hidden="true"
                    className={`mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center transition-colors motion-safe:transition-[transform,color] duration-250 ease-precision ${
                      isOpen
                        ? "rotate-45 text-champagne"
                        : "rotate-0 text-ink-meta group-hover:text-champagne"
                    }`}
                  >
                    <Plus className="h-4 w-4" strokeWidth={1.75} />
                  </span>
                </button>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  aria-hidden={!isOpen}
                  className={`grid transition-opacity motion-safe:transition-[grid-template-rows,opacity] duration-300 ease-precision ${
                    isOpen ? "visible grid-rows-[1fr] opacity-100" : "invisible grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="ps-12 sm:ps-14 pb-6 pe-8 text-sm sm:text-[0.9375rem] leading-[1.68] text-ink-secondary text-pretty max-w-[50ch]">
                      {rule.bodyPrefix}
                      <span className="font-medium text-ink-light">{rule.bodyHighlight}</span>
                      {rule.bodySuffix}
                    </p>
                  </div>
                </div>
              </div>
            </MotionReveal>
          );
        })}
      </div>
    </div>
  );
}

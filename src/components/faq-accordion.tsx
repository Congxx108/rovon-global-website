"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { MotionReveal } from "./motion-primitives";

interface FaqItem {
  readonly q: string;
  readonly a: string;
}

export function FaqAccordion({ items }: { items: readonly FaqItem[] }) {
  const [openIdx, setOpenIdx] = useState<number>(0);

  return (
    <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
      {items.map((item, idx) => {
        const isOpen = openIdx === idx;
        const num = String(idx + 1).padStart(2, "0");
        const triggerId = `faq-trigger-${idx}`;
        const panelId = `faq-panel-${idx}`;
        return (
          <MotionReveal key={item.q} delay={idx * 55}>
            <div className="relative">
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute start-0 top-5 bottom-5 w-[2px] bg-champagne transition-opacity motion-safe:transition-[transform,opacity] duration-300 ease-precision origin-top ${
                  isOpen ? "scale-y-100 opacity-100" : "scale-y-0 opacity-0"
                }`}
              />
              <button
                id={triggerId}
                type="button"
                onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                aria-expanded={isOpen}
                aria-controls={panelId}
                className="group flex w-full items-center justify-between gap-5 py-5 sm:py-6 text-start"
              >
                <span
                  className={`flex items-baseline gap-4 min-w-0 motion-safe:transition-transform duration-250 ease-precision ${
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
                    {num}
                  </span>
                  <span className="text-base sm:text-[1.0625rem] font-medium text-ink-light group-hover:text-champagne transition-colors duration-200 text-balance">
                    {item.q}
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className={`inline-flex h-8 w-8 shrink-0 items-center justify-center transition-colors motion-safe:transition-[transform,color] duration-250 ease-precision ${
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
                  <p className="ps-12 pe-10 pb-6 text-[0.9375rem] leading-[1.68] text-ink-secondary text-pretty max-w-[60ch]">
                    {item.a}
                  </p>
                </div>
              </div>
            </div>
          </MotionReveal>
        );
      })}
    </div>
  );
}

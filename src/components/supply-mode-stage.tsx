"use client";

import { useEffect, useRef, useState } from "react";
import { enContent } from "@/content/en";
import { buildQuickWhatsAppUrl } from "@/data/site";
import { DrawRule, MotionReveal } from "./motion-primitives";
import { WhatsAppIcon } from "./social-icons";

/**
 * Open Architectural Supply Stage over 3-Panel Banner Triptych
 * - True gliding horizontal champagne tab indicator (transform-driven)
 * - Smooth 4px content swap (skipped on first mount)
 * - Staggered 01–04 editorial workflow rail
 */
export function SupplyModeStage() {
  const { supplyModes } = enContent;
  const [activeId, setActiveId] = useState<"ready-stock" | "oem-odm">("ready-stock");
  const [hasSwapped, setHasSwapped] = useState(false);
  const active = supplyModes.paths.find((p) => p.id === activeId) ?? supplyModes.paths[0];

  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [bar, setBar] = useState<{ left: number; width: number }>({ left: 0, width: 136 });

  useEffect(() => {
    const updateBar = () => {
      const btn = tabRefs.current[active.id];
      if (!btn) return;
      setBar({ left: btn.offsetLeft, width: btn.offsetWidth });
    };
    updateBar();
    window.addEventListener("resize", updateBar, { passive: true });
    return () => window.removeEventListener("resize", updateBar);
  }, [active.id]);

  function selectTab(id: "ready-stock" | "oem-odm") {
    if (id !== activeId) {
      setHasSwapped(true);
      setActiveId(id);
    }
  }

  return (
    <div className="space-y-12 sm:space-y-16">
      {/* Header + True Gliding Champagne Tab Switcher */}
      <MotionReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <h2 className="font-serif text-[clamp(2.35rem,4.1vw,3.65rem)] font-normal leading-[1.05] tracking-heading text-ink-light text-balance">
          {supplyModes.title}
        </h2>

        <div
          role="tablist"
          aria-label="Supply mode"
          className="relative inline-flex self-start lg:self-end items-center gap-7 sm:gap-9 border-b border-white/10"
        >
          {supplyModes.paths.map((path) => {
            const isSelected = path.id === active.id;
            return (
              <button
                key={path.id}
                ref={(el) => {
                  tabRefs.current[path.id] = el;
                }}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => selectTab(path.id)}
                className={`press-scale relative whitespace-nowrap pb-3 text-sm sm:text-[15px] font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-champagne ${
                  isSelected
                    ? "text-champagne"
                    : "text-ink-secondary hover:text-ink-light"
                }`}
              >
                {path.tabLabel}
              </button>
            );
          })}

          {/* Gliding Champagne Tab Indicator */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 start-0 h-[2px] bg-champagne transition-[transform,width] duration-300 ease-precision"
            style={{
              width: `${bar.width}px`,
              transform: `translate3d(${bar.left}px, 0, 0)`,
            }}
          />
        </div>
      </MotionReveal>

      {/* Seamless Spec Stage with 4px State Swap */}
      <MotionReveal delay={100}>
        <div
          key={active.id}
          className={`grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start ${
            hasSwapped ? "animate-swap-text" : ""
          }`}
        >
          <div className="lg:col-span-5">
            <h3 className="font-serif text-[1.75rem] sm:text-[2.15rem] font-normal leading-[1.14] tracking-heading text-ink-light text-balance">
              {active.headline}
            </h3>

            <div className="mt-7">
              <a
                href={buildQuickWhatsAppUrl(active.waTopic)}
                target="_blank"
                rel="noopener noreferrer"
                className="press-scale btn-lift inline-flex h-12 w-full sm:w-auto items-center justify-center gap-2.5 bg-champagne px-6 text-sm font-semibold text-obsidian hover:bg-champagne-hover"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>{active.cta}</span>
              </a>
            </div>
          </div>

          <dl className="lg:col-span-7 divide-y divide-white/[0.08] border-y border-white/[0.08] lg:ms-4">
            {active.specs.map((row) => (
              <div
                key={row.k}
                className="grid grid-cols-1 sm:grid-cols-[160px_1fr] gap-1.5 sm:gap-6 py-4 sm:py-5 items-baseline"
              >
                <dt className="font-mono text-[13px] font-normal text-ink-meta">{row.k}</dt>
                <dd className="text-[17px] sm:text-[18px] font-medium text-ink-light">{row.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </MotionReveal>

      {/* Staggered 4-Step Editorial Process Track */}
      <ol className="grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-8 pt-2">
        {supplyModes.workflowSteps.map((ws, idx) => (
          <li key={ws.step} className="min-w-0">
            <DrawRule delay={idx * 75} />
            <MotionReveal delay={60 + idx * 80} className="pt-5">
              <span className="font-serif text-[1.85rem] font-normal leading-none text-champagne tabular-nums">
                {ws.step}
              </span>
              <p className="mt-3 text-[15px] font-medium text-ink-light">{ws.title}</p>
              <p className="mt-1 text-[13px] leading-[1.5] text-ink-secondary">{ws.detail}</p>
            </MotionReveal>
          </li>
        ))}
      </ol>
    </div>
  );
}

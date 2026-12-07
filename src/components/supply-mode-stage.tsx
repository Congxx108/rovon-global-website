"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { enContent } from "@/content/en";
import { buildQuickWhatsAppUrl } from "@/data/site";
import { DrawRule, MotionReveal } from "./motion-primitives";
import { WhatsAppIcon } from "./social-icons";

/**
 * Open Architectural Supply Stage over 3-Panel Banner Triptych
 * - Full APG Tabs keyboard navigation (roving tabIndex, arrow keys, Home/End, tabpanel)
 * - GPU-only gliding horizontal champagne tab indicator (transform translate3d + scaleX, RTL-safe)
 * - Staggered 01–04 editorial workflow rail
 */
export function SupplyModeStage() {
  const { supplyModes } = enContent;
  const [activeId, setActiveId] = useState<"ready-stock" | "oem-odm">("ready-stock");
  const [hasSwapped, setHasSwapped] = useState(false);
  const active = supplyModes.paths.find((p) => p.id === activeId) ?? supplyModes.paths[0];

  const listRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [bar, setBar] = useState<{ left: number; scaleX: number }>({ left: 0, scaleX: 0.48 });

  useEffect(() => {
    const updateBar = () => {
      const btn = tabRefs.current[active.id];
      const list = listRef.current;
      if (!btn || !list || list.offsetWidth === 0) return;
      setBar({
        left: btn.offsetLeft,
        scaleX: btn.offsetWidth / list.offsetWidth,
      });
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

  function handleKeyDown(e: KeyboardEvent<HTMLButtonElement>, idx: number) {
    const isRtl = typeof document !== "undefined" && document.documentElement.dir === "rtl";
    const nextKey = isRtl ? "ArrowLeft" : "ArrowRight";
    const prevKey = isRtl ? "ArrowRight" : "ArrowLeft";
    const paths = supplyModes.paths;

    let targetIdx = idx;
    if (e.key === nextKey) {
      targetIdx = (idx + 1) % paths.length;
    } else if (e.key === prevKey) {
      targetIdx = (idx - 1 + paths.length) % paths.length;
    } else if (e.key === "Home") {
      targetIdx = 0;
    } else if (e.key === "End") {
      targetIdx = paths.length - 1;
    } else {
      return;
    }

    e.preventDefault();
    const nextPath = paths[targetIdx];
    selectTab(nextPath.id);
    tabRefs.current[nextPath.id]?.focus();
  }

  return (
    <div className="space-y-12 sm:space-y-16">
      {/* Header + True Gliding Champagne Tab Switcher */}
      <MotionReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <h2 className="font-serif text-[clamp(2.35rem,4.1vw,3.65rem)] font-normal leading-[1.05] tracking-heading text-ink-light text-balance">
          {supplyModes.title}
        </h2>

        <div
          ref={listRef}
          role="tablist"
          aria-label="Supply mode"
          className="relative inline-flex self-start lg:self-end items-center gap-7 sm:gap-9 border-b border-white/10"
        >
          {supplyModes.paths.map((path, idx) => {
            const isSelected = path.id === active.id;
            return (
              <button
                key={path.id}
                id={`supply-tab-${path.id}`}
                ref={(el) => {
                  tabRefs.current[path.id] = el;
                }}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls="supply-mode-panel"
                tabIndex={isSelected ? 0 : -1}
                onClick={() => selectTab(path.id)}
                onKeyDown={(e) => handleKeyDown(e, idx)}
                className={`press-scale relative whitespace-nowrap pb-3 text-sm sm:text-[0.9375rem] font-medium transition-colors duration-200 ${
                  isSelected
                    ? "text-champagne"
                    : "text-ink-secondary hover:text-ink-light"
                }`}
              >
                {path.tabLabel}
              </button>
            );
          })}

          {/* Gliding Champagne Tab Indicator (physical left-0 matches offsetLeft in both LTR & RTL; GPU-only transform) */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-0 h-[2px] w-full origin-left bg-champagne motion-safe:transition-transform duration-300 ease-precision"
            style={{
              transform: `translate3d(${bar.left}px, 0, 0) scaleX(${bar.scaleX})`,
            }}
          />
        </div>
      </MotionReveal>

      {/* Seamless Spec Stage */}
      <MotionReveal delay={100}>
        <div
          id="supply-mode-panel"
          role="tabpanel"
          aria-labelledby={`supply-tab-${active.id}`}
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
                className="grid grid-cols-1 sm:grid-cols-[160px_minmax(0,1fr)] gap-1.5 sm:gap-6 py-4 sm:py-5 items-baseline"
              >
                <dt className="font-mono text-[0.8125rem] font-normal text-ink-meta">{row.k}</dt>
                <dd className="text-[1.0625rem] sm:text-lg font-medium text-ink-light">{row.v}</dd>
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
              <p className="mt-3 text-[0.9375rem] font-medium text-ink-light">{ws.title}</p>
              <p className="mt-1 text-[0.8125rem] leading-[1.5] text-ink-secondary">{ws.detail}</p>
            </MotionReveal>
          </li>
        ))}
      </ol>
    </div>
  );
}

"use client";

import { useMemo, useState } from "react";
import { buildQuickWhatsAppUrl, buildWhatsAppUrl, siteConfig } from "@/data/site";
import { BaigouFactoryMap } from "./baigou-factory-map";
import { CopyEmailButton } from "./copy-email-button";
import { MotionReveal } from "./motion-primitives";
import { WhatsAppIcon } from "./social-icons";

const CATEGORY_OPTIONS = [
  "Travel & Duffel",
  "Backpacks",
  "Crossbody",
  "Chest & Waist",
  "Mixed stock",
] as const;

const MODE_OPTIONS = ["Ready stock", "OEM / custom logo"] as const;

const CARGO_OPTIONS = [
  { id: "yes", label: "Have China Cargo" },
  { id: "no", label: "Need shipping advice" },
] as const;

/**
 * Single-Accent Atelier Inquiry Desk
 * - Active selectors use translucent champagne tint (never solid bright white)
 * - Solid Champagne Gold fill is reserved exclusively for the ONE primary CTA
 * - Persistent polite live region announces brief updates for assistive tech
 */
export function WhatsAppQualifier({ showMap = false }: { showMap?: boolean }) {
  const [selectedCategories, setSelectedCategories] = useState<string[]>(["Travel & Duffel"]);
  const [supplyMode, setSupplyMode] = useState<string>(MODE_OPTIONS[0]);
  const [country, setCountry] = useState<string>("");
  const [cargoStatus, setCargoStatus] = useState<string>(CARGO_OPTIONS[0].label);
  const [hasInteracted, setHasInteracted] = useState(false);

  function toggleCategory(item: string) {
    setHasInteracted(true);
    setSelectedCategories((prev) => {
      if (prev.includes(item)) {
        return prev.length === 1 ? prev : prev.filter((x) => x !== item);
      }
      return [...prev, item];
    });
  }

  const generatedMessage = useMemo(() => {
    const dest = country.trim() || "my country";
    return `Hi Cason, I found ROVON on rovonglobal.com. Looking for ${selectedCategories.join(", ")} (${supplyMode}) shipping to ${dest}. China Cargo status: ${cargoStatus}. Please share current catalog and factory terms.`;
  }, [selectedCategories, supplyMode, country, cargoStatus]);

  const waHref = buildWhatsAppUrl(generatedMessage);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-20 items-start pt-2">
      {/* Left (8 cols): Clean Spatial Selector + Single Champagne CTA */}
      <MotionReveal delay={60} className="lg:col-span-8 space-y-8">
        <div>
          <span
            id="wq-categories-label"
            className="block font-mono text-[0.8125rem] font-normal text-ink-secondary"
          >
            Bag categories
          </span>
          <div
            role="group"
            aria-labelledby="wq-categories-label"
            className="mt-3.5 flex flex-wrap gap-2.5"
          >
            {CATEGORY_OPTIONS.map((item) => {
              const active = selectedCategories.includes(item);
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => toggleCategory(item)}
                  aria-pressed={active}
                  className={`press-scale h-11 border px-4 text-sm transition-colors duration-200 ${
                    active
                      ? "border-champagne/80 bg-champagne/15 text-champagne font-medium"
                      : "border-white/35 bg-obsidian/50 text-ink-light/85 hover:border-white/60 hover:text-ink-light"
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          <div>
            <span
              id="wq-mode-label"
              className="block font-mono text-[0.8125rem] font-normal text-ink-secondary"
            >
              Order type
            </span>
            <div
              role="group"
              aria-labelledby="wq-mode-label"
              className="mt-3.5 flex flex-wrap gap-2.5"
            >
              {MODE_OPTIONS.map((opt) => {
                const active = supplyMode === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => {
                      setSupplyMode(opt);
                      setHasInteracted(true);
                    }}
                    aria-pressed={active}
                    className={`press-scale h-11 border px-4 text-sm transition-colors duration-200 ${
                      active
                        ? "border-champagne/80 bg-champagne/15 text-champagne font-medium"
                        : "border-white/35 bg-obsidian/50 text-ink-light/85 hover:border-white/60 hover:text-ink-light"
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <span
              id="wq-cargo-label"
              className="block font-mono text-[0.8125rem] font-normal text-ink-secondary"
            >
              China Cargo agent
            </span>
            <div
              role="group"
              aria-labelledby="wq-cargo-label"
              className="mt-3.5 flex flex-wrap gap-2.5"
            >
              {CARGO_OPTIONS.map((opt) => {
                const active = cargoStatus === opt.label;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      setCargoStatus(opt.label);
                      setHasInteracted(true);
                    }}
                    aria-pressed={active}
                    className={`press-scale h-11 border px-4 text-sm transition-colors duration-200 ${
                      active
                        ? "border-champagne/80 bg-champagne/15 text-champagne font-medium"
                        : "border-white/35 bg-obsidian/50 text-ink-light/85 hover:border-white/60 hover:text-ink-light"
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Destination + THE ONE Champagne Primary CTA */}
        <div className="grid grid-cols-1 sm:grid-cols-[minmax(0,1fr)_auto] gap-6 items-end pt-1">
          <div>
            <label
              htmlFor="buyer-country"
              className="block font-mono text-[0.8125rem] font-normal text-ink-secondary"
            >
              Destination country (optional)
            </label>
            <input
              id="buyer-country"
              name="country"
              type="text"
              autoComplete="country-name"
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              placeholder="UAE, Nigeria, Mexico, Kenya…"
              className="mt-2.5 w-full border-b border-white/40 bg-transparent pb-3 text-base text-ink-light placeholder:text-ink-meta focus:border-champagne transition-colors duration-200"
            />
          </div>

          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="press-scale btn-lift inline-flex h-12 items-center justify-center gap-2.5 bg-champagne px-7 text-sm font-semibold text-obsidian hover:bg-champagne-hover whitespace-nowrap"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span>Open WhatsApp with Cason</span>
          </a>
        </div>

        {/* Stable summary ticker + polite live region for assistive tech */}
        <p className="font-mono text-[0.8125rem] text-ink-meta">
          Brief ready: <span className="text-ink-secondary">{selectedCategories.join(", ")}</span> ·{" "}
          <span className="text-champagne-dim">{supplyMode}</span>
        </p>
        <span role="status" className="sr-only">
          {hasInteracted
            ? `WhatsApp brief updated: ${selectedCategories.join(", ")}, ${supplyMode}, ${cargoStatus}.`
            : ""}
        </span>
      </MotionReveal>

      {/* Right (4 cols): Frameless Editorial Direct Desk */}
      <MotionReveal delay={160} className="lg:col-span-4 space-y-8 lg:border-s lg:border-white/[0.08] lg:ps-10">
        <div>
          <p className="font-mono text-[0.8125rem] font-normal text-ink-meta">WhatsApp direct</p>
          <p className="mt-2 font-serif text-[1.75rem] font-normal leading-tight text-ink-light tabular-nums">
            <bdi>{siteConfig.whatsappDisplay}</bdi>
          </p>
          <a
            href={buildQuickWhatsAppUrl("booking a 5-minute live WhatsApp video walk-through of the factory floor")}
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-link mt-2.5 text-[0.8125rem] font-medium text-champagne"
          >
            Book live video tour
          </a>
        </div>

        <div>
          <p className="font-mono text-[0.8125rem] font-normal text-ink-meta">Formal email</p>
          <div className="mt-2.5">
            <CopyEmailButton variant="inline" />
          </div>
        </div>

        <div>
          <p className="font-mono text-[0.8125rem] font-normal text-ink-meta">Baigou factory</p>
          <p className="mt-2 text-sm leading-[1.6] text-ink-secondary text-pretty">
            {siteConfig.address}
          </p>
          {showMap ? (
            <BaigouFactoryMap variant="contact" className="mt-4" />
          ) : (
            <a
              href={siteConfig.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link mt-2.5 text-[0.8125rem] font-medium text-champagne"
            >
              Open in Google Maps
            </a>
          )}
        </div>
      </MotionReveal>
    </div>
  );
}

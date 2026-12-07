"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { ArrowRight, X } from "lucide-react";
import {
  coreCategories,
  curatedProducts,
  type CategorySlug,
  type ProductItem,
} from "@/data/catalog";
import { buildWhatsAppUrl } from "@/data/site";
import { WhatsAppIcon } from "./social-icons";

type FilterValue = "all" | CategorySlug;

export function CollectionBrowser() {
  const searchParams = useSearchParams();
  const initialParam = searchParams.get("category") as CategorySlug | null;
  const validInitial: FilterValue =
    initialParam && coreCategories.some((c) => c.slug === initialParam) ? initialParam : "all";

  const [activeCategory, setActiveCategory] = useState<FilterValue>(validInitial);
  const [hasFiltered, setHasFiltered] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const drawerPanelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const closeTimerRef = useRef<number | null>(null);
  const wasOpenRef = useRef(false);

  function selectCategory(val: FilterValue) {
    if (val !== activeCategory) {
      setHasFiltered(true);
      setActiveCategory(val);
    }
  }

  function openProduct(item: ProductItem, triggerEl: HTMLButtonElement | null) {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    triggerRef.current = triggerEl;
    setSelectedProduct(item);
    window.requestAnimationFrame(() => {
      setDrawerOpen(true);
    });
  }

  const closeProduct = useCallback(() => {
    setDrawerOpen(false);
    if (closeTimerRef.current !== null) window.clearTimeout(closeTimerRef.current);
    const delay = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 160;
    closeTimerRef.current = window.setTimeout(() => {
      setSelectedProduct(null);
    }, delay);
  }, []);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current !== null) window.clearTimeout(closeTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (initialParam && coreCategories.some((c) => c.slug === initialParam)) {
      setActiveCategory(initialParam);
    }
  }, [initialParam]);

  useEffect(() => {
    if (!selectedProduct) {
      if (wasOpenRef.current) {
        wasOpenRef.current = false;
        triggerRef.current?.focus();
      }
      return;
    }

    wasOpenRef.current = true;
    const headerEl = document.querySelector("header");
    const mainEl = document.getElementById("main-content");
    const footerEl = document.querySelector("footer");
    const mobileBarEl = document.querySelector<HTMLElement>('[aria-label="Quick direct contact"]');

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    if (headerEl) headerEl.inert = true;
    if (mainEl) mainEl.inert = true;
    if (footerEl) footerEl.inert = true;
    if (mobileBarEl) mobileBarEl.inert = true;

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 20);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeProduct();
        return;
      }
      if (e.key !== "Tab" || !drawerPanelRef.current) return;

      const focusables = Array.from(
        drawerPanelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      );
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      if (headerEl) headerEl.inert = false;
      if (mainEl) mainEl.inert = false;
      if (footerEl) footerEl.inert = false;
      if (mobileBarEl) mobileBarEl.inert = false;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedProduct, closeProduct]);

  const filtered = useMemo(() => {
    if (activeCategory === "all") return curatedProducts;
    return curatedProducts.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const activeMeta = useMemo(() => {
    if (activeCategory === "all") return null;
    return coreCategories.find((c) => c.slug === activeCategory) ?? null;
  }, [activeCategory]);

  return (
    <>
      {/* Sharp Editorial Category Filter Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-black/15 pb-5">
        <div
          className="flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Filter by bag category"
        >
          <button
            type="button"
            aria-pressed={activeCategory === "all"}
            onClick={() => selectCategory("all")}
            className={`press-scale border px-4 py-2 text-[0.8125rem] font-medium tabular-nums transition-colors duration-200 ${
              activeCategory === "all"
                ? "border-obsidian bg-obsidian text-ink-light"
                : "border-black/45 bg-transparent text-ink-dark/85 hover:border-obsidian"
            }`}
          >
            All lines ({curatedProducts.length})
          </button>

          {coreCategories.map((cat) => {
            const active = activeCategory === cat.slug;
            return (
              <button
                key={cat.slug}
                type="button"
                aria-pressed={active}
                onClick={() => selectCategory(cat.slug)}
                className={`press-scale border px-4 py-2 text-[0.8125rem] font-medium transition-colors duration-200 ${
                  active
                    ? "border-obsidian bg-obsidian text-ink-light"
                    : "border-black/45 bg-transparent text-ink-dark/85 hover:border-obsidian"
                }`}
              >
                {cat.shortName}
              </button>
            );
          })}
        </div>

        <p className="font-mono text-[0.8125rem] text-ink-muted">
          No public pricing · MOQ 100 pcs (mix OK)
        </p>
      </div>

      {/* Persistent polite live region announcing category filter updates */}
      <p role="status" className="sr-only">
        {hasFiltered
          ? `Showing ${filtered.length} reference models${activeMeta ? ` in ${activeMeta.name}` : " across all lines"}.`
          : ""}
      </p>

      {activeMeta && (
        <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-black/10 pb-5">
          <p className="text-sm text-ink-dark/85 text-pretty">{activeMeta.tagline}</p>
          <span className="font-mono text-[0.8125rem] text-ink-muted">
            {activeMeta.materials}
          </span>
        </div>
      )}

      {/* SOLSTICE-Inspired 4:5 Portrait Editorial Lookbook Grid (Single keyboard stop per card) */}
      <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14">
        {filtered.map((item) => {
          const isStudioPlinth = item.isCutout || item.blendMultiply;
          return (
            <article
              key={item.code}
              className="group relative flex flex-col motion-safe:transition-transform duration-200 ease-ui motion-safe:hover:-translate-y-[3px]"
            >
              <div
                className={`relative block aspect-[4/5] w-full overflow-hidden ${
                  isStudioPlinth ? "bg-stone-plinth/85" : "bg-stone-plinth"
                }`}
              >
                <Image
                  src={item.image}
                  alt={`${item.name} — ${item.material}`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className={
                    item.isCutout
                      ? "object-contain p-7 product-ground-shadow motion-safe:transition-transform duration-500 ease-precision motion-safe:group-hover:scale-[1.03]"
                      : item.blendMultiply
                        ? "object-contain p-5 mix-blend-multiply motion-safe:transition-transform duration-500 ease-precision motion-safe:group-hover:scale-[1.03]"
                        : "object-cover factory-grade-stone ring-1 ring-inset ring-black/10 motion-safe:transition-transform duration-500 ease-precision motion-safe:group-hover:scale-[1.03]"
                  }
                />
              </div>

              <div className="mt-4">
                <div className="flex items-center justify-between gap-3 text-[0.8125rem] text-ink-muted">
                  <span className="font-mono tabular-nums text-ink-dark">{item.code}</span>
                  <span>{item.supplyMode}</span>
                </div>

                <h3 className="mt-1.5">
                  <button
                    type="button"
                    onClick={(e) => openProduct(item, e.currentTarget)}
                    className="flex w-full items-baseline justify-between gap-3 text-start after:absolute after:inset-0 after:content-['']"
                  >
                    <span className="font-serif text-[1.45rem] font-normal leading-[1.15] tracking-heading text-ink-dark group-hover:underline decoration-black/40 decoration-from-font [text-underline-position:from-font] underline-offset-4 text-balance">
                      {item.name}
                    </span>
                    <ArrowRight
                      className="h-4 w-4 shrink-0 text-ink-muted rtl:rotate-180 motion-safe:transition-transform duration-150 ease-ui motion-safe:group-hover:translate-x-[3px] rtl:motion-safe:group-hover:-translate-x-[3px] group-hover:text-ink-dark"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </button>
                </h3>

                <p className="mt-1.5 text-[0.8125rem] leading-[1.55] text-ink-muted text-pretty">
                  {item.material} · MOQ {item.moq}
                </p>
              </div>
            </article>
          );
        })}
      </div>

      {/* Interruptible Slide-Over Editorial Spec Sheet Drawer rendered in document.body portal */}
      {selectedProduct &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            data-open={drawerOpen ? "true" : "false"}
            className="drawer-backdrop stone-surface fixed inset-0 z-50 flex justify-end bg-obsidian/75 backdrop-blur-[2px]"
            role="dialog"
            aria-modal="true"
            aria-labelledby="spec-drawer-title"
            onClick={closeProduct}
          >
            <div
              ref={drawerPanelRef}
              data-open={drawerOpen ? "true" : "false"}
              onClick={(e) => e.stopPropagation()}
              className="drawer-panel flex h-full w-full max-w-lg flex-col justify-between overflow-y-auto overscroll-contain bg-stone-gallery text-ink-dark border-s border-black/15"
            >
              <div>
                <div className="sticky top-0 z-10 flex items-center justify-between border-b border-black/10 bg-stone-gallery px-6 py-4">
                  <div className="flex items-center gap-3 text-[0.8125rem]">
                    <span className="font-mono tabular-nums font-medium text-ink-dark">
                      {selectedProduct.code}
                    </span>
                    <span className="text-black/30" aria-hidden="true">/</span>
                    <span className="text-ink-muted">
                      {selectedProduct.categoryLabel}
                    </span>
                  </div>
                  <button
                    ref={closeButtonRef}
                    type="button"
                    onClick={closeProduct}
                    aria-label="Close specification sheet"
                    className="press-scale inline-flex h-10 w-10 items-center justify-center border border-black/45 text-ink-dark hover:border-obsidian"
                  >
                    <X className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  </button>
                </div>

                <div className="relative aspect-[4/3] w-full bg-stone-plinth overflow-hidden border-b border-black/10">
                  <Image
                    src={selectedProduct.image}
                    alt={selectedProduct.name}
                    fill
                    sizes="(max-width: 640px) 100vw, 512px"
                    className={
                      selectedProduct.isCutout
                        ? "object-contain p-8 product-ground-shadow"
                        : selectedProduct.blendMultiply
                          ? "object-contain p-6 mix-blend-multiply"
                          : "object-cover ring-1 ring-inset ring-black/10"
                    }
                  />
                </div>

                <div className="p-6 space-y-6">
                  <div>
                    <h2
                      id="spec-drawer-title"
                      className="font-serif text-[2rem] font-normal leading-[1.08] tracking-heading text-ink-dark text-balance"
                    >
                      {selectedProduct.name}
                    </h2>
                    <p className="mt-2.5 text-sm leading-[1.6] text-ink-muted text-pretty">
                      {selectedProduct.notes}
                    </p>
                  </div>

                  <dl className="divide-y divide-black/10 border-y border-black/10 text-sm">
                    <div className="grid grid-cols-[120px_minmax(0,1fr)] gap-3 py-3">
                      <dt className="font-mono text-[0.8125rem] text-ink-muted">Material</dt>
                      <dd className="font-medium text-ink-dark">{selectedProduct.material}</dd>
                    </div>
                    <div className="grid grid-cols-[120px_minmax(0,1fr)] gap-3 py-3">
                      <dt className="font-mono text-[0.8125rem] text-ink-muted">Protection</dt>
                      <dd className="text-ink-dark/90">{selectedProduct.waterResistance}</dd>
                    </div>
                    <div className="grid grid-cols-[120px_minmax(0,1fr)] gap-3 py-3">
                      <dt className="font-mono text-[0.8125rem] text-ink-muted">Structure</dt>
                      <dd className="text-ink-dark/90">{selectedProduct.structure}</dd>
                    </div>
                    <div className="grid grid-cols-[120px_minmax(0,1fr)] gap-3 py-3">
                      <dt className="font-mono text-[0.8125rem] text-ink-muted">Size</dt>
                      <dd className="font-mono tabular-nums text-ink-dark/90">{selectedProduct.dimensions}</dd>
                    </div>
                    <div className="grid grid-cols-[120px_minmax(0,1fr)] gap-3 py-3">
                      <dt className="font-mono text-[0.8125rem] text-ink-muted">MOQ</dt>
                      <dd className="font-mono tabular-nums font-medium text-ink-dark">{selectedProduct.moq}</dd>
                    </div>
                    <div className="grid grid-cols-[120px_minmax(0,1fr)] gap-3 py-3">
                      <dt className="font-mono text-[0.8125rem] text-ink-muted">Pricing</dt>
                      <dd className="text-ink-dark/90">Quoted per order on WhatsApp</dd>
                    </div>
                  </dl>

                  <div>
                    <p className="font-mono text-[0.8125rem] text-ink-muted">
                      OEM &amp; custom logo options
                    </p>
                    <p className="mt-2 text-sm leading-[1.6] text-ink-dark">
                      {selectedProduct.customOptions.join(" · ")}
                    </p>
                  </div>
                </div>
              </div>

              <div className="sticky bottom-0 border-t border-black/10 bg-stone-gallery p-5">
                <a
                  href={buildWhatsAppUrl(
                    `Hi Cason, I checked ${selectedProduct.code} (${selectedProduct.name}) on rovonglobal.com. Please share current ready-stock availability, bulk specs, and factory quote.`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="press-scale btn-lift flex h-12 w-full items-center justify-center gap-2.5 bg-obsidian px-5 text-sm font-medium text-champagne hover:bg-obsidian-elevated"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>Ask Cason about {selectedProduct.code}</span>
                </a>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}

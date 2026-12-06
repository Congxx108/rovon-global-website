"use client";

import { useEffect, useMemo, useState } from "react";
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
  const [filterTick, setFilterTick] = useState<number>(0);
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);

  function selectCategory(val: FilterValue) {
    if (val !== activeCategory) {
      setActiveCategory(val);
      setFilterTick((t) => t + 1);
    }
  }

  useEffect(() => {
    if (initialParam && coreCategories.some((c) => c.slug === initialParam)) {
      setActiveCategory(initialParam);
    }
  }, [initialParam]);

  useEffect(() => {
    if (!selectedProduct) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProduct(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedProduct]);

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
        <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Product categories">
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === "all"}
            onClick={() => selectCategory("all")}
            className={`press-scale border px-4 py-2 text-[13px] font-medium transition-colors duration-200 ${
              activeCategory === "all"
                ? "border-obsidian bg-obsidian text-ink-light"
                : "border-black/15 bg-transparent text-ink-dark/80 hover:border-obsidian"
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
                role="tab"
                aria-selected={active}
                onClick={() => selectCategory(cat.slug)}
                className={`press-scale border px-4 py-2 text-[13px] font-medium transition-colors duration-200 ${
                  active
                    ? "border-obsidian bg-obsidian text-ink-light"
                    : "border-black/15 bg-transparent text-ink-dark/80 hover:border-obsidian"
                }`}
              >
                {cat.shortName}
              </button>
            );
          })}
        </div>

        <p className="font-mono text-[13px] text-ink-muted">
          No public pricing · MOQ 100 pcs (mix OK)
        </p>
      </div>

      {activeMeta && (
        <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-black/10 pb-5">
          <p className="text-sm text-ink-dark/85 text-pretty">{activeMeta.tagline}</p>
          <span className="font-mono text-[13px] text-ink-muted whitespace-nowrap">
            {activeMeta.materials}
          </span>
        </div>
      )}

      {/* SOLSTICE-Inspired 4:5 Portrait Editorial Lookbook Grid */}
      <div
        key={`grid-${activeCategory}`}
        className={`mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14 ${
          filterTick > 0 ? "animate-swap-text" : ""
        }`}
      >
        {filtered.map((item) => {
          const isStudioPlinth = item.isCutout || item.blendMultiply;
          return (
            <article
              key={item.code}
              className="group flex flex-col transition-transform duration-200 ease-ui hover:-translate-y-[3px]"
            >
              <button
                type="button"
                onClick={() => setSelectedProduct(item)}
                aria-label={`Inspect specification for ${item.code} ${item.name}`}
                className={`relative block aspect-[4/5] w-full overflow-hidden text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-obsidian ${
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
                      ? "object-contain p-7 product-ground-shadow transition-transform duration-600 ease-precision group-hover:scale-[1.03]"
                      : item.blendMultiply
                        ? "object-contain p-5 mix-blend-multiply transition-transform duration-600 ease-precision group-hover:scale-[1.03]"
                        : "object-cover factory-grade-stone ring-1 ring-inset ring-black/10 transition-transform duration-600 ease-precision group-hover:scale-[1.03]"
                  }
                />
              </button>

              <div className="mt-4">
                <div className="flex items-center justify-between gap-3 text-[13px] text-ink-muted">
                  <span className="font-mono tabular-nums text-ink-dark">{item.code}</span>
                  <span>{item.supplyMode}</span>
                </div>

                <h3 className="mt-1.5">
                  <button
                    type="button"
                    onClick={() => setSelectedProduct(item)}
                    className="flex w-full items-baseline justify-between gap-3 text-start focus-visible:outline-none focus-visible:underline"
                  >
                    <span className="font-serif text-[1.45rem] font-normal leading-[1.15] tracking-heading text-ink-dark group-hover:underline decoration-black/40 underline-offset-4 text-balance">
                      {item.name}
                    </span>
                    <ArrowRight
                      className="h-4 w-4 shrink-0 text-ink-muted transition-transform duration-150 ease-ui group-hover:translate-x-[3px] group-hover:text-ink-dark"
                      strokeWidth={1.5}
                    />
                  </button>
                </h3>

                <p className="mt-1.5 text-[13px] leading-[1.55] text-ink-muted text-pretty">
                  {item.material} · MOQ {item.moq}
                </p>
              </div>
            </article>
          );
        })}
      </div>

      {/* Smooth Slide-Over Editorial Spec Sheet Drawer */}
      {selectedProduct && (
        <div
          className="animate-backdrop-in fixed inset-0 z-50 flex justify-end bg-obsidian/75 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="spec-drawer-title"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-drawer-in flex h-full w-full max-w-lg flex-col justify-between overflow-y-auto overscroll-contain bg-stone-gallery text-ink-dark border-s border-black/15"
          >
            <div>
              <div className="sticky top-0 z-10 flex items-center justify-between border-b border-black/10 bg-stone-gallery px-6 py-4">
                <div className="flex items-center gap-3 text-[13px]">
                  <span className="font-mono tabular-nums font-medium text-ink-dark">
                    {selectedProduct.code}
                  </span>
                  <span className="text-black/25">/</span>
                  <span className="text-ink-muted">
                    {selectedProduct.categoryLabel}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProduct(null)}
                  aria-label="Close specification sheet"
                  className="press-scale inline-flex h-9 w-9 items-center justify-center border border-black/15 text-ink-dark hover:border-obsidian"
                >
                  <X className="h-4 w-4" strokeWidth={1.6} />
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
                  <div className="grid grid-cols-[120px_1fr] gap-3 py-3">
                    <dt className="font-mono text-[13px] text-ink-muted">Material</dt>
                    <dd className="font-medium text-ink-dark">{selectedProduct.material}</dd>
                  </div>
                  <div className="grid grid-cols-[120px_1fr] gap-3 py-3">
                    <dt className="font-mono text-[13px] text-ink-muted">Protection</dt>
                    <dd className="text-ink-dark/90">{selectedProduct.waterResistance}</dd>
                  </div>
                  <div className="grid grid-cols-[120px_1fr] gap-3 py-3">
                    <dt className="font-mono text-[13px] text-ink-muted">Structure</dt>
                    <dd className="text-ink-dark/90">{selectedProduct.structure}</dd>
                  </div>
                  <div className="grid grid-cols-[120px_1fr] gap-3 py-3">
                    <dt className="font-mono text-[13px] text-ink-muted">Size</dt>
                    <dd className="font-mono tabular-nums text-ink-dark/90">{selectedProduct.dimensions}</dd>
                  </div>
                  <div className="grid grid-cols-[120px_1fr] gap-3 py-3">
                    <dt className="font-mono text-[13px] text-ink-muted">MOQ</dt>
                    <dd className="font-mono tabular-nums font-medium text-ink-dark">{selectedProduct.moq}</dd>
                  </div>
                  <div className="grid grid-cols-[120px_1fr] gap-3 py-3">
                    <dt className="font-mono text-[13px] text-ink-muted">Pricing</dt>
                    <dd className="text-ink-dark/90">Quoted per order on WhatsApp</dd>
                  </div>
                </dl>

                <div>
                  <p className="font-mono text-[13px] text-ink-muted">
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
        </div>
      )}
    </>
  );
}

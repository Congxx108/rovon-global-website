"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { activeSocialChannels, buildQuickWhatsAppUrl, siteConfig } from "@/data/site";
import { ScrollProgressBar } from "./motion-primitives";
import { SocialGlyph, WhatsAppColorIcon } from "./social-icons";
import { TopSocialDock } from "./social-matrix";

/**
 * Seamless Merged Header:
 * - At scrollY <= 24px: dissolves transparently into the full-bleed Banner with a soft top legibility gradient
 * - On scroll (> 24px): smoothly transitions (320ms) into deep matte obsidian (#0B0D10/95 + backdrop blur)
 */
export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const isSolid = scrolled || menuOpen;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 h-[72px] w-full transition-[background-color,border-color,backdrop-filter] duration-300 ease-precision ${
          isSolid
            ? "border-b border-white/[0.08] bg-obsidian/95 backdrop-blur-md"
            : "border-b border-transparent bg-[linear-gradient(180deg,rgba(11,13,16,0.78)_0%,rgba(11,13,16,0.34)_64%,rgba(11,13,16,0)_100%)]"
        }`}
      >
        <div className="mx-auto flex h-full w-full max-w-editorial items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
          {/* Sharp Architectural Brand Wordmark */}
          <Link
            href="/"
            className="press-scale inline-flex items-center gap-2 text-ink-light focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-champagne"
          >
            <span className="text-[14px] font-semibold tracking-[0.14em] uppercase">CASON</span>
            <span className="text-champagne-dim font-normal" aria-hidden="true">/</span>
            <span className="text-[14px] font-normal tracking-[0.18em] uppercase text-ink-light/80">
              ROVON
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
            {siteConfig.navItems.map((item) => {
              const isActive =
                item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative py-2 text-[14px] font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-champagne ${
                    isActive
                      ? "text-ink-light"
                      : "editorial-link text-ink-light/75 hover:text-ink-light"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      className="absolute inset-x-0 bottom-0 h-[1.5px] bg-champagne"
                      aria-hidden="true"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Cluster: Frameless Full-Color Social Links + Official Green WhatsApp CTA */}
          <div className="flex items-center gap-4 sm:gap-6">
            <TopSocialDock />

            <a
              href={buildQuickWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className={`press-scale btn-lift group inline-flex h-10 items-center gap-2 border px-3.5 sm:px-4 text-[13px] font-medium text-ink-light transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian ${
                isSolid
                  ? "border-champagne/45 bg-obsidian-surface/90 hover:border-champagne hover:bg-obsidian-elevated"
                  : "border-champagne/55 bg-obsidian/45 backdrop-blur-sm hover:border-champagne hover:bg-obsidian/75"
              }`}
            >
              <WhatsAppColorIcon className="h-[18px] w-[18px] shrink-0 transition-transform duration-200 ease-precision group-hover:scale-105" />
              <span className="whitespace-nowrap">WhatsApp Cason</span>
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              className="press-scale inline-flex md:hidden h-10 w-10 items-center justify-center text-ink-light hover:text-champagne"
            >
              {menuOpen ? <X className="h-5 w-5" strokeWidth={1.75} /> : <Menu className="h-5 w-5" strokeWidth={1.75} />}
            </button>
          </div>
        </div>
        <ScrollProgressBar visible={scrolled && !menuOpen} />
      </header>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 top-[72px] z-50 flex flex-col justify-between overflow-y-auto overscroll-contain bg-obsidian px-5 py-8 md:hidden"
        >
          <div>
            <nav className="divide-y divide-white/[0.06]">
              {[{ label: "Home", href: "/" }, ...siteConfig.navItems].map((item) => {
                const isActive =
                  item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className={`block py-4 font-serif text-3xl font-normal tracking-heading ${
                      isActive ? "text-champagne" : "text-ink-light"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="mt-10">
              <p className="text-[13px] font-medium text-ink-meta">Daily workshop channels</p>
              <div className="mt-4 space-y-3.5">
                {activeSocialChannels.map((channel) => (
                  <a
                    key={channel.id}
                    href={channel.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between py-1 text-sm text-ink-light"
                  >
                    <span className="flex items-center gap-3 min-w-0">
                      <SocialGlyph platform={channel.id} className="h-[18px] w-[18px] shrink-0" />
                      <span className="font-medium">{channel.name}</span>
                    </span>
                    <span className="truncate text-[13px] text-ink-meta ps-3">{channel.handle}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-10 pt-5 border-t border-white/[0.06] text-[13px] text-ink-meta space-y-1.5">
            <p className="text-ink-secondary">{siteConfig.email}</p>
            <p>{siteConfig.addressShort}</p>
          </div>
        </div>
      )}
    </>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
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
 * - On scroll (> 24px): smoothly transitions (300ms) into deep matte obsidian (#0B0D10/95 + backdrop blur)
 */
export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const wasOpenRef = useRef(false);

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
    const mainEl = document.getElementById("main-content");
    const footerEl = document.querySelector("footer");
    const mobileBarEl = document.querySelector<HTMLElement>('[aria-label="Quick direct contact"]');

    if (!menuOpen) {
      if (wasOpenRef.current) {
        wasOpenRef.current = false;
        menuButtonRef.current?.focus();
      }
      return;
    }

    wasOpenRef.current = true;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    if (mainEl) mainEl.inert = true;
    if (footerEl) footerEl.inert = true;
    if (mobileBarEl) mobileBarEl.inert = true;

    const firstFocusable = drawerRef.current?.querySelector<HTMLElement>(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
    );
    firstFocusable?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        return;
      }
      if (e.key !== "Tab" || !drawerRef.current) return;

      const focusables = [
        ...(menuButtonRef.current ? [menuButtonRef.current] : []),
        ...Array.from(
          drawerRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
          ),
        ),
      ];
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
      document.body.style.overflow = prevOverflow;
      if (mainEl) mainEl.inert = false;
      if (footerEl) footerEl.inert = false;
      if (mobileBarEl) mobileBarEl.inert = false;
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
        <div className="mx-auto flex h-full w-full max-w-editorial items-center justify-between gap-2 sm:gap-4 px-3 sm:px-8 lg:px-12">
          {/* Sharp Architectural Brand Wordmark */}
          <Link
            href="/"
            className="press-scale inline-flex shrink-0 items-center gap-1 sm:gap-2 text-ink-light"
          >
            <span className="text-[0.8125rem] sm:text-sm font-semibold tracking-[0.08em] sm:tracking-[0.14em] uppercase">
              CASON
            </span>
            <span className="text-champagne-dim font-normal" aria-hidden="true">/</span>
            <span className="text-[0.8125rem] sm:text-sm font-normal tracking-[0.1em] sm:tracking-[0.18em] uppercase text-ink-light/80">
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
                  className={`relative py-2 text-sm font-medium transition-colors duration-200 ${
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
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-6">
            <TopSocialDock />

            <a
              href={buildQuickWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className={`press-scale btn-lift group inline-flex h-10 items-center gap-1.5 sm:gap-2 border px-2.5 sm:px-4 text-[0.8125rem] font-medium text-ink-light transition-colors duration-200 ${
                isSolid
                  ? "border-champagne/45 bg-obsidian-surface/90 hover:border-champagne hover:bg-obsidian-elevated"
                  : "border-champagne/55 bg-obsidian/45 backdrop-blur-sm hover:border-champagne hover:bg-obsidian/75"
              }`}
            >
              <WhatsAppColorIcon className="h-[18px] w-[18px] shrink-0 motion-safe:transition-transform duration-200 ease-precision motion-safe:group-hover:scale-105" />
              <span className="whitespace-nowrap sm:hidden">WhatsApp</span>
              <span className="whitespace-nowrap hidden sm:inline">WhatsApp Cason</span>
            </a>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              className="press-scale inline-flex md:hidden h-10 w-10 shrink-0 items-center justify-center text-ink-light hover:text-champagne"
            >
              {menuOpen ? (
                <X className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
        <ScrollProgressBar visible={scrolled && !menuOpen} />
      </header>

      {/* Mobile Navigation Drawer (interruptible enter/exit + inert when closed) */}
      <div
        ref={drawerRef}
        id="mobile-nav-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
        inert={!menuOpen}
        data-open={menuOpen ? "true" : "false"}
        className={`mobile-drawer-panel fixed inset-0 top-[72px] z-50 flex flex-col justify-between overflow-y-auto overscroll-contain bg-obsidian px-5 py-8 md:hidden ${
          menuOpen ? "visible pointer-events-auto" : "invisible pointer-events-none"
        }`}
      >
        <div>
          <nav aria-label="Mobile navigation" className="divide-y divide-white/[0.06]">
            {[{ label: "Home", href: "/" }, ...siteConfig.navItems].map((item) => {
              const isActive =
                item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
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
            <p className="text-[0.8125rem] font-medium text-ink-meta">Daily workshop channels</p>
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
                  <span className="truncate text-[0.8125rem] text-ink-meta ps-3">{channel.handle}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 pt-5 border-t border-white/[0.06] text-[0.8125rem] text-ink-meta space-y-1.5">
          <p className="text-ink-secondary">{siteConfig.email}</p>
          <p>{siteConfig.addressShort}</p>
        </div>
      </div>
    </>
  );
}

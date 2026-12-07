"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Pause, Play } from "lucide-react";
import { enContent } from "@/content/en";
import { mediaManifest } from "@/data/media-manifest";
import { buildQuickWhatsAppUrl } from "@/data/site";
import { OdometerNumber } from "./motion-primitives";
import { WhatsAppIcon } from "./social-icons";

/**
 * Hero Banner Layout A (B.RONDET / FJORD Architectural Bottom-Split):
 * - Full 100svh canvas merged directly behind the transparent fixed header
 * - Upper ~58% open to Cason & the real Baigou sewing floor
 * - Lower split: Left strictly 2-line upright serif H1 | Right crisp lead + 1 solid CTA + 1 airy arrow link
 * - Bottom 4-column factory metric rail: ONLY focal "100 pcs" MOQ rolls via mechanical OdometerNumber
 */
export function HeroStage() {
  const { hero } = enContent;
  const mediaParallaxRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [videoPaused, setVideoPaused] = useState(false);

  useEffect(() => {
    const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setPrefersReducedMotion(mql.matches);
    syncMotion();
    mql.addEventListener("change", syncMotion);
    return () => mql.removeEventListener("change", syncMotion);
  }, []);

  useEffect(() => {
    const el = mediaParallaxRef.current;
    if (!el || prefersReducedMotion) return;

    let rafId = 0;
    const update = () => {
      rafId = 0;
      const y = window.scrollY;
      if (y > window.innerHeight * 1.2) return;
      const shift = Math.min(54, y * 0.08);
      el.style.transform = `translate3d(0, ${shift.toFixed(2)}px, 0)`;
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, [prefersReducedMotion]);

  function toggleVideoPlayback() {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      void v.play();
      setVideoPaused(false);
    } else {
      v.pause();
      setVideoPaused(true);
    }
  }

  return (
    <section className="relative isolate flex min-h-[100svh] w-full flex-col justify-end overflow-hidden bg-obsidian">
      {/* Full-Bleed Baigou Sewing Floor Media Layer (begins at y=0 directly under transparent header) */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div ref={mediaParallaxRef} className="relative h-full w-full">
          <div className="relative h-full w-full animate-hero-media">
            <Image
              src={mediaManifest.hero.poster}
              alt={mediaManifest.hero.alt}
              fill
              priority
              sizes="100vw"
              className="object-cover object-[52%_24%] sm:object-[50%_22%] brightness-[0.9] contrast-[1.06] saturate-[0.82]"
            />

            {mediaManifest.hero.videoEnabled && !prefersReducedMotion && (
              <video
                ref={videoRef}
                className="hidden md:block absolute inset-0 h-full w-full object-cover object-center brightness-[0.84] contrast-[1.05] saturate-[0.82]"
                autoPlay
                muted
                loop
                playsInline
                poster={mediaManifest.hero.poster}
                aria-hidden="true"
              >
                <source src={mediaManifest.hero.video} type="video/mp4" />
              </video>
            )}
          </div>
        </div>

        {/* Bottom-weighted cinema scrim: keeps upper half & Cason crisply lit, anchors lower typography */}
        <div
          className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,13,16,0.22)_0%,rgba(11,13,16,0.06)_36%,rgba(11,13,16,0.68)_66%,rgba(11,13,16,0.96)_100%)]"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-[radial-gradient(ellipse_75%_60%_at_50%_34%,rgba(11,13,16,0)_0%,rgba(11,13,16,0.42)_100%)]"
          aria-hidden="true"
        />
        <div className="grain-overlay absolute inset-0" aria-hidden="true" />
      </div>

      {/* WCAG 2.2.2 Pause/Play control whenever ambient hero video is enabled */}
      {mediaManifest.hero.videoEnabled && !prefersReducedMotion && (
        <button
          type="button"
          onClick={toggleVideoPlayback}
          aria-label={videoPaused ? "Play background workshop video" : "Pause background workshop video"}
          className="press-scale hidden md:inline-flex items-center gap-1.5 absolute top-[88px] end-8 lg:end-12 z-20 h-9 border border-white/35 bg-obsidian/70 px-3 text-xs font-medium text-ink-light backdrop-blur-sm hover:border-champagne hover:text-champagne"
        >
          {videoPaused ? (
            <Play className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
          ) : (
            <Pause className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
          )}
          <span>{videoPaused ? "Play video" : "Pause video"}</span>
        </button>
      )}

      {/* Lower Architectural Editorial Stage */}
      <div className="mx-auto w-full max-w-editorial px-5 sm:px-8 lg:px-12 pt-36 sm:pt-44 pb-7 sm:pb-9">
        {/* Bottom-Split Row: Left 2-Line H1 | Right Lead + Single Primary Action */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-end">
          <div className="lg:col-span-7 min-w-0">
            <h1 className="font-serif text-[clamp(3rem,6vw,5.35rem)] font-normal leading-[0.98] tracking-display text-ink-light">
              <span className="hero-line-mask">
                <span className="animate-hero-line-1">{hero.headlineLine1} </span>
              </span>
              <span className="hero-line-mask">
                <span className="animate-hero-line-2 text-champagne">{hero.headlineLine2}</span>
              </span>
            </h1>
          </div>

          <div className="lg:col-span-5 lg:pb-1.5 min-w-0">
            <p className="animate-hero-delay-1 text-[1.0625rem] sm:text-lg leading-[1.55] text-ink-secondary text-pretty max-w-[38ch]">
              Cason on the sewing floor. Direct wholesale from{" "}
              <span className="font-medium text-ink-light">100 pieces</span>, ready stock or custom OEM.
            </p>

            <div className="animate-hero-delay-2 mt-6 flex flex-wrap items-center gap-x-6 gap-y-3.5">
              <a
                href={buildQuickWhatsAppUrl("wholesale bags and direct factory supply")}
                target="_blank"
                rel="noopener noreferrer"
                className="press-scale btn-lift inline-flex h-12 items-center gap-2.5 bg-champagne px-6 text-sm font-semibold text-obsidian hover:bg-champagne-hover"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                <span>{hero.primaryCta}</span>
              </a>

              <Link
                href="/collection"
                className="editorial-link group py-2 text-sm font-medium text-ink-light hover:text-champagne"
              >
                <span>{hero.secondaryCta}</span>
                <ArrowRight
                  className="h-4 w-4 shrink-0 rtl:rotate-180 motion-safe:transition-transform duration-150 ease-ui motion-safe:group-hover:translate-x-[3px] rtl:motion-safe:group-hover:-translate-x-[3px]"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </div>

        {/* Clean 4-Column Architectural Proof Rail (Valid <dt> -> <dd> order via flex-col-reverse) */}
        <dl className="mt-9 sm:mt-11 grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-5 border-t border-white/15 pt-5">
          <div className="min-w-0 flex flex-col-reverse">
            <dt className="mt-1.5 font-mono text-[0.8125rem] text-ink-secondary">Sewing lines</dt>
            <dd className="font-serif text-[1.9rem] sm:text-[2.2rem] font-normal leading-none text-ink-light tabular-nums">
              50
            </dd>
          </div>

          <div className="min-w-0 flex flex-col-reverse">
            <dt className="mt-1.5 font-mono text-[0.8125rem] text-ink-secondary">Finished warehouse</dt>
            <dd className="font-serif text-[1.9rem] sm:text-[2.2rem] font-normal leading-none text-ink-light tabular-nums">
              6,000 m²
            </dd>
          </div>

          <div className="min-w-0 flex flex-col-reverse">
            <dt className="mt-1.5 font-mono text-[0.8125rem] text-ink-secondary">Workshop staff</dt>
            <dd className="font-serif text-[1.9rem] sm:text-[2.2rem] font-normal leading-none text-ink-light tabular-nums">
              400+
            </dd>
          </div>

          <div className="min-w-0 flex flex-col-reverse">
            <dt className="mt-1.5 font-mono text-[0.8125rem] text-champagne-dim">
              Starting MOQ · mix OK
            </dt>
            <dd className="font-serif text-[1.9rem] sm:text-[2.2rem] font-normal leading-none text-champagne">
              <OdometerNumber value="100 pcs" startOnMount delay={420} />
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}

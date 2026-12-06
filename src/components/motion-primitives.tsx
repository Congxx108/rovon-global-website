"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";

/**
 * 1. ScrollProgressBar — Ultra-thin 1.5px champagne progress thread along header bottom
 */
export function ScrollProgressBar({ visible = true }: { visible?: boolean }) {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;

    let rafId = 0;
    const update = () => {
      rafId = 0;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      bar.style.transform = `scaleX(${progress})`;
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] overflow-hidden transition-opacity duration-300 ease-precision ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      <div
        ref={barRef}
        className="h-full w-full origin-left bg-gradient-to-r from-champagne-dim via-champagne to-champagne-hover"
        style={{ transform: "scaleX(0)" }}
      />
    </div>
  );
}

/**
 * 2. MotionReveal — Staged scroll-into-view choreography (GPU-composited transform/opacity/blur/clip)
 */
interface MotionRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  variant?: "rise" | "clip" | "rule";
}

export function MotionReveal({
  children,
  className = "",
  delay = 0,
  variant = "rise",
}: MotionRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"idle" | "armed" | "visible">("idle");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setState("visible");
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.94) {
      setState("visible");
      return;
    }

    setState("armed");

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setState("visible");
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const dataState = state === "armed" ? "armed" : "visible";

  return (
    <div
      ref={ref}
      data-reveal={variant}
      data-state={dataState}
      style={delay > 0 ? { transitionDelay: `${delay}ms` } : undefined}
      className={className}
    >
      {children}
    </div>
  );
}

/**
 * 3. DrawRule — Architectural 1px hairline that draws left-to-right on scroll entry
 */
export function DrawRule({
  className = "",
  tone = "dark",
  delay = 0,
}: {
  className?: string;
  tone?: "dark" | "light";
  delay?: number;
}) {
  return (
    <MotionReveal variant="rule" delay={delay} className={className}>
      <div
        aria-hidden="true"
        className={`h-px w-full ${tone === "light" ? "bg-black/15" : "bg-white/10"}`}
      />
    </MotionReveal>
  );
}

/**
 * 4. OdometerNumber — Mechanical watch-style vertical slot reel (rolls only 2–3 ticks into place)
 * Reserved strictly for focal hero/proof figures (e.g. 100 pcs, ~5,000, 6,000 m²).
 * SSR renders exact value; reduced-motion stays still; zero gimmicky 0-to-6000 counting.
 */
interface OdometerNumberProps {
  value: string;
  startOnMount?: boolean;
  delay?: number;
  className?: string;
}

export function OdometerNumber({
  value,
  startOnMount = false,
  delay = 360,
  className = "",
}: OdometerNumberProps) {
  const hostRef = useRef<HTMLSpanElement>(null);
  // "settled" on SSR & reduced-motion; briefly "armed" -> "settled" once triggered on client
  const [phase, setPhase] = useState<"settled" | "armed">("settled");

  useEffect(() => {
    const el = hostRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let timerA = 0;
    let rafId = 0;

    const triggerRoll = () => {
      setPhase("armed");
      rafId = window.requestAnimationFrame(() => {
        rafId = window.requestAnimationFrame(() => {
          setPhase("settled");
        });
      });
    };

    if (startOnMount) {
      setPhase("armed");
      timerA = window.setTimeout(() => {
        setPhase("settled");
      }, delay);
      return () => {
        window.clearTimeout(timerA);
        if (rafId) window.cancelAnimationFrame(rafId);
      };
    }

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.94) {
      timerA = window.setTimeout(triggerRoll, 100);
      return () => {
        window.clearTimeout(timerA);
        if (rafId) window.cancelAnimationFrame(rafId);
      };
    }

    setPhase("armed");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            timerA = window.setTimeout(() => setPhase("settled"), 90);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.25 },
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      window.clearTimeout(timerA);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [startOnMount, delay]);

  const chars = Array.from(value);
  let digitIndex = 0;

  return (
    <span
      ref={hostRef}
      aria-label={value}
      className={`inline-flex items-baseline ${className}`}
    >
      {chars.map((ch, idx) => {
        const isDigit = ch >= "0" && ch <= "9";
        if (!isDigit) {
          return (
            <span key={`${idx}-${ch}`} aria-hidden="true" className="whitespace-pre">
              {ch}
            </span>
          );
        }

        const d = Number(ch);
        const currentDigitIdx = digitIndex++;
        // Roll only 3 crisp mechanical ticks into final digit d
        const reel = [(d + 7) % 10, (d + 8) % 10, (d + 9) % 10, d];
        const staggerMs = currentDigitIdx * 65;

        return (
          <span
            key={`${idx}-${ch}`}
            aria-hidden="true"
            className="inline-block h-[1.08em] overflow-hidden align-bottom leading-[1.08]"
          >
            <span
              className="block will-change-transform"
              style={{
                transform: phase === "armed" ? "translate3d(0, 0%, 0)" : "translate3d(0, -75%, 0)",
                transition:
                  phase === "armed"
                    ? "none"
                    : `transform 780ms cubic-bezier(0.22, 1, 0.36, 1) ${staggerMs}ms`,
              }}
            >
              {reel.map((n, rIdx) => (
                <span key={rIdx} className="block h-[1.08em] leading-[1.08]">
                  {n}
                </span>
              ))}
            </span>
          </span>
        );
      })}
    </span>
  );
}

/**
 * 5. ParallaxMediaFrame — Subtle GPU-composited scroll parallax inside overflow-hidden image frame
 */
interface ParallaxMediaFrameProps {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  range?: number;
  develop?: boolean;
  vignette?: boolean;
}

export function ParallaxMediaFrame({
  src,
  alt,
  sizes,
  className = "",
  imgClassName = "",
  priority = false,
  range = 18,
  develop = true,
  vignette = true,
}: ParallaxMediaFrameProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const layerRef = useRef<HTMLDivElement>(null);
  const [developed, setDeveloped] = useState(true);

  useEffect(() => {
    const host = hostRef.current;
    const layer = layerRef.current;
    if (!host || !layer) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDeveloped(true);
      return;
    }

    let observer: IntersectionObserver | null = null;
    if (develop) {
      const rect = host.getBoundingClientRect();
      if (rect.top >= window.innerHeight * 0.92) {
        setDeveloped(false);
        observer = new IntersectionObserver(
          (entries) => {
            for (const entry of entries) {
              if (entry.isIntersecting) {
                setDeveloped(true);
                observer?.disconnect();
                break;
              }
            }
          },
          { threshold: 0.15 },
        );
        observer.observe(host);
      }
    }

    let rafId = 0;
    const updateParallax = () => {
      rafId = 0;
      const rect = host.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      if (rect.bottom < -120 || rect.top > vh + 120) return;
      const center = rect.top + rect.height * 0.5;
      const progress = Math.max(-1, Math.min(1, (vh * 0.5 - center) / (vh * 0.75)));
      const y = (progress * range).toFixed(2);
      layer.style.transform = `translate3d(0, ${y}px, 0) scale(1.07)`;
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateParallax);
    };

    updateParallax();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      observer?.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [range, develop]);

  return (
    <div ref={hostRef} className={`group relative overflow-hidden bg-obsidian-surface ${className}`}>
      <div
        ref={layerRef}
        className="absolute inset-0 will-change-transform"
        style={{ transform: "translate3d(0, 0, 0) scale(1.07)" }}
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          data-developed={developed ? "true" : "false"}
          className={`object-cover ${develop ? "film-develop-img" : "factory-grade"} group-hover:scale-[1.025] ${imgClassName}`}
        />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10"
      />
      {vignette && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(11,13,16,0.16)_0%,rgba(11,13,16,0)_28%,rgba(11,13,16,0.36)_100%)]"
        />
      )}
    </div>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { siteConfig } from "@/data/site";

interface CopyEmailButtonProps {
  variant?: "compact" | "inline";
  className?: string;
}

export function CopyEmailButton({ variant = "inline", className = "" }: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
    } catch {
      const input = document.createElement("input");
      input.value = siteConfig.email;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
    }

    setCopied(true);
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setCopied(false), 2200);
  }

  if (variant === "compact") {
    return (
      <>
        <button
          type="button"
          onClick={handleCopy}
          aria-label={copied ? "Copied email address" : `Copy email ${siteConfig.email}`}
          className={`press-scale inline-flex h-11 items-center justify-center gap-2 border border-white/35 bg-obsidian-surface px-4 text-xs font-medium text-ink-light hover:border-champagne hover:text-champagne ${className}`}
        >
          <span className="relative h-3.5 w-3.5" aria-hidden="true">
            <Copy
              className={`absolute inset-0 h-3.5 w-3.5 transition-opacity motion-safe:transition-[transform,opacity,filter] duration-300 ease-precision ${
                copied
                  ? "opacity-0 motion-safe:scale-[0.25] motion-safe:blur-[4px]"
                  : "opacity-100 motion-safe:scale-100 motion-safe:blur-0"
              }`}
              strokeWidth={1.75}
            />
            <Check
              className={`absolute inset-0 h-3.5 w-3.5 text-champagne transition-opacity motion-safe:transition-[transform,opacity,filter] duration-300 ease-precision ${
                copied
                  ? "opacity-100 motion-safe:scale-100 motion-safe:blur-0"
                  : "opacity-0 motion-safe:scale-[0.25] motion-safe:blur-[4px]"
              }`}
              strokeWidth={1.75}
            />
          </span>
          <span>{copied ? "Copied" : "Copy email"}</span>
        </button>
        <span role="status" className="sr-only">
          {copied ? `Copied ${siteConfig.email} to clipboard` : ""}
        </span>
      </>
    );
  }

  return (
    <div className={`inline-flex flex-wrap items-center gap-2.5 ${className}`}>
      <a
        href={`mailto:${siteConfig.email}`}
        className="text-sm font-medium text-ink-light underline decoration-white/30 decoration-from-font [text-underline-position:from-font] underline-offset-4 hover:text-champagne hover:decoration-champagne transition-colors duration-200"
      >
        {siteConfig.email}
      </a>
      <button
        type="button"
        onClick={handleCopy}
        aria-label={copied ? "Copied email address" : `Copy ${siteConfig.email}`}
        className="press-scale inline-flex min-h-[28px] items-center gap-1.5 px-2 py-1 text-xs font-medium text-ink-meta hover:text-champagne transition-colors duration-200"
      >
        <span className="relative h-3 w-3" aria-hidden="true">
          <Copy
            className={`absolute inset-0 h-3 w-3 transition-opacity motion-safe:transition-[transform,opacity,filter] duration-300 ease-precision ${
              copied
                ? "opacity-0 motion-safe:scale-[0.25] motion-safe:blur-[4px]"
                : "opacity-100 motion-safe:scale-100 motion-safe:blur-0"
            }`}
            strokeWidth={1.75}
          />
          <Check
            className={`absolute inset-0 h-3 w-3 text-champagne transition-opacity motion-safe:transition-[transform,opacity,filter] duration-300 ease-precision ${
              copied
                ? "opacity-100 motion-safe:scale-100 motion-safe:blur-0"
                : "opacity-0 motion-safe:scale-[0.25] motion-safe:blur-[4px]"
            }`}
            strokeWidth={1.75}
          />
        </span>
        <span>{copied ? "Copied" : "Copy"}</span>
      </button>
      <span role="status" className="sr-only">
        {copied ? `Copied ${siteConfig.email} to clipboard` : ""}
      </span>
    </div>
  );
}

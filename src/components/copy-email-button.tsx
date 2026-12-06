"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { siteConfig } from "@/data/site";

interface CopyEmailButtonProps {
  variant?: "card" | "compact" | "inline";
  className?: string;
}

export function CopyEmailButton({ variant = "card", className = "" }: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      const input = document.createElement("input");
      input.value = siteConfig.email;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  }

  if (variant === "compact") {
    return (
      <button
        type="button"
        onClick={handleCopy}
        aria-label={copied ? "Email address copied" : `Copy ${siteConfig.email}`}
        className={`press-scale inline-flex h-11 items-center justify-center gap-2 border border-white/15 bg-obsidian-surface px-4 text-xs font-medium text-ink-light hover:border-champagne hover:text-champagne focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-champagne ${className}`}
      >
        <span className="relative h-3.5 w-3.5" aria-hidden="true">
          <Copy
            className={`absolute inset-0 h-3.5 w-3.5 transition-[transform,opacity,filter] duration-300 ease-precision ${
              copied ? "scale-[0.25] opacity-0 blur-[4px]" : "scale-100 opacity-100 blur-0"
            }`}
            strokeWidth={1.7}
          />
          <Check
            className={`absolute inset-0 h-3.5 w-3.5 text-champagne transition-[transform,opacity,filter] duration-300 ease-precision ${
              copied ? "scale-100 opacity-100 blur-0" : "scale-[0.25] opacity-0 blur-[4px]"
            }`}
            strokeWidth={2}
          />
        </span>
        <span>{copied ? "Copied" : "Copy Email"}</span>
      </button>
    );
  }

  if (variant === "inline") {
    return (
      <div className={`inline-flex flex-wrap items-center gap-2.5 ${className}`}>
        <a
          href={`mailto:${siteConfig.email}`}
          className="text-sm font-medium text-ink-light underline decoration-white/25 underline-offset-4 hover:text-champagne hover:decoration-champagne transition-colors duration-200"
        >
          {siteConfig.email}
        </a>
        <button
          type="button"
          onClick={handleCopy}
          aria-label={copied ? "Email copied" : "Copy email address"}
          className="press-scale inline-flex items-center gap-1.5 px-1.5 py-1 text-[12px] font-medium text-ink-meta hover:text-champagne transition-colors duration-200"
        >
          <span className="relative h-3 w-3" aria-hidden="true">
            <Copy
              className={`absolute inset-0 h-3 w-3 transition-[transform,opacity,filter] duration-300 ease-precision ${
                copied ? "scale-[0.25] opacity-0 blur-[4px]" : "scale-100 opacity-100 blur-0"
              }`}
              strokeWidth={1.7}
            />
            <Check
              className={`absolute inset-0 h-3 w-3 text-champagne transition-[transform,opacity,filter] duration-300 ease-precision ${
                copied ? "scale-100 opacity-100 blur-0" : "scale-[0.25] opacity-0 blur-[4px]"
              }`}
              strokeWidth={2}
            />
          </span>
          <span>{copied ? "Copied" : "Copy"}</span>
        </button>
      </div>
    );
  }

  return (
    <div className={`border border-white/10 bg-obsidian/90 p-6 ${className}`}>
      <p className="text-xs font-medium uppercase tracking-[0.12em] text-ink-meta">
        Formal email desk
      </p>
      <p className="mt-2.5 text-lg font-semibold tracking-[-0.015em] text-ink-light break-all">
        {siteConfig.email}
      </p>
      <p className="mt-2 text-sm leading-[1.6] text-ink-secondary text-pretty">
        For OEM tech packs, logo artwork files, or company purchase specifications.
      </p>

      <div className="mt-5 flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={handleCopy}
          className="press-scale inline-flex h-10 items-center gap-2 border border-white/20 bg-obsidian-surface px-4 text-xs sm:text-sm font-medium text-ink-light hover:border-champagne hover:text-champagne focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-champagne"
        >
          <span className="relative h-3.5 w-3.5" aria-hidden="true">
            <Copy
              className={`absolute inset-0 h-3.5 w-3.5 transition-[transform,opacity,filter] duration-300 ease-precision ${
                copied ? "scale-[0.25] opacity-0 blur-[4px]" : "scale-100 opacity-100 blur-0"
              }`}
              strokeWidth={1.65}
            />
            <Check
              className={`absolute inset-0 h-3.5 w-3.5 text-champagne transition-[transform,opacity,filter] duration-300 ease-precision ${
                copied ? "scale-100 opacity-100 blur-0" : "scale-[0.25] opacity-0 blur-[4px]"
              }`}
              strokeWidth={2}
            />
          </span>
          <span>{copied ? "Copied" : "Copy Email"}</span>
        </button>

        <a
          href={`mailto:${siteConfig.email}?subject=${encodeURIComponent("Wholesale / OEM Bag Inquiry — ROVON")}`}
          className="press-scale inline-flex h-10 items-center border border-white/15 px-4 text-xs sm:text-sm font-medium text-ink-secondary hover:border-white/30 hover:text-ink-light focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-champagne"
        >
          Open Mail App
        </a>
      </div>
    </div>
  );
}

import Link from "next/link";
import { buildQuickWhatsAppUrl } from "@/data/site";
import { WhatsAppIcon } from "@/components/social-icons";

export default function NotFound() {
  return (
    <section className="flex min-h-[100svh] items-center bg-obsidian pt-[124px] pb-24">
      <div className="mx-auto w-full max-w-editorial px-5 sm:px-8 lg:px-12">
        <p className="font-mono text-[0.8125rem] text-champagne-dim">404 · Route unavailable</p>
        <h1 className="mt-3 max-w-xl font-serif text-[clamp(2.5rem,5vw,4.25rem)] font-normal leading-[1.04] tracking-display text-ink-light text-balance">
          Page not found
        </h1>
        <p className="mt-4 max-w-lg text-base leading-[1.65] text-ink-secondary text-pretty">
          Return to the homepage, browse our four core bag lines, or message Cason directly on WhatsApp.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3.5">
          <Link
            href="/"
            className="press-scale btn-lift inline-flex h-12 items-center bg-champagne px-6 text-sm font-semibold text-obsidian hover:bg-champagne-hover"
          >
            Back to homepage
          </Link>
          <Link
            href="/collection"
            className="press-scale btn-lift inline-flex h-12 items-center border border-white/35 px-6 text-sm font-medium text-ink-light hover:border-champagne hover:text-champagne"
          >
            Browse 4 core lines
          </Link>
          <a
            href={buildQuickWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="press-scale btn-lift inline-flex h-12 items-center gap-2 border border-white/35 px-6 text-sm font-medium text-ink-light hover:border-champagne hover:text-champagne"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span>WhatsApp Cason</span>
          </a>
        </div>
      </div>
    </section>
  );
}

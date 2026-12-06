"use client";

import { useEffect, useState } from "react";
import { buildQuickWhatsAppUrl } from "@/data/site";
import { CopyEmailButton } from "./copy-email-button";
import { WhatsAppIcon } from "./social-icons";

export function MobileActionBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 420);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      aria-label="Quick direct contact"
      className={`fixed inset-x-0 bottom-0 z-30 md:hidden border-t border-white/10 bg-obsidian px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] transition-[transform,opacity] duration-250 ease-precision ${
        visible
          ? "translate-y-0 opacity-100 pointer-events-auto"
          : "translate-y-full opacity-0 pointer-events-none"
      }`}
    >
      <div className="mx-auto flex max-w-md items-center gap-2">
        <a
          href={buildQuickWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="press-scale flex-1 inline-flex h-11 items-center justify-center gap-2 bg-champagne px-4 text-xs font-semibold text-obsidian"
        >
          <WhatsAppIcon className="h-3.5 w-3.5 shrink-0" />
          <span>WhatsApp Cason</span>
        </a>
        <CopyEmailButton variant="compact" />
      </div>
    </div>
  );
}

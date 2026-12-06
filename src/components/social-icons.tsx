"use client";

import { useId, type SVGProps } from "react";
import type { SocialPlatformId } from "@/data/site";

export function FacebookColorIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <rect width="24" height="24" rx="5" fill="#1877F2" />
      <path
        fill="#FFFFFF"
        d="M15.8 15.2l.53-3.45h-3.3V9.5c0-.94.46-1.86 1.94-1.86h1.5V4.7S15.1 4.46 13.8 4.46c-2.73 0-4.51 1.65-4.51 4.65v2.64H6.27v3.45h3.02V24h3.74v-8.8h2.77Z"
      />
    </svg>
  );
}

export function InstagramColorIcon(props: SVGProps<SVGSVGElement>) {
  const uid = useId().replace(/:/g, "");
  const grad1 = `ig-g1-${uid}`;
  const grad2 = `ig-g2-${uid}`;

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <defs>
        <radialGradient id={grad1} cx="30%" cy="107%" r="150%">
          <stop offset="0%" stopColor="#FDF497" />
          <stop offset="5%" stopColor="#FDF497" />
          <stop offset="45%" stopColor="#FD5949" />
          <stop offset="60%" stopColor="#D6249F" />
          <stop offset="90%" stopColor="#285AEB" />
        </radialGradient>
        <linearGradient id={grad2} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#4F5BD5" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#FA7E1E" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="24" height="24" rx="5.5" fill={`url(#${grad1})`} />
      <rect width="24" height="24" rx="5.5" fill={`url(#${grad2})`} />
      <rect
        x="5"
        y="5"
        width="14"
        height="14"
        rx="4"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="1.85"
      />
      <circle cx="12" cy="12" r="3.2" fill="none" stroke="#FFFFFF" strokeWidth="1.85" />
      <circle cx="16.1" cy="7.9" r="1.05" fill="#FFFFFF" />
    </svg>
  );
}

export function TikTokColorIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <rect width="24" height="24" rx="5" fill="#0B0D10" stroke="rgba(255,255,255,0.14)" strokeWidth="1" />
      {/* Cyan offset layer */}
      <path
        fill="#25F4EE"
        d="M15.65 6.8a3.8 3.8 0 0 1-1.18-2.45h-2.1v9.52a1.95 1.95 0 1 1-1.36-1.86V9.9a4.08 4.08 0 1 0 3.45 4.03V9.14a5.8 5.8 0 0 0 3.38 1.09V8.18a3.82 3.82 0 0 1-2.19-1.38Z"
        transform="translate(-0.7 -0.55)"
      />
      {/* Magenta offset layer */}
      <path
        fill="#FE2C55"
        d="M15.65 6.8a3.8 3.8 0 0 1-1.18-2.45h-2.1v9.52a1.95 1.95 0 1 1-1.36-1.86V9.9a4.08 4.08 0 1 0 3.45 4.03V9.14a5.8 5.8 0 0 0 3.38 1.09V8.18a3.82 3.82 0 0 1-2.19-1.38Z"
        transform="translate(0.7 0.55)"
      />
      {/* Pure white core layer */}
      <path
        fill="#FFFFFF"
        d="M15.65 6.8a3.8 3.8 0 0 1-1.18-2.45h-2.1v9.52a1.95 1.95 0 1 1-1.36-1.86V9.9a4.08 4.08 0 1 0 3.45 4.03V9.14a5.8 5.8 0 0 0 3.38 1.09V8.18a3.82 3.82 0 0 1-2.19-1.38Z"
      />
    </svg>
  );
}

export function YouTubeColorIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <rect width="24" height="24" rx="5" fill="#FF0000" />
      <path fill="#FFFFFF" d="M9.8 8.3v7.4l6.3-3.7-6.3-3.7Z" />
    </svg>
  );
}

export function WhatsAppColorIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <circle cx="12" cy="12" r="11" fill="#25D366" />
      <path
        fill="#FFFFFF"
        d="M12.03 5.5a6.45 6.45 0 0 0-5.58 9.69l-.93 3.31 3.38-.89a6.45 6.45 0 1 0 3.13-12.11Zm0 11.8a5.34 5.34 0 0 1-2.73-.75l-.2-.12-2 .52.53-1.95-.13-.2a5.36 5.36 0 1 1 4.53 2.5Zm2.94-4c-.16-.08-.95-.47-1.1-.53-.15-.05-.26-.08-.37.08-.11.16-.42.53-.52.64-.1.11-.19.12-.35.04a4.4 4.4 0 0 1-1.3-.8 4.85 4.85 0 0 1-.9-1.12c-.1-.16-.01-.25.07-.33.07-.07.16-.19.24-.29.08-.1.11-.16.16-.27.06-.11.03-.2-.01-.29-.04-.08-.37-.89-.5-1.21-.13-.32-.27-.28-.37-.28h-.31c-.11 0-.29.04-.44.2-.15.16-.57.56-.57 1.36s.59 1.58.67 1.69c.08.11 1.16 1.77 2.81 2.48.4.17.7.27.94.35.4.12.75.11 1.04.07.31-.05.95-.39 1.09-.77.14-.37.14-.7.1-.77-.04-.07-.15-.11-.31-.19Z"
      />
    </svg>
  );
}

/** Monochrome WhatsApp glyph for solid champagne primary buttons */
export function WhatsAppIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12.04 2.5a9.45 9.45 0 0 0-8.17 14.2L2.5 21.5l4.94-1.3A9.45 9.45 0 1 0 12.04 2.5Zm0 17.3a7.83 7.83 0 0 1-4-.1l-.29-.15-2.93.77.78-2.86-.18-.3a7.85 7.85 0 1 1 6.62 2.64Zm4.3-5.86c-.24-.12-1.4-.7-1.61-.78-.22-.08-.38-.12-.54.12-.16.24-.62.78-.76.94-.14.16-.28.18-.52.06a6.45 6.45 0 0 1-1.9-1.17 7.1 7.1 0 0 1-1.32-1.64c-.14-.24-.01-.37.1-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.2-.47-.4-.4-.54-.41h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.7 2.6 4.12 3.64.58.25 1.03.4 1.38.51.58.18 1.1.16 1.52.1.46-.07 1.4-.57 1.6-1.12.2-.55.2-1.02.14-1.12-.06-.1-.22-.16-.46-.28Z" />
    </svg>
  );
}

export function SocialGlyph({
  platform,
  className = "h-4 w-4",
}: {
  platform: SocialPlatformId;
  className?: string;
}) {
  switch (platform) {
    case "facebook":
      return <FacebookColorIcon className={className} />;
    case "instagram":
      return <InstagramColorIcon className={className} />;
    case "tiktok":
      return <TikTokColorIcon className={className} />;
    case "youtube":
      return <YouTubeColorIcon className={className} />;
  }
}

import { activeSocialChannels, socialChannels, type SocialPlatformId } from "@/data/site";
import { SocialGlyph } from "./social-icons";

const PLATFORM_ACCENT: Record<SocialPlatformId, string> = {
  facebook: "bg-[#1877F2]",
  instagram: "bg-[#E1306C]",
  tiktok: "bg-[#25F4EE]",
  youtube: "bg-[#FF0000]",
};

/**
 * 1. Top Header Frameless Full-Color Social Bar
 * Official full-color platform icons seated directly on the matte obsidian header
 * with zero outer box cages, subtle brand-accent bottom bar on hover, and spotlight dimming.
 */
export function TopSocialDock() {
  return (
    <div
      aria-label="Cason daily workshop social channels"
      className="hidden lg:flex items-center gap-4 xl:gap-5 social-dock-group"
    >
      {activeSocialChannels.map((channel) => (
        <a
          key={channel.id}
          href={channel.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${channel.name}: ${channel.handle}`}
          title={`${channel.name} — ${channel.handle}`}
          className="social-dock-item group relative inline-flex items-center gap-2 py-1.5 text-ink-secondary hover:text-ink-light focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-champagne transition-[color,opacity] duration-200 ease-precision"
        >
          <SocialGlyph
            platform={channel.id}
            className="h-[18px] w-[18px] shrink-0 transition-transform duration-200 ease-precision group-hover:scale-105"
          />
          <span className="text-[12px] font-medium tracking-[0.04em]">
            {channel.shortLabel}
          </span>
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] origin-left scale-x-0 ${PLATFORM_ACCENT[channel.id]} transition-transform duration-200 ease-precision group-hover:scale-x-100`}
          />
        </a>
      ))}
    </div>
  );
}

/**
 * 2. Hero Bottom Edge Social Strip (Official Full-Color Platform Icons)
 */
export function HeroSocialRail() {
  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 social-dock-group">
      <span className="text-[13px] font-medium text-ink-meta">Daily workshop</span>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
        {activeSocialChannels.map((channel) => (
          <a
            key={channel.id}
            href={channel.href}
            target="_blank"
            rel="noopener noreferrer"
            className="social-dock-item group relative inline-flex items-center gap-2 py-1 text-[13px] font-medium text-ink-light/90 hover:text-ink-light focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-champagne transition-[color,opacity] duration-200 ease-precision"
          >
            <SocialGlyph
              platform={channel.id}
              className="h-4 w-4 shrink-0 transition-transform duration-200 ease-precision group-hover:scale-105"
            />
            <span>{channel.name}</span>
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] origin-left scale-x-0 ${PLATFORM_ACCENT[channel.id]} transition-transform duration-200 ease-precision group-hover:scale-x-100`}
            />
          </a>
        ))}
      </div>
    </div>
  );
}

/**
 * 3. Footer Open 4-Column Typographic Social Row (Zero Outer Box Cage)
 */
export function SocialMatrixGrid() {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-7 social-dock-group">
      {socialChannels.map((channel) => {
        const inner = (
          <div
            className={`relative flex h-full flex-col justify-between pb-3 transition-opacity duration-200 ease-precision ${
              channel.active ? "" : "opacity-45"
            }`}
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 text-ink-light">
                <SocialGlyph
                  platform={channel.id}
                  className="h-[19px] w-[19px] shrink-0 transition-transform duration-200 ease-precision group-hover:scale-105"
                />
                <span className="text-[15px] font-semibold tracking-[-0.01em] group-hover:text-champagne transition-colors duration-200">
                  {channel.name}
                </span>
              </div>
              {!channel.active && (
                <span className="text-[12px] font-medium text-ink-meta">Soon</span>
              )}
            </div>

            <p className="mt-2.5 text-[13px] font-medium text-ink-secondary truncate">
              {channel.handle}
            </p>

            {channel.active && (
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] origin-left scale-x-0 ${PLATFORM_ACCENT[channel.id]} transition-transform duration-250 ease-precision group-hover:scale-x-100`}
              />
            )}
          </div>
        );

        if (!channel.active || !channel.href) {
          return (
            <div key={channel.id} className="min-w-0">
              {inner}
            </div>
          );
        }

        return (
          <a
            key={channel.id}
            href={channel.href}
            target="_blank"
            rel="noopener noreferrer"
            className="social-dock-item group min-w-0 block focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-champagne"
          >
            {inner}
          </a>
        );
      })}
    </div>
  );
}

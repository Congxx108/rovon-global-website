import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data/site";

interface BaigouFactoryMapProps {
  variant?: "contact" | "footer";
  className?: string;
}

/**
 * Bespoke Architectural Obsidian & Champagne Vector Map (Zero external iframes)
 * - Loads in 0ms globally & in China with zero broken Google Maps embeds
 * - Matches locked #0B0D10 matte obsidian + #E8D6B0 champagne gold palette & 0px geometry
 * - Clicking opens the exact verified Baigou factory address in Google Maps
 */
export function BaigouFactoryMap({
  variant = "contact",
  className = "",
}: BaigouFactoryMapProps) {
  const isFooter = variant === "footer";

  return (
    <a
      href={siteConfig.googleMapsUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Open ${siteConfig.address} in Google Maps`}
      className={`press-scale group relative block overflow-hidden border border-white/10 bg-obsidian-surface transition-[border-color,transform] duration-250 ease-precision hover:border-champagne/60 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-champagne ${
        isFooter ? "h-[92px] w-full sm:w-[216px] shrink-0" : "aspect-[16/10] w-full"
      } ${className}`}
    >
      {/* Bespoke Dark Cartographic SVG — Wuyi East Road, Baigou Town, Gaobeidian */}
      <svg
        viewBox={isFooter ? "0 0 260 112" : "0 0 420 260"}
        role="img"
        aria-label="Architectural street map showing ROVON bag factory on Wuyi East Road, Baigou Town, Hebei, China"
        className="h-full w-full transition-transform duration-600 ease-precision group-hover:scale-[1.035]"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <radialGradient id={`rovon-pin-glow-${variant}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#E8D6B0" stopOpacity="0.34" />
            <stop offset="55%" stopColor="#E8D6B0" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#E8D6B0" stopOpacity="0" />
          </radialGradient>
          <pattern
            id={`rovon-grid-${variant}`}
            width={isFooter ? "26" : "30"}
            height={isFooter ? "26" : "30"}
            patternUnits="userSpaceOnUse"
          >
            <path
              d={isFooter ? "M 26 0 L 0 0 0 26" : "M 30 0 L 0 0 0 30"}
              fill="none"
              stroke="rgba(255,255,255,0.038)"
              strokeWidth="0.75"
            />
          </pattern>
        </defs>

        {/* Base matte obsidian canvas + fine architectural survey grid */}
        <rect width="100%" height="100%" fill="#0D1015" />
        <rect width="100%" height="100%" fill={`url(#rovon-grid-${variant})`} />

        {isFooter ? (
          <>
            {/* Subtle urban factory blocks */}
            <rect x="26" y="14" width="44" height="22" fill="#141820" stroke="rgba(255,255,255,0.04)" strokeWidth="0.6" />
            <rect x="82" y="16" width="52" height="24" fill="#141820" stroke="rgba(255,255,255,0.04)" strokeWidth="0.6" />
            <rect x="148" y="18" width="48" height="20" fill="#151A22" stroke="rgba(232,214,176,0.12)" strokeWidth="0.7" />
            <rect x="206" y="14" width="42" height="26" fill="#141820" stroke="rgba(255,255,255,0.04)" strokeWidth="0.6" />
            <rect x="34" y="64" width="54" height="28" fill="#13171F" stroke="rgba(255,255,255,0.035)" strokeWidth="0.6" />
            <rect x="146" y="66" width="58" height="26" fill="#13171F" stroke="rgba(255,255,255,0.035)" strokeWidth="0.6" />

            {/* Secondary Baigou street arteries */}
            <path
              d="M 76 0 L 76 112 M 138 0 L 140 112 M 202 0 L 200 112"
              fill="none"
              stroke="rgba(255,255,255,0.09)"
              strokeWidth="1.2"
            />
            <path
              d="M 0 96 L 260 94"
              fill="none"
              stroke="rgba(255,255,255,0.06)"
              strokeWidth="1"
            />

            {/* Primary Avenue: Wuyi East Road */}
            <path
              d="M 0 54 C 72 54, 148 52, 260 48"
              fill="none"
              stroke="rgba(232,214,176,0.34)"
              strokeWidth="2.4"
            />

            {/* Soft champagne focal glow around ROVON Factory */}
            <circle cx="168" cy="51" r="34" fill={`url(#rovon-pin-glow-${variant})`} />

            {/* Precision Architectural Pin (No. 376) */}
            <circle cx="168" cy="51" r="9" fill="none" stroke="rgba(232,214,176,0.38)" strokeWidth="1" />
            <circle cx="168" cy="51" r="3.4" fill="#E8D6B0" />

            {/* Minimal street & factory markers */}
            <text
              x="12"
              y="46"
              fill="rgba(167,176,188,0.68)"
              fontSize="7.5"
              fontFamily="var(--font-mono), monospace"
              letterSpacing="0.06em"
            >
              WUYI EAST RD
            </text>
            <text
              x="168"
              y="33"
              textAnchor="middle"
              fill="#E8D6B0"
              fontSize="8"
              fontWeight="500"
              fontFamily="var(--font-mono), monospace"
              letterSpacing="0.1em"
            >
              ROVON · NO. 376
            </text>
          </>
        ) : (
          <>
            {/* Architectural Baigou District Footprint Blocks */}
            <rect x="30" y="24" width="66" height="44" fill="#131720" stroke="rgba(255,255,255,0.045)" strokeWidth="0.8" />
            <rect x="114" y="22" width="76" height="48" fill="#131720" stroke="rgba(255,255,255,0.045)" strokeWidth="0.8" />
            <rect x="208" y="26" width="84" height="50" fill="#161B24" stroke="rgba(232,214,176,0.16)" strokeWidth="0.9" />
            <rect x="310" y="20" width="82" height="52" fill="#131720" stroke="rgba(255,255,255,0.045)" strokeWidth="0.8" />

            <rect x="26" y="142" width="74" height="52" fill="#12161E" stroke="rgba(255,255,255,0.04)" strokeWidth="0.8" />
            <rect x="118" y="146" width="72" height="46" fill="#12161E" stroke="rgba(255,255,255,0.04)" strokeWidth="0.8" />
            <rect x="210" y="144" width="82" height="50" fill="#141821" stroke="rgba(255,255,255,0.05)" strokeWidth="0.8" />
            <rect x="312" y="140" width="78" height="56" fill="#12161E" stroke="rgba(255,255,255,0.04)" strokeWidth="0.8" />

            {/* Subtle river / regional highway contours */}
            <path
              d="M 0 218 C 120 212, 260 222, 420 206"
              fill="none"
              stroke="rgba(255,255,255,0.06)"
              strokeWidth="1.2"
              strokeDasharray="4 4"
            />

            {/* Secondary North-South cross streets */}
            <path
              d="M 105 0 L 105 260 M 199 0 L 201 260 M 301 0 L 299 260"
              fill="none"
              stroke="rgba(255,255,255,0.09)"
              strokeWidth="1.4"
            />
            <path
              d="M 0 82 L 420 78 M 0 205 L 420 198"
              fill="none"
              stroke="rgba(255,255,255,0.06)"
              strokeWidth="1"
            />

            {/* Primary Avenue: Wuyi East Road */}
            <path
              d="M 0 128 C 110 128, 240 124, 420 118"
              fill="none"
              stroke="rgba(232,214,176,0.38)"
              strokeWidth="3"
            />
            <path
              d="M 0 128 C 110 128, 240 124, 420 118"
              fill="none"
              stroke="rgba(232,214,176,0.12)"
              strokeWidth="8"
            />

            {/* Focal glow around ROVON Factory */}
            <circle cx="246" cy="123" r="64" fill={`url(#rovon-pin-glow-${variant})`} />

            {/* Crosshair & Precision Architectural Pin */}
            <path
              d="M 246 98 L 246 108 M 246 138 L 246 148 M 221 123 L 231 123 M 261 123 L 271 123"
              stroke="rgba(232,214,176,0.34)"
              strokeWidth="0.9"
            />
            <circle cx="246" cy="123" r="14" fill="none" stroke="rgba(232,214,176,0.45)" strokeWidth="1" />
            <circle cx="246" cy="123" r="4.5" fill="#E8D6B0" />

            {/* Clean Architectural Labels */}
            <text
              x="24"
              y="117"
              fill="rgba(245,247,250,0.68)"
              fontSize="9.5"
              fontFamily="var(--font-mono), monospace"
              letterSpacing="0.08em"
            >
              WUYI EAST ROAD
            </text>
            <text
              x="246"
              y="90"
              textAnchor="middle"
              fill="#E8D6B0"
              fontSize="10"
              fontWeight="500"
              fontFamily="var(--font-mono), monospace"
              letterSpacing="0.12em"
            >
              ROVON FACTORY · NO. 376
            </text>
            <text
              x="24"
              y="240"
              fill="rgba(167,176,188,0.55)"
              fontSize="8.5"
              fontFamily="var(--font-mono), monospace"
              letterSpacing="0.08em"
            >
              BAIGOU TOWN · GAOBEIDIAN · HEBEI
            </text>
            <text
              x="396"
              y="32"
              textAnchor="end"
              fill="rgba(167,176,188,0.5)"
              fontSize="8"
              fontFamily="var(--font-mono), monospace"
              letterSpacing="0.08em"
            >
              BEIJING ↑
            </text>
          </>
        )}
      </svg>

      {/* Bottom Edge Interactive Map Bar */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-obsidian/90 via-obsidian/55 to-transparent ${
          isFooter ? "px-2.5 py-1.5" : "px-3.5 py-2.5"
        }`}
      >
        <span
          className={`font-mono text-ink-light/85 group-hover:text-champagne transition-colors duration-200 ${
            isFooter ? "text-[11px]" : "text-[12px]"
          }`}
        >
          {isFooter ? "Baigou · Map" : "Open in Google Maps"}
        </span>
        <ArrowUpRight
          className={`shrink-0 text-champagne transition-transform duration-200 ease-precision group-hover:translate-x-[2px] group-hover:-translate-y-[2px] ${
            isFooter ? "h-3.5 w-3.5" : "h-4 w-4"
          }`}
          strokeWidth={1.6}
        />
      </div>
    </a>
  );
}

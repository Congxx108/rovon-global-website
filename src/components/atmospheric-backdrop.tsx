import Image from "next/image";
import { mediaManifest } from "@/data/media-manifest";

interface AtmosphericBackdropProps {
  mode: "triptych" | "single";
  imageSrc?: string;
  imageAlt?: string;
  intensity?: "subtle" | "rich";
}

/**
 * Banner-Matched Matte Obsidian Atmospheric Factory Backdrop (#0B0D10)
 */
export function AtmosphericBackdrop({
  mode,
  imageSrc = mediaManifest.factory.materialRolls,
  imageAlt = "",
  intensity = "rich",
}: AtmosphericBackdropProps) {
  const opacityClass = intensity === "rich" ? "opacity-[0.28]" : "opacity-[0.19]";

  if (mode === "triptych") {
    const panels = [
      { src: mediaManifest.factory.sewingLines, pos: "object-center" },
      { src: mediaManifest.factory.warehouseRacks, pos: "object-center" },
      { src: mediaManifest.factory.materialRolls, pos: "object-center" },
    ];

    return (
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden bg-obsidian" aria-hidden="true">
        <div className={`grid h-full w-full grid-cols-1 md:grid-cols-3 gap-px bg-white/[0.06] ${opacityClass}`}>
          {panels.map((panel, i) => (
            <div key={panel.src} className={`relative h-full w-full overflow-hidden ${i > 0 ? "hidden md:block" : ""}`}>
              <Image
                src={panel.src}
                alt=""
                fill
                sizes="(max-width: 768px) 100vw, 34vw"
                className={`object-cover ${panel.pos} contrast-[1.12] saturate-[0.55]`}
              />
            </div>
          ))}
        </div>

        <div className="absolute inset-0 bg-[radial-gradient(ellipse_90%_75%_at_50%_45%,rgba(11,13,16,0.34)_0%,rgba(11,13,16,0.9)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,13,16,0.94)_0%,rgba(11,13,16,0.44)_24%,rgba(11,13,16,0.5)_76%,rgba(11,13,16,0.96)_100%)]" />
        <div className="grain-overlay absolute inset-0" />
      </div>
    );
  }

  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden bg-obsidian" aria-hidden="true">
      <div className={`relative h-full w-full ${opacityClass}`}>
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          sizes="100vw"
          className="object-cover object-center contrast-[1.1] saturate-[0.58]"
        />
      </div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_85%_70%_at_55%_40%,rgba(11,13,16,0.28)_0%,rgba(11,13,16,0.93)_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,13,16,0.92)_0%,rgba(11,13,16,0.46)_35%,rgba(11,13,16,0.96)_100%)]" />
      <div className="grain-overlay absolute inset-0" />
    </div>
  );
}

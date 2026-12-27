import { pageMetadata } from "@/lib/page-metadata";
import { mediaManifest } from "@/data/media-manifest";
import { AtmosphericBackdrop } from "@/components/atmospheric-backdrop";
import { WhatsAppQualifier } from "@/components/whatsapp-qualifier";

export const metadata = pageMetadata("/contact", {
  title: "Contact Cason",
  description:
    "Connect directly with Cason at ROVON in Baigou, China via WhatsApp (+86 153 0260 5504) or email (cason@rovonglobal.com).",
});

export default function ContactPage() {
  return (
    <section className="relative isolate pt-[124px] sm:pt-[148px] pb-20 sm:pb-28">
      <AtmosphericBackdrop mode="single" imageSrc={mediaManifest.factory.materialRolls} intensity="subtle" />
      <div className="mx-auto w-full max-w-editorial px-5 sm:px-8 lg:px-12">
        <div className="max-w-xl mb-10 sm:mb-12">
          <p className="font-mono text-[0.8125rem] text-champagne-dim">
            Direct WhatsApp &amp; Factory Desk
          </p>
          <h1 className="mt-3 font-serif text-[clamp(2.75rem,5.2vw,4.5rem)] font-normal leading-[1.03] tracking-display text-ink-light text-balance">
            Start a direct <span className="text-champagne">factory brief</span>
          </h1>
          <p className="mt-3.5 text-base text-ink-secondary text-pretty">
            Select your bag lines and destination to open a pre-filled WhatsApp message directly to Cason.
          </p>
        </div>

        <WhatsAppQualifier showMap />
      </div>
    </section>
  );
}

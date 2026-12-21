import { CTAButton } from "@/components/CTAButton";
import { Reveal } from "@/components/Reveal";
import { WhatsAppIcon } from "@/components/WhatsAppFloat";
import {
  CTA_BAND_CONTENT,
  CTA_IMAGES,
  buildWhatsAppUrl,
  type ServiceSlug,
} from "@/data/site";

interface CTABandProps {
  image?: string;
  heading?: string;
  subtext?: string;
  defaultService?: ServiceSlug;
}

export function CTABand({
  image = CTA_IMAGES.home,
  heading = CTA_BAND_CONTENT.heading,
  subtext = CTA_BAND_CONTENT.subtext,
  defaultService,
}: CTABandProps) {
  return (
    <section
      className="relative overflow-hidden py-20 md:py-24 text-white rb-parallax"
      style={{ backgroundImage: `url(${image})` }}
    >
      {/* Navy -> Orange cinematic gradient overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-navy/92 via-navy/82 to-orange/70"
      />
      <div aria-hidden="true" className="absolute inset-0 rb-grid opacity-45" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 rounded-3xl rb-glass p-7 sm:p-10 lg:p-12">
          <div className="max-w-2xl space-y-3">
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight leading-[1.12]">
              {heading}
            </h2>
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
              {subtext}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3.5 shrink-0">
            <CTAButton
              openBooking
              defaultService={defaultService}
              showArrow
              size="lg"
              className="rounded-full h-13 px-7 font-bold amber-glow rb-btn-shine hover:scale-[1.02]"
            >
              {CTA_BAND_CONTENT.primaryLabel}
            </CTAButton>
            <a
              href={buildWhatsAppUrl(CTA_BAND_CONTENT.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-13 items-center justify-center gap-2 rounded-full bg-whatsapp px-7 text-base font-semibold text-white shadow-lg transition-all duration-200 hover:brightness-95 hover:scale-[1.02]"
            >
              <WhatsAppIcon className="h-5 w-5" />
              {CTA_BAND_CONTENT.secondaryLabel}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

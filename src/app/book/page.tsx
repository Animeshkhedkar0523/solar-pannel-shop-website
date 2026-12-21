import type { Metadata } from "next";
import { Suspense } from "react";
import { CheckCircle2, Phone, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { BookPageWizard } from "@/components/BookPageWizard";
import { BookingWizard } from "@/components/BookingWizard";
import { CTABand } from "@/components/CTABand";
import { WhatsAppIcon } from "@/components/WhatsAppFloat";
import { CTA_IMAGES, PAGE_IMAGES, SITE, buildWhatsAppUrl } from "@/data/site";

export const metadata: Metadata = {
  title: "Book a Free Solar Site Visit in Lucknow",
  description:
    "Schedule your free rooftop solar site inspection in Lucknow with Razorblink Technology. Choose your service, roof details, preferred date & time slot.",
};

export default function BookPage() {
  return (
    <>
      <PageHero
        badge="Free Site Visit"
        title="Book Your Solar Roof Assessment"
        description="Takes under 60 seconds. Choose a date and time slot that works for you — our Lucknow team will inspect your roof, review bills, and share a custom quote."
        image={PAGE_IMAGES.book}
        breadcrumbs={[{ label: "Book Site Visit" }]}
      />

      <Section variant="surface" grid className="py-12 md:py-16">
        <div className="grid gap-8 lg:grid-cols-12 items-start">
          <div className="lg:col-span-8">
            <Suspense fallback={<BookingWizard />}>
              <BookPageWizard />
            </Suspense>
          </div>

          <aside className="lg:col-span-4 space-y-5 lg:sticky lg:top-24">
            <div className="rounded-2xl bg-navy p-6 text-white space-y-4 shadow-xl">
              <h2 className="font-heading text-lg font-bold">
                What happens during the visit?
              </h2>
              <ul className="space-y-3 text-sm text-slate-200">
                {[
                  "Roof measurement & shade analysis",
                  "Electricity bill & sanctioned load review",
                  "On-Grid vs Hybrid vs Off-Grid guidance",
                  "PM Surya Ghar paperwork overview",
                  "Transparent itemized quotation",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-energy mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="flex items-center gap-2 rounded-xl bg-white/8 border border-white/10 p-3 text-xs text-slate-300">
                <ShieldCheck className="h-4 w-4 shrink-0 text-amber" />
                Zero consultation fee & zero obligation.
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-3 shadow-sm">
              <h3 className="font-heading text-base font-bold text-navy">
                Prefer calling or WhatsApp?
              </h3>
              <div className="space-y-2">
                {SITE.phones.map((p) => (
                  <a
                    key={p.href}
                    href={p.href}
                    className="flex items-center gap-2.5 rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm font-semibold text-navy hover:border-amber transition-colors"
                  >
                    <Phone className="h-4 w-4 text-orange" />
                    {p.display}
                  </a>
                ))}
                <a
                  href={buildWhatsAppUrl(
                    "Hi Razorblink Technology, I'd like to schedule a free solar site visit over WhatsApp."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-xl bg-whatsapp px-4 py-2.5 text-sm font-semibold text-white hover:brightness-95 transition-all"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  Book via WhatsApp
                </a>
              </div>
            </div>
          </aside>
        </div>
      </Section>

      <CTABand image={CTA_IMAGES.book} />
    </>
  );
}

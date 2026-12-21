import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { CTABand } from "@/components/CTABand";
import { CTA_IMAGES, PAGE_IMAGES, SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `Terms and conditions for using ${SITE.name}'s website, solar calculator, and booking scheduler.`,
};

export default function TermsPage() {
  return (
    <>
      <PageHero
        badge="Legal"
        title="Terms & Conditions"
        description={`General terms governing use of the ${SITE.name} website and demo booking tools.`}
        image={PAGE_IMAGES.terms}
        extraDark
        breadcrumbs={[{ label: "Terms & Conditions" }]}
      />
      <Section variant="light">
        <div className="mx-auto max-w-3xl space-y-6 text-slate-700 leading-relaxed text-sm sm:text-base">
          <p className="text-xs text-slate-500">
            Last updated: Demo draft — review with legal counsel before live production use.
          </p>
          <section className="space-y-2">
            <h2 className="font-heading text-xl font-bold text-navy">1. Estimates & Calculator Figures</h2>
            <p>
              Outputs from the solar savings calculator are illustrative estimates based on assumed average tariff and generation figures. Actual generation, system size, pricing, and savings depend on site-specific conditions verified after a physical rooftop audit.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="font-heading text-xl font-bold text-navy">2. Government Subsidy Disclaimer</h2>
            <p>
              References to PM Surya Ghar Muft Bijli Yojana are provided for general awareness. Subsidy amounts shown in placeholder slots must be verified against current official government portals and DISCOM rules prior to application.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="font-heading text-xl font-bold text-navy">3. Site Visit Bookings</h2>
            <p>
              Submitting a booking creates a pending site visit request. Our team may contact you via phone or WhatsApp to confirm scheduling or request directions.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="font-heading text-xl font-bold text-navy">4. Warranties & Contracts</h2>
            <p>
              Final equipment specifications, workmanship warranties, payment terms, and OEM warranties are governed solely by the signed proposal/agreement executed between the customer and {SITE.name}.
            </p>
          </section>
        </div>
      </Section>

      <CTABand image={CTA_IMAGES.terms} />
    </>
  );
}

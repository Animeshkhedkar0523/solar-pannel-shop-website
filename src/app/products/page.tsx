import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { ProductsCatalog } from "@/components/ProductsCatalog";
import { CTABand } from "@/components/CTABand";
import { CTAButton } from "@/components/CTAButton";
import { CTA_IMAGES, PAGE_IMAGES } from "@/data/site";

export const metadata: Metadata = {
  title: "Solar Products — SolaX Inverters, Panels & Battery Storage",
  description:
    "Browse solar panels, SolaX on-grid & hybrid inverters, and lithium battery storage units offered by Razorblink Technology in Lucknow.",
};

export default function ProductsPage() {
  return (
    <>
      <PageHero
        badge="Hardware Showcase"
        title="Solar Panels, SolaX Inverters & Battery Storage"
        description="Placeholder specifications are marked clearly — tap Enquire on WhatsApp on any product card to get current availability and datasheets."
        image={PAGE_IMAGES.products}
        breadcrumbs={[{ label: "Products" }]}
      />

      <Section variant="surface" grid>
        <ProductsCatalog />
        <div className="mt-12 rounded-3xl bg-navy p-8 text-center text-white space-y-4">
          <h2 className="font-heading text-2xl sm:text-3xl font-bold">
            Need help choosing the right inverter or panel size?
          </h2>
          <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto">
            Our Gomti Nagar engineers match hardware to your rooftop shade,
            sanctioned load, and backup needs during a free site visit.
          </p>
          <CTAButton openBooking showCalendar size="lg">
            Schedule Free Consultation
          </CTAButton>
        </div>
      </Section>

      <CTABand image={CTA_IMAGES.products} />
    </>
  );
}

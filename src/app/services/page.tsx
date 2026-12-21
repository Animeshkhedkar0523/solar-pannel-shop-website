import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { SectionHeading } from "@/components/SectionHeading";
import { ServiceCard } from "@/components/ServiceCard";
import { CTABand } from "@/components/CTABand";
import { CTAButton } from "@/components/CTAButton";
import { CTA_IMAGES, PAGE_IMAGES, SERVICES } from "@/data/site";

export const metadata: Metadata = {
  title: "Solar Services in Lucknow — Residential, Commercial, On-Grid, Off-Grid & Hybrid",
  description:
    "Explore Razorblink Technology's rooftop solar installation services in Lucknow: residential, commercial & industrial EPC, on-grid, off-grid, hybrid systems, and AMC support.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        badge="Our Solar Services"
        title="Tailored Rooftop Solar Engineering for Every Need"
        description="From compact residential grid-tied rooftops to high-capacity commercial arrays, battery backup systems, and AMC care across Lucknow."
        image={PAGE_IMAGES.services}
        breadcrumbs={[{ label: "Services" }]}
      />

      <Section variant="surface" grid>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((svc) => (
            <ServiceCard key={svc.slug} service={svc} />
          ))}
        </div>
      </Section>

      {/* Quick Comparison Helper */}
      <Section variant="light">
        <SectionHeading
          eyebrow="Quick Guide"
          title="Which Solar System Type Fits You Best?"
        />
        <div className="mt-10 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
          <table className="w-full text-left text-sm min-w-[640px]">
            <thead className="bg-navy text-white font-heading text-xs uppercase tracking-wider">
              <tr>
                <th className="px-5 py-4">System Type</th>
                <th className="px-5 py-4">Grid Connection</th>
                <th className="px-5 py-4">Battery Backup</th>
                <th className="px-5 py-4">Best Suited For</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              <tr>
                <td className="px-5 py-4 font-bold text-navy">On-Grid Solar</td>
                <td className="px-5 py-4 text-green-700 font-medium">Yes (Net Metering)</td>
                <td className="px-5 py-4 text-slate-500">No</td>
                <td className="px-5 py-4 text-slate-600">Maximum bill savings & subsidy eligibility</td>
              </tr>
              <tr className="bg-surface/60">
                <td className="px-5 py-4 font-bold text-navy">Off-Grid Solar</td>
                <td className="px-5 py-4 text-slate-500">Standalone</td>
                <td className="px-5 py-4 text-green-700 font-medium">Yes</td>
                <td className="px-5 py-4 text-slate-600">Frequent power cuts, farmhouses, remote loads</td>
              </tr>
              <tr>
                <td className="px-5 py-4 font-bold text-navy">Hybrid Solar</td>
                <td className="px-5 py-4 text-green-700 font-medium">Yes</td>
                <td className="px-5 py-4 text-green-700 font-medium">Yes</td>
                <td className="px-5 py-4 text-slate-600">Bill savings plus uninterrupted backup power</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="mt-10 text-center">
          <CTAButton openBooking showCalendar size="lg">
            Not Sure? Book a Free Site Visit
          </CTAButton>
        </div>
      </Section>

      <CTABand image={CTA_IMAGES.services} />
    </>
  );
}

import type { Metadata } from "next";
import { Instagram } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { Gallery } from "@/components/Gallery";
import { CTABand } from "@/components/CTABand";
import { CTAButton } from "@/components/CTAButton";
import { CTA_IMAGES, PAGE_IMAGES, SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Solar Projects Gallery — Lucknow Installations",
  description:
    "Filterable gallery showcasing residential, commercial, and off-grid solar installations by Razorblink Technology in Lucknow.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        badge="Our Portfolio"
        title="Rooftop Solar Projects & Gallery"
        description="Filter by Residential, Commercial, or Off-Grid installations. All project captions currently use placeholders ready to be swapped with client photos."
        image={PAGE_IMAGES.projects}
        breadcrumbs={[{ label: "Projects" }]}
      />

      <Section variant="surface" grid>
        <Gallery showFilters />

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div>
            <h2 className="font-heading text-lg font-bold text-navy">
              See more updates on Instagram
            </h2>
            <p className="text-sm text-slate-600">
              Follow @razorblinktechnology for recent site photos and solar tips.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={SITE.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-xl border border-slate-200 bg-surface px-4 text-sm font-semibold text-navy hover:border-amber transition-colors"
            >
              <Instagram className="h-4 w-4 text-orange" />
              Follow on Instagram
            </a>
            <CTAButton openBooking showCalendar>
              Book Your Site Visit
            </CTAButton>
          </div>
        </div>
      </Section>

      <CTABand image={CTA_IMAGES.projects} />
    </>
  );
}

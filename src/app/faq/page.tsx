import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { FaqBrowser } from "@/components/FaqBrowser";
import { CTAButton } from "@/components/CTAButton";

export const metadata: Metadata = {
  title: "Solar FAQs — Rooftop Solar Questions Answered",
  description:
    "Answers to common questions about rooftop solar panel installation in Lucknow, PM Surya Ghar subsidy, on-grid vs hybrid systems, and maintenance.",
};

export default function FaqPage() {
  return (
    <>
      <PageHero
        badge="Knowledge Base"
        title="Frequently Asked Questions"
        description="Everything Lucknow homeowners and businesses commonly ask before going solar."
        breadcrumbs={[{ label: "FAQs" }]}
      />
      <Section variant="surface" grid>
        <FaqBrowser />
        <div className="mt-12 text-center space-y-3">
          <p className="text-sm text-slate-600">
            Still have questions specific to your roof?
          </p>
          <CTAButton openBooking showCalendar>
            Book a Free Site Visit
          </CTAButton>
        </div>
      </Section>
    </>
  );
}

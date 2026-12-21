import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { FaqBrowser } from "@/components/FaqBrowser";
import { CTABand } from "@/components/CTABand";
import { CTAButton } from "@/components/CTAButton";
import { CTA_IMAGES, FAQS, PAGE_IMAGES } from "@/data/site";

export const metadata: Metadata = {
  title: "Solar FAQs — Rooftop Solar Questions Answered",
  description:
    "Answers to common questions about rooftop solar panel installation in Lucknow, PM Surya Ghar subsidy, on-grid vs hybrid systems, and maintenance.",
};

export default function FaqPage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <PageHero
        badge="Knowledge Base"
        title="Frequently Asked Questions"
        description="Everything Lucknow homeowners and businesses commonly ask before going solar."
        image={PAGE_IMAGES.faq}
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

      <CTABand image={CTA_IMAGES.faq} />
    </>
  );
}

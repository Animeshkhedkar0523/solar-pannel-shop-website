import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { CTABand } from "@/components/CTABand";
import { CTA_IMAGES, PAGE_IMAGES, SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy policy for ${SITE.name} covering site visit booking and contact enquiry information.`,
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        badge="Legal"
        title="Privacy Policy"
        description={`How ${SITE.name} handles your contact and site-visit booking details.`}
        image={PAGE_IMAGES.privacy}
        extraDark
        breadcrumbs={[{ label: "Privacy Policy" }]}
      />
      <Section variant="light">
        <div className="mx-auto max-w-3xl space-y-6 text-slate-700 leading-relaxed text-sm sm:text-base">
          <p className="text-xs text-slate-500">
            Last updated: Demo draft — review with legal counsel before live production use.
          </p>
          <section className="space-y-2">
            <h2 className="font-heading text-xl font-bold text-navy">1. Information We Collect</h2>
            <p>
              When you book a free solar site visit or submit our contact form, we collect the details you voluntarily provide: name, mobile number, optional email address, property location/address, pincode, property/roof type, approximate monthly electricity bill, preferred appointment slot, and notes.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="font-heading text-xl font-bold text-navy">2. How We Use Your Information</h2>
            <p>
              Your details are used strictly to schedule and perform your requested site assessment, prepare a solar proposal, coordinate installation/subsidy guidance if you proceed, and respond to your enquiries.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="font-heading text-xl font-bold text-navy">3. Storage & Third Parties</h2>
            <p>
              Depending on deployment configuration, booking submissions may be stored securely in Google Cloud Firestore or locally in your browser during demonstration mode. When you click WhatsApp links, communication moves to WhatsApp under its own privacy terms.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="font-heading text-xl font-bold text-navy">4. Contact Us</h2>
            <p>
              For data access, correction, or deletion requests, reach us at{" "}
              <a href={`mailto:${SITE.email}`} className="text-orange font-semibold underline">
                {SITE.email}
              </a>{" "}
              or visit {SITE.address}.
            </p>
          </section>
        </div>
      </Section>

      <CTABand image={CTA_IMAGES.privacy} />
    </>
  );
}

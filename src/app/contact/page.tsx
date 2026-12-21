import type { Metadata } from "next";
import { Clock, ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { ContactForm } from "@/components/ContactForm";
import { CopyButton } from "@/components/CopyButton";
import { CTABand } from "@/components/CTABand";
import { WhatsAppIcon } from "@/components/WhatsAppFloat";
import { CTA_IMAGES, PAGE_IMAGES, SITE, buildWhatsAppUrl } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact Us — Gomti Nagar, Lucknow Office",
  description:
    "Contact Razorblink Technology in Gomti Nagar, Lucknow for rooftop solar installation, free site visits, quotes, and PM Surya Ghar subsidy help.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        badge="Get In Touch"
        title="Contact Our Lucknow Solar Team"
        description="Call, WhatsApp, email, or visit our office in Gomti Nagar for honest solar advice and free site assessments."
        image={PAGE_IMAGES.contact}
        breadcrumbs={[{ label: "Contact" }]}
      />

      <Section variant="surface" grid>
        <div className="grid gap-8 lg:grid-cols-12 items-start">
          {/* Contact Details */}
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-3xl bg-navy p-7 text-white space-y-6 shadow-xl">
              <div>
                <h2 className="font-heading text-xl font-bold">
                  {SITE.name}
                </h2>
                <p className="text-sm text-slate-300 mt-1">{SITE.tagline}</p>
              </div>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-amber">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-slate-400">
                      Office Address
                    </p>
                    <div className="mt-0.5 flex items-start gap-2">
                      <p className="text-slate-100">{SITE.address}</p>
                      <CopyButton value={SITE.address} label="address" />
                    </div>
                    <a
                      href={SITE.mapLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-amber hover:underline"
                    >
                      Open in Google Maps <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-amber">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-slate-400">
                      Phone Numbers
                    </p>
                    <div className="mt-0.5 flex flex-col gap-1.5">
                      {SITE.phones.map((p) => (
                        <div key={p.href} className="flex items-center gap-2">
                          <a
                            href={p.href}
                            className="font-semibold text-white hover:text-amber transition-colors"
                          >
                            {p.display}
                          </a>
                          <CopyButton value={p.display} label="phone number" />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-amber">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-slate-400">
                      Email
                    </p>
                    <div className="mt-0.5 flex items-center gap-2">
                      <a
                        href={`mailto:${SITE.email}`}
                        className="text-white hover:text-amber break-all"
                      >
                        {SITE.email}
                      </a>
                      <CopyButton value={SITE.email} label="email" />
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-amber">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-slate-400">
                      Working Hours
                    </p>
                    <p className="mt-0.5 text-slate-200">{SITE.workingHours}</p>
                  </div>
                </div>
              </div>

              <a
                href={buildWhatsAppUrl(
                  "Hi Razorblink Technology, I have an enquiry from your contact page."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-whatsapp py-3 text-sm font-semibold text-white hover:brightness-95 transition-all"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Chat on WhatsApp ({SITE.whatsappDisplay})
              </a>
            </div>
          </div>

          {/* Form + Map */}
          <div className="lg:col-span-7 space-y-6">
            <ContactForm />

            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
              <iframe
                title="Razorblink Technology Office Location Map"
                src={SITE.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-72 w-full border-0"
              />
            </div>
          </div>
        </div>
      </Section>

      <CTABand image={CTA_IMAGES.contact} />
    </>
  );
}

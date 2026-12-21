import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, Sparkles } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { SectionHeading } from "@/components/SectionHeading";
import { ServiceCard } from "@/components/ServiceCard";
import { CTABand } from "@/components/CTABand";
import { CTAButton } from "@/components/CTAButton";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { WhatsAppIcon } from "@/components/WhatsAppFloat";
import {
  CTA_IMAGES,
  PAGE_IMAGES,
  SERVICES,
  SERVICES_BY_SLUG,
  type ServiceSlug,
  buildWhatsAppUrl,
} from "@/data/site";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES_BY_SLUG[slug as ServiceSlug];
  if (!service) return {};
  return {
    title: `${service.title} in Lucknow`,
    description: service.description,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICES_BY_SLUG[slug as ServiceSlug];

  if (!service) {
    notFound();
  }

  const relatedServices = SERVICES.filter((s) => s.slug !== service.slug).slice(
    0,
    3
  );

  return (
    <>
      <PageHero
        badge={service.heroBadge}
        title={service.title}
        description={service.tagline}
        image={PAGE_IMAGES[service.slug]}
        breadcrumbs={[
          { label: "Services", href: "/services" },
          { label: service.shortTitle },
        ]}
      />

      {/* Overview + Image */}
      <Section variant="light">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6 space-y-5">
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-navy">
              Who is {service.shortTitle} built for?
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              {service.description}
            </p>
            <ul className="space-y-3 pt-1">
              {service.whoIsItFor.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-sm text-slate-700"
                >
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-energy mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-3 pt-3">
              <CTAButton
                openBooking
                defaultService={service.slug}
                showCalendar
                size="lg"
              >
                Book Free Site Visit
              </CTAButton>
              <a
                href={buildWhatsAppUrl(
                  `Hi Razorblink Technology, I'd like details about ${service.title} in Lucknow.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-13 items-center justify-center gap-2 rounded-2xl bg-whatsapp px-6 text-sm font-semibold text-white hover:brightness-95 transition-all"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Ask on WhatsApp
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-slate-200 shadow-xl">
              <Image
                src={service.image}
                alt={service.title}
                fill
                sizes="(max-width: 1024px) 100vw, 560px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </Section>

      {/* Key Benefits */}
      <Section variant="surface" grid>
        <SectionHeading
          eyebrow="Key Advantages"
          title="Why Choose Razorblink for This Solution"
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {service.benefits.map((b) => (
            <div
              key={b.title}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div className="flex items-center gap-2 text-orange text-xs font-bold uppercase tracking-wider mb-2">
                <Sparkles className="h-3.5 w-3.5" />
                Included
              </div>
              <h3 className="font-heading text-lg font-bold text-navy">
                {b.title}
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                {b.detail}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* How It Works */}
      <Section variant="light">
        <SectionHeading
          eyebrow="Execution Flow"
          title="How It Works"
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {service.processSteps.map((s) => (
            <div
              key={s.step}
              className="rounded-2xl border border-slate-200 bg-surface p-5"
            >
              <span className="font-heading text-2xl font-extrabold amber-text-gradient">
                {s.step}
              </span>
              <h3 className="mt-2 font-heading text-base font-bold text-navy">
                {s.title}
              </h3>
              <p className="mt-1.5 text-sm text-slate-600">{s.detail}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Typical System Sizes */}
      <Section variant="surface">
        <SectionHeading
          eyebrow="Sizing Guide"
          title="Typical System Sizes (Placeholders)"
          description="Exact capacity is confirmed after inspecting your shade-free roof area and electricity bills."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {service.typicalSizes.map((tier) => (
            <div
              key={tier.label}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm flex flex-col"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-orange">
                {tier.label}
              </p>
              <p className="mt-2 font-heading text-2xl font-extrabold text-navy">
                {tier.capacity}
              </p>
              <p className="mt-2 text-sm text-slate-600 flex-1">
                {tier.idealFor}
              </p>
              <div className="mt-4 pt-3 border-t border-slate-100 text-xs text-slate-500">
                Typical Bill: <strong className="text-navy">{tier.estimatedBill}</strong>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Service FAQ */}
      <Section variant="light">
        <div className="mx-auto max-w-3xl">
          <SectionHeading eyebrow="Questions" title="Service FAQs" />
          <Accordion type="single" collapsible className="mt-8 space-y-3">
            {service.faqs.map((faq, idx) => (
              <AccordionItem key={idx} value={`sfaq-${idx}`}>
                <AccordionTrigger>{faq.q}</AccordionTrigger>
                <AccordionContent>{faq.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6">
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-orange"
            >
              <ArrowLeft className="h-4 w-4" />
              All Services
            </Link>
            <CTAButton openBooking defaultService={service.slug} showCalendar>
              Book {service.shortTitle} Visit
            </CTAButton>
          </div>
        </div>
      </Section>

      {/* Related Services */}
      <Section variant="surface" grid>
        <SectionHeading
          eyebrow="Explore More"
          title="Other Solar Solutions We Offer"
          description="Compare complementary rooftop options available across Lucknow."
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {relatedServices.map((rel) => (
            <ServiceCard key={rel.slug} service={rel} />
          ))}
        </div>
      </Section>

      <CTABand image={CTA_IMAGES[service.slug]} defaultService={service.slug} />
    </>
  );
}

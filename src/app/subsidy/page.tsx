import type { Metadata } from "next";
import { AlertTriangle, CheckCircle2, FileText } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { SectionHeading } from "@/components/SectionHeading";
import { Calculator } from "@/components/Calculator";
import { CTABand } from "@/components/CTABand";
import { CTAButton } from "@/components/CTAButton";
import { CTA_IMAGES, PAGE_IMAGES, SUBSIDY_DATA } from "@/data/site";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Solar Subsidy Lucknow — PM Surya Ghar Muft Bijli Yojana & Calculator",
  description:
    "Understand PM Surya Ghar Muft Bijli Yojana eligibility, documents, and application steps in Lucknow, plus our interactive rooftop solar savings calculator.",
};

export default function SubsidyPage() {
  return (
    <>
      <PageHero
        badge="Government Scheme & Savings"
        title="PM Surya Ghar Muft Bijli Yojana Guide"
        description="We help eligible Lucknow homeowners navigate subsidy registration, required paperwork, and net metering smoothly."
        image={PAGE_IMAGES.subsidy}
        breadcrumbs={[{ label: "Subsidy & Savings" }]}
      />

      {/* Disclaimer Alert */}
      <Section variant="light" className="py-10 md:py-12">
        <div className="flex items-start gap-3 rounded-2xl border border-amber/40 bg-amber/10 p-5 text-sm text-slate-800">
          <AlertTriangle className="h-5 w-5 shrink-0 text-orange mt-0.5" />
          <div>
            <p className="font-heading font-bold text-navy">
              Verify current rates before applying
            </p>
            <p className="mt-1 text-slate-700">{SUBSIDY_DATA.disclaimer}</p>
          </div>
        </div>

        {/* Subsidy Tier Cards (Placeholders) */}
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {SUBSIDY_DATA.tiers.map((tier) => (
            <div
              key={tier.capacity}
              className={cn(
                "rounded-3xl border p-7 flex flex-col justify-between transition-all",
                tier.highlight
                  ? "bg-navy text-white border-amber shadow-xl amber-glow"
                  : "bg-white text-navy border-slate-200 shadow-sm"
              )}
            >
              <div>
                <p
                  className={cn(
                    "text-xs font-semibold uppercase tracking-wider",
                    tier.highlight ? "text-amber" : "text-orange"
                  )}
                >
                  {tier.capacity}
                </p>
                <p
                  className={cn(
                    "mt-3 font-heading text-3xl sm:text-4xl font-extrabold",
                    tier.highlight ? "text-amber" : "text-navy"
                  )}
                >
                  {tier.subsidyAmount}
                </p>
                <p
                  className={cn(
                    "mt-2 text-xs font-medium",
                    tier.highlight ? "text-slate-300" : "text-slate-500"
                  )}
                >
                  {tier.note}
                </p>
              </div>
              <div className="mt-6">
                <CTAButton
                  openBooking
                  defaultService="on-grid"
                  variant={tier.highlight ? "default" : "navy"}
                  className="w-full"
                >
                  Ask About This Tier
                </CTAButton>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Full Calculator */}
      <Section variant="surface" grid id="calculator">
        <SectionHeading
          eyebrow="Full Savings Calculator"
          title="Estimate Your Rooftop Solar Savings"
          description="Slide to match your monthly Lucknow electricity bill and explore indicative system sizing and 25-year impact."
        />
        <div className="mt-10">
          <Calculator mode="full" />
        </div>
      </Section>

      {/* Eligibility & Documents */}
      <Section variant="light">
        <div className="grid gap-10 lg:grid-cols-2">
          <div className="rounded-3xl border border-slate-200 bg-surface p-7 sm:p-8">
            <h2 className="font-heading text-2xl font-bold text-navy">
              Basic Eligibility
            </h2>
            <ul className="mt-5 space-y-3.5">
              {SUBSIDY_DATA.eligibility.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-slate-700"
                >
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-energy mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-surface p-7 sm:p-8">
            <h2 className="font-heading text-2xl font-bold text-navy">
              Required Documents
            </h2>
            <ul className="mt-5 space-y-3.5">
              {SUBSIDY_DATA.documents.map((doc) => (
                <li
                  key={doc}
                  className="flex items-start gap-2.5 text-sm text-slate-700"
                >
                  <FileText className="h-5 w-5 shrink-0 text-orange mt-0.5" />
                  <span>{doc}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* Step-by-Step Process */}
      <Section variant="surface">
        <SectionHeading
          eyebrow="Application Steps"
          title="Step-by-Step Subsidy Process"
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SUBSIDY_DATA.steps.map((s) => (
            <div
              key={s.step}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <span className="font-heading text-3xl font-extrabold amber-text-gradient">
                {s.step}
              </span>
              <h3 className="mt-2 font-heading text-base font-bold text-navy">
                {s.title}
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                {s.detail}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <CTABand image={CTA_IMAGES.subsidy} defaultService="on-grid" />
    </>
  );
}

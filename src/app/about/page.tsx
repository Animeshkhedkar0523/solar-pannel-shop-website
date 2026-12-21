import type { Metadata } from "next";
import Image from "next/image";
import { Award, CheckCircle2, Compass, ShieldCheck, Target, Users } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { SectionHeading } from "@/components/SectionHeading";
import { CTABand } from "@/components/CTABand";
import { CTAButton } from "@/components/CTAButton";
import { ABOUT_DATA, CTA_IMAGES, IMAGES, PAGE_IMAGES, SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "About Us — Solar EPC Company in Lucknow",
  description:
    "Learn about Razorblink Technology in Gomti Nagar, Lucknow — our mission, engineering values, team, and commitment to reliable rooftop solar installations.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        badge="About Razorblink Technology"
        title="Engineering Sustainable Energy Independence in Lucknow"
        description={SITE.tagline}
        image={PAGE_IMAGES.about}
        breadcrumbs={[{ label: "About" }]}
      />

      {/* Story */}
      <Section variant="light">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6 space-y-5">
            <SectionHeading
              align="left"
              eyebrow="Our Story"
              title="Clean, Dependable Solar Power Built for Uttar Pradesh"
            />
            {ABOUT_DATA.story.map((p, idx) => (
              <p key={idx} className="text-base leading-relaxed text-slate-600">
                {p}
              </p>
            ))}
            <div className="pt-2 flex flex-wrap gap-3">
              <CTAButton openBooking showCalendar>
                Book Free Site Visit
              </CTAButton>
              <CTAButton href="/contact" variant="outline">
                Contact Our Office
              </CTAButton>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-slate-200 shadow-xl">
              <Image
                src={IMAGES.team}
                alt="Razorblink Technology solar engineering team"
                fill
                sizes="(max-width: 1024px) 100vw, 560px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </Section>

      {/* Mission & Vision */}
      <Section variant="surface" grid>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl bg-navy p-8 text-white relative overflow-hidden">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl amber-gradient text-navy mb-5">
              <Target className="h-6 w-6" />
            </div>
            <h2 className="font-heading text-2xl font-bold">Our Mission</h2>
            <p className="mt-3 text-slate-300 leading-relaxed">
              {ABOUT_DATA.mission}
            </p>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-navy text-amber mb-5">
              <Compass className="h-6 w-6" />
            </div>
            <h2 className="font-heading text-2xl font-bold text-navy">
              Our Vision
            </h2>
            <p className="mt-3 text-slate-600 leading-relaxed">
              {ABOUT_DATA.vision}
            </p>
          </div>
        </div>
      </Section>

      {/* Values */}
      <Section variant="light">
        <SectionHeading
          eyebrow="Core Values"
          title="Principles Behind Every Rooftop We Engineer"
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ABOUT_DATA.values.map((v) => (
            <div
              key={v.title}
              className="rounded-2xl border border-slate-200 bg-surface p-6 hover:border-amber/50 hover:bg-white transition-all hover:shadow-md"
            >
              <CheckCircle2 className="h-6 w-6 text-energy mb-4" />
              <h3 className="font-heading text-lg font-bold text-navy">
                {v.title}
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                {v.detail}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* Team (Placeholders) */}
      <Section variant="surface">
        <SectionHeading
          eyebrow="Our Team"
          title="Meet the People Powering Razorblink"
          description="Placeholder team cards ready to be updated with real names, roles, and portraits."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {ABOUT_DATA.team.map((member, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm"
            >
              <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-navy/8 text-navy border border-slate-200">
                <Users className="h-8 w-8 text-amber" />
              </div>
              <h3 className="font-heading text-lg font-bold text-navy">
                {member.name}
              </h3>
              <p className="text-xs font-semibold text-orange mt-1">
                {member.role}
              </p>
              <p className="mt-3 text-sm text-slate-600">{member.bio}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Certifications & Timeline */}
      <Section variant="light">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-5">
            <SectionHeading
              align="left"
              eyebrow="Credentials"
              title="Certifications & Partners"
              description="Placeholders for verified licenses, registrations, and OEM badges."
            />
            <div className="space-y-3">
              {ABOUT_DATA.certifications.map((cert, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3 rounded-2xl border border-dashed border-slate-300 bg-surface p-4"
                >
                  <Award className="h-5 w-5 text-amber shrink-0 mt-0.5" />
                  <div>
                    <p className="font-heading text-sm font-bold text-navy">
                      {cert.title}
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5">{cert.note}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <SectionHeading
              align="left"
              eyebrow="Journey"
              title="Company Timeline"
              description="Replace placeholder years and milestones with verified company history."
            />
            <div className="relative space-y-4 border-l-2 border-amber/40 pl-6">
              {ABOUT_DATA.timeline.map((item, i) => (
                <div key={i} className="relative rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <span className="absolute -left-[31px] top-6 h-3.5 w-3.5 rounded-full amber-gradient ring-4 ring-white" />
                  <span className="inline-flex items-center gap-1 rounded-full bg-navy/5 px-2.5 py-0.5 text-xs font-bold text-navy">
                    <ShieldCheck className="h-3 w-3 text-amber" />
                    {item.year}
                  </span>
                  <h3 className="mt-2 font-heading text-lg font-bold text-navy">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <CTABand image={CTA_IMAGES.about} />
    </>
  );
}

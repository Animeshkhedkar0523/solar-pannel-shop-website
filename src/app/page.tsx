import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Cpu,
  FileCheck2,
  MapPin,
  ShieldCheck,
  Workflow,
} from "lucide-react";
import { HomeHero } from "@/components/HomeHero";
import { Section } from "@/components/Section";
import { SectionHeading } from "@/components/SectionHeading";
import { ServiceCard } from "@/components/ServiceCard";
import { ProcessTimeline } from "@/components/ProcessTimeline";
import { Calculator } from "@/components/Calculator";
import { Gallery } from "@/components/Gallery";
import { Testimonials } from "@/components/Testimonials";
import { CTABand } from "@/components/CTABand";
import { CTAButton } from "@/components/CTAButton";
import { Reveal } from "@/components/Reveal";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { WhatsAppIcon } from "@/components/WhatsAppFloat";
import {
  CTA_IMAGES,
  FAQS,
  IMAGES,
  SERVICES,
  WHY_CHOOSE_US,
  buildWhatsAppUrl,
} from "@/data/site";

const WHY_ICONS = {
  ShieldCheck,
  Cpu,
  Workflow,
  FileCheck2,
  Award,
  MapPin,
} as const;

const PRODUCT_PREVIEW = [
  {
    title: "Solar Panels",
    subtitle: "Mono PERC & Bifacial Modules",
    desc: "High-efficiency panels engineered for UP summers and clean terrace aesthetics.",
    image: IMAGES.panels,
    href: "/products",
    waMessage:
      "Hi Razorblink Technology, I'd like pricing and specs for Solar Panels.",
  },
  {
    title: "SolaX Inverters",
    subtitle: "On-Grid & Hybrid Series",
    desc: "Compact wall-mounted smart inverters built for efficient conversion and monitoring.",
    image: IMAGES.inverter,
    href: "/products",
    waMessage:
      "Hi Razorblink Technology, please share details on SolaX Inverters.",
  },
  {
    title: "Battery Storage",
    subtitle: "Lithium & Off-Grid Banks",
    desc: "Quiet, reliable backup storage keeping essential loads running during outages.",
    image: IMAGES.battery,
    href: "/products",
    waMessage:
      "Hi Razorblink Technology, I'd like details on Lithium Solar Battery Storage.",
  },
] as const;

export default function HomePage() {
  return (
    <>
      {/* 1. CINEMATIC HERO (includes floating glass CountUp stats card) */}
      <HomeHero />

      {/* 2. SERVICES GRID — photo top cards with icon badge & hover glow */}
      <Section variant="surface" grid id="services">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-12 h-80 w-80 rounded-full bg-amber/12 blur-[120px]"
        />
        <Reveal>
          <SectionHeading
            eyebrow="Our Services"
            title="End-to-End Solar Solutions for Every Roof"
            highlight="Solar Solutions"
            description="Whether you want lower home electricity bills, backup independence, or a high-capacity commercial plant in Lucknow, we engineer it cleanly from start to finish."
          />
        </Reveal>
        <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((svc, idx) => (
            <Reveal key={svc.slug} delay={(idx % 3) * 90}>
              <ServiceCard service={svc} />
            </Reveal>
          ))}
        </div>
      </Section>

      {/* 3. HOW IT WORKS — scroll-filling connected gradient timeline */}
      <Section variant="light" id="how-it-works">
        <Reveal>
          <SectionHeading
            eyebrow="Simple 4-Step Process"
            title="How Going Solar With Razorblink Works"
            highlight="Going Solar"
            description="A transparent, stress-free path from your first free rooftop inspection to long-term clean energy savings."
          />
        </Reveal>
        <ProcessTimeline />
      </Section>

      {/* 4. SOLAR SAVINGS CALCULATOR — dark glass panel over solar photo */}
      <section
        id="calculator"
        className="relative py-20 md:py-24 overflow-hidden text-white rb-parallax"
        style={{ backgroundImage: `url(${IMAGES.panels})` }}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-navy/95 via-navy/88 to-navy-elevated/85"
        />
        <div aria-hidden="true" className="absolute inset-0 rb-grid opacity-55" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 bottom-0 h-96 w-96 rounded-full bg-orange/20 blur-[130px]"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              theme="dark"
              eyebrow="Savings Estimator"
              title="See How Much Rooftop Solar Could Save You"
              highlight="Save You"
              description="Adjust your average monthly electricity bill to view an illustrative system size, monthly bill offset, and environmental impact."
            />
          </Reveal>
          <Reveal delay={120} className="mt-10">
            <Calculator mode="teaser" theme="dark" />
          </Reveal>
        </div>
      </section>

      {/* 5. WHY CHOOSE US — split layout with floating glass badge */}
      <Section variant="light" id="why-us">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-28 top-1/3 h-80 w-80 rounded-full bg-amber/12 blur-[120px]"
        />
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <Reveal className="lg:col-span-5">
            <SectionHeading
              align="left"
              eyebrow="Why Razorblink"
              title="Built on Engineering Precision & Local Trust"
              highlight="Local Trust"
              description="We combine modern solar hardware with neat workmanship and direct Lucknow-based support — no call-center runaround."
            />
            <div className="relative mt-8">
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-slate-200 shadow-2xl">
                <Image
                  src={IMAGES.team}
                  alt="Solar engineers inspecting rooftop panels in Lucknow"
                  fill
                  sizes="(max-width: 1024px) 100vw, 480px"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-transparent" />
              </div>

              {/* Floating glass trust badge */}
              <div className="absolute -bottom-5 left-4 right-4 sm:right-auto sm:max-w-xs rounded-2xl rb-glass px-4 py-3 text-white flex items-center gap-3 rb-float">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-energy/20 text-energy border border-energy/35">
                  <CheckCircle2 className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-heading text-xs font-bold leading-tight">
                    Gomti Nagar Support Desk
                  </p>
                  <p className="text-[11px] text-slate-300">
                    Direct phone & WhatsApp assistance
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="lg:col-span-7 grid gap-4 sm:grid-cols-2 mt-6 lg:mt-0">
            {WHY_CHOOSE_US.map((item, idx) => {
              const Icon = WHY_ICONS[item.icon];
              return (
                <Reveal key={item.title} delay={(idx % 2) * 90 + Math.floor(idx / 2) * 60}>
                  <div className="h-full rounded-2xl border border-slate-200 bg-surface p-5 rb-card hover:bg-white">
                    <div className="mb-3 flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-full amber-gradient text-navy shadow-md">
                        <Icon className="h-5 w-5" />
                      </div>
                      <CheckCircle2 className="h-4.5 w-4.5 text-energy" />
                    </div>
                    <h3 className="font-heading text-base font-bold text-navy">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </Section>

      {/* 6. SUBSIDY PARALLAX BANNER */}
      <section
        className="relative overflow-hidden py-20 md:py-24 text-white rb-parallax"
        style={{ backgroundImage: `url(${IMAGES.residential})` }}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-navy/92 via-navy/82 to-navy/55"
        />
        <div aria-hidden="true" className="absolute inset-0 rb-grid opacity-50" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 rounded-3xl rb-glass p-7 sm:p-10 lg:p-12">
            <div className="max-w-2xl space-y-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-energy/15 border border-energy/35 px-3.5 py-1 text-xs font-semibold text-energy">
                PM Surya Ghar Muft Bijli Yojana
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold leading-tight text-white">
                Get government subsidy on rooftop solar —{" "}
                <span className="rb-gradient-text">we handle the paperwork</span>
              </h2>
              <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                Eligible residential on-grid homeowners in Lucknow can apply for
                central subsidy assistance. Subsidy figures shown on site are
                placeholders — verify current rates with our team.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <CTAButton
                href="/subsidy"
                size="lg"
                showArrow
                className="rounded-full amber-glow"
              >
                Check Eligibility
              </CTAButton>
              <CTAButton
                openBooking
                defaultService="on-grid"
                variant="outlineDark"
                size="lg"
                className="rounded-full"
              >
                Book Consultation
              </CTAButton>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 7. PRODUCTS PREVIEW — cards with photos, hover lift & WhatsApp CTA */}
      <Section variant="surface" grid id="products">
        <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <SectionHeading
            align="left"
            eyebrow="Featured Hardware"
            title="Quality Inverters, Batteries & Panels"
            highlight="Inverters"
            description="Engineered components selected for reliability, clean installation, and long-term Lucknow performance."
          />
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-orange transition-colors shrink-0 rb-link-underline"
          >
            View all products <ArrowRight className="h-4 w-4" />
          </Link>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {PRODUCT_PREVIEW.map((item, idx) => (
            <Reveal key={item.title} delay={idx * 90}>
              <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm rb-card">
                <Link href={item.href} className="relative aspect-[4/3] overflow-hidden bg-slate-100 block">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/50 via-transparent to-transparent" />
                </Link>
                <div className="p-6 flex-1 flex flex-col">
                  <p className="text-xs font-semibold uppercase tracking-wider text-orange">
                    {item.subtitle}
                  </p>
                  <Link href={item.href}>
                    <h3 className="mt-1 font-heading text-xl font-bold text-navy group-hover:text-orange transition-colors">
                      {item.title}
                    </h3>
                  </Link>
                  <p className="mt-2 text-sm text-slate-600 flex-1 leading-relaxed">
                    {item.desc}
                  </p>
                  <div className="mt-5 flex flex-wrap items-center gap-2.5 pt-4 border-t border-slate-100">
                    <a
                      href={buildWhatsAppUrl(item.waMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-whatsapp px-3.5 py-2.5 text-xs font-semibold text-white transition-all hover:brightness-95"
                    >
                      <WhatsAppIcon className="h-3.5 w-3.5" />
                      Enquire on WhatsApp
                    </a>
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-2.5 text-xs font-semibold text-navy hover:border-amber transition-colors"
                    >
                      Specs <ArrowRight className="h-3 w-3" />
                    </Link>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* 8. PROJECTS GALLERY PREVIEW — masonry + lightbox */}
      <Section variant="light" id="projects">
        <Reveal>
          <SectionHeading
            eyebrow="Portfolio Preview"
            title="Solar Installations Across Lucknow"
            highlight="Lucknow"
            description="Sample gallery slots ready to showcase Razorblink Technology's real residential, commercial, and hybrid photos."
          />
        </Reveal>
        <div className="mt-10">
          <Gallery showFilters={false} masonry limit={6} />
        </div>
        <div className="mt-10 text-center">
          <CTAButton href="/projects" variant="navy" size="lg" showArrow className="rounded-full">
            Explore All Projects
          </CTAButton>
        </div>
      </Section>

      {/* 9. TESTIMONIALS CAROUSEL — glass cards on navy background */}
      <Section variant="dark" grid id="testimonials">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-1/2 -translate-y-1/2 h-80 w-80 rounded-full bg-amber/15 blur-[120px]"
        />
        <Reveal>
          <SectionHeading
            theme="dark"
            eyebrow="Customer Stories"
            title="Trusted by Lucknow Homeowners & Businesses"
            highlight="Homeowners"
            description="Placeholder review cards ready to be updated with verified client testimonials from Gomti Nagar and beyond."
          />
        </Reveal>
        <Reveal delay={120} className="mt-10">
          <Testimonials theme="dark" />
        </Reveal>
      </Section>

      {/* 10. FAQ ACCORDION — rotating + into × with smooth height */}
      <Section variant="surface" id="faq">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <SectionHeading
              eyebrow="Common Questions"
              title="Solar FAQs for Lucknow Properties"
              highlight="Solar FAQs"
              description="Clear answers on costs, subsidy guidance, system types, and maintenance."
            />
          </Reveal>
          <Reveal delay={90} className="mt-10">
            <Accordion type="single" collapsible className="space-y-3">
              {FAQS.slice(0, 7).map((item) => (
                <AccordionItem key={item.id} value={item.id}>
                  <AccordionTrigger>{item.q}</AccordionTrigger>
                  <AccordionContent>{item.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
          <div className="mt-8 text-center">
            <Link
              href="/faq"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-orange transition-colors rb-link-underline"
            >
              Read all FAQs <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </Section>

      {/* 11. PHOTO PARALLAX CTA BAND */}
      <CTABand image={CTA_IMAGES.home} />
    </>
  );
}

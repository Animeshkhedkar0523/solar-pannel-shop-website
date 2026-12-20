import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CalendarCheck,
  Compass,
  Cpu,
  FileCheck2,
  MapPin,
  ShieldCheck,
  TrendingDown,
  Workflow,
  Zap,
} from "lucide-react";
import { HomeHero } from "@/components/HomeHero";
import { Section } from "@/components/Section";
import { SectionHeading } from "@/components/SectionHeading";
import { ServiceCard } from "@/components/ServiceCard";
import { AnimatedStat } from "@/components/AnimatedStat";
import { Calculator } from "@/components/Calculator";
import { Gallery } from "@/components/Gallery";
import { Testimonials } from "@/components/Testimonials";
import { CTAButton } from "@/components/CTAButton";
import { Reveal } from "@/components/MotionPrimitives";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { WhatsAppIcon } from "@/components/WhatsAppFloat";
import {
  FAQS,
  HOW_IT_WORKS,
  IMAGES,
  SERVICES,
  SITE,
  STATS,
  WHY_CHOOSE_US,
  buildWhatsAppUrl,
} from "@/data/site";

const STEP_ICONS = {
  CalendarCheck,
  Compass,
  Zap,
  TrendingDown,
} as const;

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
  },
  {
    title: "SolaX Inverters",
    subtitle: "On-Grid & Hybrid Series",
    desc: "Compact wall-mounted smart inverters built for efficient conversion and monitoring.",
    image: IMAGES.inverter,
    href: "/products",
  },
  {
    title: "Battery Storage",
    subtitle: "Lithium & Off-Grid Banks",
    desc: "Quiet, reliable backup storage keeping essential loads running during outages.",
    image: IMAGES.battery,
    href: "/products",
  },
] as const;

export default function HomePage() {
  return (
    <>
      {/* 1. HERO */}
      <HomeHero />

      {/* 2. ANIMATED STATS STRIP (PLACEHOLDERS) */}
      <section className="relative bg-navy-elevated border-y border-white/10 py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
            {STATS.map((stat) => (
              <AnimatedStat
                key={stat.id}
                prefix={stat.prefix}
                value={stat.value}
                suffix={stat.suffix}
                label={stat.label}
                note={stat.note}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 3. SERVICES GRID (6 CARDS) */}
      <Section variant="surface" grid id="services">
        <Reveal>
          <SectionHeading
            eyebrow="Our Services"
            title="End-to-End Solar Solutions for Every Roof"
            description="Whether you want lower home electricity bills, backup independence, or a high-capacity commercial plant in Lucknow, we engineer it cleanly from start to finish."
          />
        </Reveal>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((svc, idx) => (
            <Reveal key={svc.slug} delay={idx * 0.05}>
              <ServiceCard service={svc} />
            </Reveal>
          ))}
        </div>
      </Section>

      {/* 4. HOW IT WORKS (4 STEPS) */}
      <Section variant="light" id="how-it-works">
        <Reveal>
          <SectionHeading
            eyebrow="Simple 4-Step Process"
            title="How Going Solar With Razorblink Works"
            description="A transparent, stress-free path from your first free rooftop inspection to long-term clean energy savings."
          />
        </Reveal>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 relative">
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-10 left-[12%] right-[12%] h-[2px] bg-gradient-to-r from-amber/20 via-amber/60 to-amber/20"
          />
          {HOW_IT_WORKS.map((item, idx) => {
            const Icon = STEP_ICONS[item.icon];
            return (
              <Reveal key={item.step} delay={idx * 0.08} className="relative">
                <div className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:shadow-lg hover:border-amber/50">
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl amber-gradient text-navy shadow-md relative z-10">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-heading text-3xl font-extrabold text-slate-200">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="font-heading text-lg font-bold text-navy">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {item.detail}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Section>

      {/* 5. SOLAR SAVINGS CALCULATOR (TEASER) */}
      <Section variant="surface" id="calculator">
        <Reveal>
          <SectionHeading
            eyebrow="Savings Estimator"
            title="See How Much Rooftop Solar Could Save You"
            description="Adjust your average monthly electricity bill to view an illustrative system size, monthly bill offset, and environmental impact."
          />
        </Reveal>
        <Reveal delay={0.08} className="mt-10">
          <Calculator mode="teaser" />
        </Reveal>
      </Section>

      {/* 6. WHY CHOOSE US (6 POINTS) */}
      <Section variant="light" id="why-us">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <Reveal className="lg:col-span-5">
            <SectionHeading
              align="left"
              eyebrow="Why Razorblink"
              title="Built on Engineering Precision & Local Trust"
              description="We combine modern solar hardware with neat workmanship and direct Lucknow-based support — no call-center runaround."
            />
            <div className="relative mt-8 aspect-[4/3] overflow-hidden rounded-3xl border border-slate-200 shadow-lg">
              <Image
                src={IMAGES.team}
                alt="Solar engineers inspecting rooftop panels in Lucknow"
                fill
                sizes="(max-width: 1024px) 100vw, 480px"
                className="object-cover"
              />
            </div>
          </Reveal>

          <div className="lg:col-span-7 grid gap-4 sm:grid-cols-2">
            {WHY_CHOOSE_US.map((item, idx) => {
              const Icon = WHY_ICONS[item.icon];
              return (
                <Reveal key={item.title} delay={idx * 0.05}>
                  <div className="h-full rounded-2xl border border-slate-200 bg-surface p-5 transition-all hover:bg-white hover:border-amber/50 hover:shadow-md">
                    <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-navy text-amber">
                      <Icon className="h-5 w-5" />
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

      {/* 7. SUBSIDY BANNER */}
      <Section variant="dark" grid className="py-16 md:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-0 h-72 w-72 rounded-full bg-amber/20 blur-[100px]"
        />
        <Reveal className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 rounded-3xl glass-dark p-7 sm:p-10">
          <div className="max-w-2xl space-y-3">
            <span className="inline-flex items-center gap-2 rounded-full bg-energy/15 border border-energy/30 px-3.5 py-1 text-xs font-semibold text-energy">
              PM Surya Ghar Muft Bijli Yojana
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold leading-tight text-white">
              Get government subsidy on rooftop solar —{" "}
              <span className="amber-text-gradient">we handle the paperwork</span>
            </h2>
            <p className="text-sm sm:text-base text-slate-300">
              Eligible residential on-grid homeowners in Lucknow can benefit from
              central subsidy assistance. Subsidy figures are placeholders — verify
              current rates with our team.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <CTAButton href="/subsidy" size="lg" showArrow>
              Check Eligibility
            </CTAButton>
            <CTAButton
              openBooking
              defaultService="on-grid"
              variant="outlineDark"
              size="lg"
            >
              Book Consultation
            </CTAButton>
          </div>
        </Reveal>
      </Section>

      {/* 8. PRODUCTS PREVIEW */}
      <Section variant="light" id="products">
        <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <SectionHeading
            align="left"
            eyebrow="Featured Hardware"
            title="Quality Inverters, Batteries & Panels"
            description="Engineered components selected for reliability, clean installation, and long-term Lucknow performance."
          />
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-orange transition-colors shrink-0"
          >
            View all products <ArrowRight className="h-4 w-4" />
          </Link>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {PRODUCT_PREVIEW.map((item, idx) => (
            <Reveal key={item.title} delay={idx * 0.06}>
              <Link
                href={item.href}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <p className="text-xs font-semibold uppercase tracking-wider text-orange">
                    {item.subtitle}
                  </p>
                  <h3 className="mt-1 font-heading text-xl font-bold text-navy group-hover:text-orange transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 flex-1">{item.desc}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-navy group-hover:text-orange">
                    Explore specs <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* 9. PROJECTS GALLERY PREVIEW (MASONRY + LIGHTBOX) */}
      <Section variant="surface" id="projects">
        <Reveal>
          <SectionHeading
            eyebrow="Portfolio Preview"
            title="Solar Installations Across Lucknow"
            description="Sample gallery slots ready to showcase Razorblink Technology's real residential, commercial, and hybrid photos."
          />
        </Reveal>
        <div className="mt-10">
          <Gallery showFilters={false} masonry limit={6} />
        </div>
        <div className="mt-10 text-center">
          <CTAButton href="/projects" variant="navy" size="lg" showArrow>
            Explore All Projects
          </CTAButton>
        </div>
      </Section>

      {/* 10. TESTIMONIALS CAROUSEL */}
      <Section variant="light" id="testimonials">
        <Reveal>
          <SectionHeading
            eyebrow="Customer Stories"
            title="Trusted by Lucknow Homeowners & Businesses"
            description="Placeholder review cards ready to be updated with verified client testimonials from Gomti Nagar and beyond."
          />
        </Reveal>
        <Reveal delay={0.08} className="mt-10">
          <Testimonials />
        </Reveal>
      </Section>

      {/* 11. FAQ ACCORDION */}
      <Section variant="surface" id="faq">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <SectionHeading
              eyebrow="Common Questions"
              title="Solar FAQs for Lucknow Properties"
              description="Clear answers on costs, subsidy guidance, system types, and maintenance."
            />
          </Reveal>
          <Reveal delay={0.06} className="mt-10">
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
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-orange transition-colors"
            >
              Read all FAQs <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </Section>

      {/* 12. FINAL CTA BAND */}
      <Section variant="dark" grid className="py-16 md:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-80 w-[640px] rounded-full bg-amber/20 blur-[120px]"
        />
        <Reveal className="mx-auto max-w-3xl text-center space-y-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-amber/30 bg-white/8 px-4 py-1 text-xs font-semibold text-amber">
            Free Site Visit • No Obligation
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.12]">
            Start saving on your electricity bill{" "}
            <span className="amber-text-gradient">today</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-300 max-w-xl mx-auto">
            Book your free Lucknow rooftop assessment in under 60 seconds or
            message our Gomti Nagar team directly on WhatsApp.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2">
            <CTAButton
              openBooking
              showCalendar
              size="lg"
              className="w-full sm:w-auto amber-glow"
            >
              Book Free Site Visit
            </CTAButton>
            <a
              href={buildWhatsAppUrl(
                "Hi Razorblink Technology, I'm ready to book a free rooftop solar site visit in Lucknow."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-13 w-full sm:w-auto items-center justify-center gap-2 rounded-2xl bg-whatsapp px-7 text-base font-semibold text-white shadow-lg transition-all hover:brightness-95"
            >
              <WhatsAppIcon className="h-5 w-5" />
              WhatsApp {SITE.whatsappDisplay}
            </a>
          </div>
        </Reveal>
      </Section>
    </>
  );
}

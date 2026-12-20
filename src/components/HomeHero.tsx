"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  MapPin,
  ShieldCheck,
  Sparkles,
  Sun,
} from "lucide-react";
import { CTAButton } from "@/components/CTAButton";
import { WhatsAppIcon } from "@/components/WhatsAppFloat";
import { IMAGES, SITE, buildWhatsAppUrl } from "@/data/site";

export function HomeHero() {
  return (
    <section className="relative min-h-[100svh] flex items-center bg-navy text-white overflow-hidden solar-grid-dark pt-20 pb-16 lg:py-24">
      {/* Background Hero Image with subtle blend */}
      <div className="absolute inset-0 z-0">
        <Image
          src={IMAGES.hero}
          alt="Modern Indian home with dark monocrystalline rooftop solar panels at twilight"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/88 to-navy/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy via-transparent to-navy/60" />
      </div>

      {/* Slow-rotating subtle solar rays halo behind content */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 h-[560px] w-[560px] rounded-full opacity-25 animate-slow-spin"
        style={{
          background:
            "conic-gradient(from 0deg, transparent 0deg, rgba(245,165,36,0.35) 18deg, transparent 36deg, transparent 90deg, rgba(255,122,26,0.28) 108deg, transparent 126deg, transparent 180deg, rgba(245,165,36,0.35) 198deg, transparent 216deg, transparent 270deg, rgba(255,122,26,0.28) 288deg, transparent 306deg)",
          maskImage: "radial-gradient(circle, black 10%, transparent 68%)",
          WebkitMaskImage: "radial-gradient(circle, black 10%, transparent 68%)",
        }}
      />

      {/* Soft amber glow orb */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/4 top-1/3 h-80 w-80 rounded-full bg-amber/15 blur-[110px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left Copy */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2 rounded-full border border-amber/35 bg-white/8 px-4 py-1.5 text-xs font-semibold text-amber backdrop-blur-md"
            >
              <MapPin className="h-3.5 w-3.5" />
              <span>Gomti Nagar, Lucknow • Residential & Commercial Solar EPC</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="font-heading text-4xl sm:text-5xl lg:text-[3.75rem] font-extrabold leading-[1.08] tracking-tight"
            >
              Reliable{" "}
              <span className="amber-text-gradient">Solar Power</span>
              <br />
              for Lucknow Homes
              <br />
              & Businesses
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
              className="max-w-2xl text-base sm:text-lg lg:text-xl leading-relaxed text-slate-200/95"
            >
              {SITE.tagline} Cut your electricity bill with clean rooftop solar,
              SolaX inverters, backup battery systems, and end-to-end PM Surya
              Ghar subsidy assistance.
            </motion.p>

            {/* Primary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1"
            >
              <CTAButton
                openBooking
                showCalendar
                size="lg"
                className="amber-glow text-base font-bold h-13 px-7"
              >
                Book Free Site Visit
              </CTAButton>
              <a
                href={buildWhatsAppUrl(
                  "Hi Razorblink Technology, I would like a free consultation for rooftop solar in Lucknow."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-13 items-center justify-center gap-2 rounded-2xl border border-white/25 bg-white/10 px-6 text-base font-semibold text-white backdrop-blur-md transition-all hover:bg-whatsapp hover:border-whatsapp"
              >
                <WhatsAppIcon className="h-5 w-5" />
                Chat on WhatsApp
              </a>
            </motion.div>

            {/* Trust chips */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.32 }}
              className="flex flex-wrap gap-2.5 pt-3"
            >
              {SITE.trustChips.map((chip) => (
                <span
                  key={chip}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/8 px-3.5 py-1.5 text-xs font-medium text-slate-100 backdrop-blur-sm"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 text-energy" />
                  {chip}
                </span>
              ))}
            </motion.div>
          </div>

          {/* Right Highlight Card / Rooftop Preview */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.22 }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="absolute -inset-3 rounded-[2rem] amber-gradient opacity-20 blur-2xl" />
              <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-navy-elevated/80 p-3 backdrop-blur-md shadow-2xl">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                  <Image
                    src={IMAGES.hero}
                    alt="Rooftop solar system engineered by Razorblink Technology"
                    fill
                    sizes="(max-width: 1024px) 100vw, 480px"
                    className="object-cover"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 rounded-xl glass-dark px-3.5 py-2.5">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg amber-gradient text-navy">
                        <Sun className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="text-xs font-bold text-white leading-tight">
                          Free Lucknow Site Audit
                        </p>
                        <p className="text-[11px] text-slate-300">
                          Custom kW sizing & shade check
                        </p>
                      </div>
                    </div>
                    <span className="rounded-full bg-energy/20 px-2.5 py-0.5 text-[10px] font-bold text-energy border border-energy/30">
                      Open
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5 mt-3">
                  <div className="rounded-xl bg-white/6 border border-white/10 p-3">
                    <div className="flex items-center gap-1.5 text-amber text-xs font-semibold">
                      <Sparkles className="h-3.5 w-3.5" />
                      SolaX Inverters
                    </div>
                    <p className="mt-1 text-[11px] text-slate-300">
                      On-grid, hybrid & smart monitoring
                    </p>
                  </div>
                  <div className="rounded-xl bg-white/6 border border-white/10 p-3">
                    <div className="flex items-center gap-1.5 text-energy text-xs font-semibold">
                      <ShieldCheck className="h-3.5 w-3.5" />
                      Subsidy Help
                    </div>
                    <p className="mt-1 text-[11px] text-slate-300">
                      PM Surya Ghar paperwork guidance
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

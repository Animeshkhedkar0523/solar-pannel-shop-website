"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Sparkles, Sun } from "lucide-react";
import { CTAButton } from "@/components/CTAButton";
import { CountUp } from "@/components/CountUp";
import { RotatingWord } from "@/components/RotatingWord";
import { WhatsAppIcon } from "@/components/WhatsAppFloat";
import { HERO_CONTENT, PAGE_IMAGES, STATS, buildWhatsAppUrl } from "@/data/site";

export function HomeHero() {
  const bgRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (
      typeof window === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    let rafId = 0;
    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        if (bgRef.current) {
          const offset = Math.min(window.scrollY * 0.22, 160);
          bgRef.current.style.transform = `translate3d(0, ${offset}px, 0)`;
        }
        rafId = 0;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const handleScrollDown = () => {
    const target = document.getElementById("services");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollTo({ top: window.innerHeight * 0.92, behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-[100svh] flex items-center bg-navy text-white overflow-hidden pt-28 pb-20 lg:py-28">
      {/* Parallax + Ken Burns full-bleed photo background */}
      <div
        ref={bgRef}
        className="absolute inset-0 -top-10 -bottom-10 z-0 will-change-transform"
        aria-hidden="true"
      >
        <Image
          src={PAGE_IMAGES.home}
          alt="Modern Indian home with dark monocrystalline rooftop solar panels at twilight"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center rb-kenburns opacity-95"
        />
      </div>

      {/* Layered readability overlays */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[1] bg-gradient-to-r from-navy/92 via-navy/68 to-navy/20"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[1] bg-gradient-to-t from-navy/90 via-transparent to-navy/38"
      />
      <div aria-hidden="true" className="absolute inset-0 z-[2] rb-grid opacity-70" />

      {/* Large glowing sun + rotating conic rays (top-right) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-44 -top-44 lg:-right-28 lg:-top-32 z-[2] h-[520px] w-[520px] lg:h-[680px] lg:w-[680px] flex items-center justify-center"
      >
        <div className="rb-rays absolute inset-0 opacity-75" />
        <div className="rb-sun h-52 w-52 lg:h-72 lg:w-72 opacity-80" />
      </div>

      {/* Soft ambient amber glow orb */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[10%] bottom-[12%] z-[2] h-72 w-72 rounded-full bg-orange/15 blur-[110px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          {/* LEFT: Main headline, rotating word, CTAs, checklist */}
          <div className="lg:col-span-7 space-y-6">
            <div
              className="rb-enter inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-navy/55 px-4 py-1.5 text-xs font-semibold text-slate-100 backdrop-blur-md shadow-lg"
              style={{ animationDelay: "40ms" }}
            >
              <span className="h-2 w-2 rounded-full bg-energy rb-live-dot" />
              <span>{HERO_CONTENT.badge}</span>
            </div>

            <h1
              className="rb-enter font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[1.06] tracking-tight"
              style={{ animationDelay: "120ms" }}
            >
              {HERO_CONTENT.headlineLine1}
              <br />
              <span className="rb-gradient-text">{HERO_CONTENT.headlineLine2}</span>
            </h1>

            <p
              className="rb-enter max-w-2xl text-base sm:text-lg lg:text-xl leading-relaxed text-slate-200"
              style={{ animationDelay: "210ms" }}
            >
              {HERO_CONTENT.subtextPrefix}{" "}
              <RotatingWord words={HERO_CONTENT.rotatingWords} />{" "}
              {HERO_CONTENT.subtextSuffix}
            </p>

            {/* Primary & Secondary CTAs */}
            <div
              className="rb-enter flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2"
              style={{ animationDelay: "300ms" }}
            >
              <CTAButton
                openBooking
                showArrow
                size="lg"
                className="rounded-full h-14 px-8 text-base font-bold amber-glow rb-btn-shine hover:scale-[1.02]"
              >
                {HERO_CONTENT.primaryCta}
              </CTAButton>
              <a
                href={buildWhatsAppUrl(HERO_CONTENT.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="rb-glass inline-flex h-14 items-center justify-center gap-2.5 rounded-full px-7 text-base font-semibold text-white transition-all duration-200 hover:bg-whatsapp/90 hover:border-whatsapp hover:scale-[1.02]"
              >
                <WhatsAppIcon className="h-5 w-5 text-whatsapp group-hover:text-white" />
                {HERO_CONTENT.secondaryCta}
              </a>
            </div>

            {/* Checklist Row */}
            <ul
              className="rb-enter flex flex-wrap items-center gap-x-6 gap-y-2.5 pt-2 text-sm text-slate-200"
              style={{ animationDelay: "390ms" }}
            >
              {HERO_CONTENT.checklist.map((item) => (
                <li key={item} className="inline-flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-energy" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* RIGHT: Floating glass stats card + desktop floating accents */}
          <div
            className="rb-enter lg:col-span-5 relative"
            style={{ animationDelay: "280ms" }}
          >
            {/* Desktop-only top-right floating pill */}
            <div className="hidden lg:inline-flex items-center gap-2 rounded-full rb-glass px-4 py-2 text-xs font-semibold text-amber absolute -top-10 -right-2 z-20 rb-float-delayed">
              <Sparkles className="h-3.5 w-3.5" />
              {HERO_CONTENT.cleanEnergyPill}
            </div>

            {/* Main glass stats card (visible on mobile below CTAs too) */}
            <div className="relative rounded-3xl rb-glass p-6 sm:p-7">
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-white/10">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl amber-gradient text-navy shadow-md">
                    <Sun className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-heading text-sm font-bold text-white">
                      Razorblink Snapshot
                    </p>
                    <p className="text-[11px] text-slate-300">
                      Demo metrics — replace with real figures
                    </p>
                  </div>
                </div>
                <span className="rounded-full bg-energy/15 border border-energy/35 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-energy">
                  Lucknow
                </span>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3.5">
                {STATS.map((stat) => {
                  const isNumeric = /^\d+$/.test(stat.value);
                  return (
                    <div
                      key={stat.id}
                      className="rounded-2xl border border-white/10 bg-white/5 p-4 transition-colors hover:bg-white/10"
                    >
                      <p className="font-heading text-2xl sm:text-3xl font-extrabold tracking-tight tabular-nums rb-gradient-text">
                        {isNumeric ? (
                          <CountUp
                            end={parseInt(stat.value, 10)}
                            prefix={stat.prefix}
                            suffix={stat.suffix}
                          />
                        ) : (
                          `${stat.prefix}${stat.value}${stat.suffix}`
                        )}
                      </p>
                      <p className="mt-1 text-xs font-medium text-slate-200 leading-snug">
                        {stat.label}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Desktop-only floating subsidy glass card */}
            <Link
              href="/subsidy"
              className="hidden lg:flex items-center justify-between gap-4 rounded-2xl rb-glass px-5 py-3.5 mt-4 lg:mt-0 lg:absolute lg:-bottom-16 lg:-left-10 z-20 max-w-xs hover:border-amber/60 transition-colors rb-float group"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-energy/20 text-energy border border-energy/35">
                  <CheckCircle2 className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-heading text-xs font-bold text-white leading-tight">
                    {HERO_CONTENT.subsidyFloatTitle}
                  </p>
                  <p className="text-[11px] font-semibold text-amber inline-flex items-center gap-1 mt-0.5">
                    {HERO_CONTENT.subsidyFloatAction}
                    <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
                  </p>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </div>

      {/* Animated scroll indicator */}
      <button
        type="button"
        onClick={handleScrollDown}
        aria-label="Scroll to services section"
        className="hidden sm:flex flex-col items-center gap-1.5 absolute bottom-6 left-1/2 -translate-x-1/2 z-10 text-slate-300 hover:text-amber transition-colors cursor-pointer"
      >
        <span className="text-[10px] font-semibold uppercase tracking-[0.22em]">
          Scroll
        </span>
        <span className="flex h-8 w-5 justify-center rounded-full border border-white/35 pt-1.5">
          <span className="h-1.5 w-1 rounded-full bg-amber rb-scroll-wheel" />
        </span>
      </button>
    </section>
  );
}

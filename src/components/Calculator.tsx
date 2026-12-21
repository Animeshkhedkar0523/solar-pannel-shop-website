"use client";

import * as React from "react";
import Link from "next/link";
import { Leaf, Sun, TrendingUp, Zap, ArrowRight, Info } from "lucide-react";
import { Slider } from "@/components/ui/slider";
import { CTAButton } from "@/components/CTAButton";
import { CountUp } from "@/components/CountUp";
import { CALCULATOR_CONFIG, calculateSolarEstimate } from "@/data/site";
import { cn, formatINR, formatNumberIN } from "@/lib/utils";

interface CalculatorProps {
  mode?: "teaser" | "full";
  theme?: "light" | "dark";
  className?: string;
}

export function Calculator({
  mode = "teaser",
  theme = "light",
  className,
}: CalculatorProps) {
  const [monthlyBill, setMonthlyBill] = React.useState<number>(
    CALCULATOR_CONFIG.defaultBill
  );

  const est = React.useMemo(
    () => calculateSolarEstimate(monthlyBill),
    [monthlyBill]
  );

  const isDark = theme === "dark";

  return (
    <div
      className={cn(
        "rounded-3xl p-6 sm:p-8 lg:p-10",
        isDark
          ? "rb-glass text-white"
          : "border border-slate-200/90 bg-white shadow-xl shadow-navy/5",
        className
      )}
    >
      <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
        {/* Left: Slider input */}
        <div className="lg:col-span-5 space-y-6">
          <div>
            <span
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold border",
                isDark
                  ? "bg-energy/15 text-energy border-energy/35"
                  : "bg-energy/12 text-green-700 border-energy/25"
              )}
            >
              <Sun className="h-3.5 w-3.5" />
              Estimate Calculator
            </span>
            <h3
              className={cn(
                "mt-3 font-heading text-2xl sm:text-3xl font-bold",
                isDark ? "text-white" : "text-navy"
              )}
            >
              What&apos;s your average monthly electricity bill?
            </h3>
            <p
              className={cn(
                "mt-2 text-sm",
                isDark ? "text-slate-300" : "text-slate-600"
              )}
            >
              Slide to estimate recommended rooftop capacity, monthly savings, and
              25-year impact.
            </p>
          </div>

          <div
            className={cn(
              "rounded-2xl border p-5 space-y-5",
              isDark
                ? "border-white/15 bg-white/8"
                : "border-slate-200 bg-surface"
            )}
          >
            <div className="flex items-baseline justify-between gap-4">
              <span
                className={cn(
                  "text-xs font-semibold uppercase tracking-wider",
                  isDark ? "text-slate-300" : "text-slate-500"
                )}
              >
                Monthly Bill
              </span>
              <span
                className={cn(
                  "font-heading text-3xl sm:text-4xl font-extrabold tabular-nums",
                  isDark ? "rb-gradient-text" : "text-navy"
                )}
              >
                {formatINR(monthlyBill)}
              </span>
            </div>

            <Slider
              value={[monthlyBill]}
              min={CALCULATOR_CONFIG.minBill}
              max={CALCULATOR_CONFIG.maxBill}
              step={CALCULATOR_CONFIG.step}
              onValueChange={(val) =>
                setMonthlyBill(val[0] ?? CALCULATOR_CONFIG.defaultBill)
              }
              aria-label="Average monthly electricity bill in INR"
            />

            <div
              className={cn(
                "flex justify-between text-xs font-medium",
                isDark ? "text-slate-300" : "text-slate-500"
              )}
            >
              <span>{formatINR(CALCULATOR_CONFIG.minBill)}</span>
              <span>₹25,000</span>
              <span>{formatINR(CALCULATOR_CONFIG.maxBill)}</span>
            </div>

            {/* Quick presets */}
            <div className="flex flex-wrap gap-2 pt-1">
              {[2500, 5000, 10000, 20000].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setMonthlyBill(preset)}
                  className={cn(
                    "rounded-full px-3 py-1 text-xs font-semibold transition-all cursor-pointer",
                    monthlyBill === preset
                      ? "amber-gradient text-navy shadow-sm"
                      : isDark
                      ? "bg-white/10 text-slate-200 border border-white/15 hover:border-amber"
                      : "bg-white text-slate-600 border border-slate-200 hover:border-amber"
                  )}
                >
                  {formatINR(preset)}
                </button>
              ))}
            </div>
          </div>

          <div
            className={cn(
              "flex items-start gap-2 rounded-xl border p-3 text-xs",
              isDark
                ? "bg-amber/12 border-amber/30 text-slate-200"
                : "bg-amber/10 border-amber/25 text-slate-700"
            )}
          >
            <Info className="h-4 w-4 shrink-0 text-amber mt-0.5" />
            <p>{CALCULATOR_CONFIG.disclaimer}</p>
          </div>
        </div>

        {/* Right: Results with live CountUp */}
        <div className="lg:col-span-7 space-y-5">
          <div className="grid gap-4 sm:grid-cols-2">
            {/* Recommended System Size */}
            <div
              className={cn(
                "rounded-2xl p-5 relative overflow-hidden",
                isDark
                  ? "bg-white/8 border border-amber/35"
                  : "bg-navy text-white"
              )}
            >
              <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-amber/20 blur-2xl" />
              <div className="flex items-center justify-between text-slate-300 text-xs font-semibold uppercase tracking-wider">
                <span>Est. System Size</span>
                <Zap className="h-4 w-4 text-amber" />
              </div>
              <p className="mt-3 font-heading text-3xl sm:text-4xl font-extrabold text-amber tabular-nums">
                <CountUp end={est.recommendedKw} decimals={1} suffix=" kW" />
              </p>
              <p className="mt-1.5 text-xs text-slate-300">
                ~{formatNumberIN(est.monthlyGenerationUnits)} units/month generated
              </p>
            </div>

            {/* Monthly Savings */}
            <div
              className={cn(
                "rounded-2xl border p-5",
                isDark
                  ? "border-energy/40 bg-energy/12"
                  : "border-energy/30 bg-energy/8"
              )}
            >
              <div
                className={cn(
                  "flex items-center justify-between text-xs font-semibold uppercase tracking-wider",
                  isDark ? "text-emerald-200" : "text-green-800"
                )}
              >
                <span>Est. Monthly Savings</span>
                <TrendingUp className="h-4 w-4 text-energy" />
              </div>
              <p
                className={cn(
                  "mt-3 font-heading text-3xl sm:text-4xl font-extrabold tabular-nums",
                  isDark ? "text-energy" : "text-green-700"
                )}
              >
                <CountUp end={est.estimatedMonthlySavings} prefix="₹" />
              </p>
              <p
                className={cn(
                  "mt-1.5 text-xs",
                  isDark ? "text-emerald-100/80" : "text-green-800/80"
                )}
              >
                ~{formatINR(est.estimatedAnnualSavings)} saved per year
              </p>
            </div>

            {/* 25-Year Savings */}
            <div
              className={cn(
                "rounded-2xl border p-5",
                isDark
                  ? "border-white/15 bg-white/8"
                  : "border-slate-200 bg-surface"
              )}
            >
              <div
                className={cn(
                  "flex items-center justify-between text-xs font-semibold uppercase tracking-wider",
                  isDark ? "text-slate-300" : "text-slate-500"
                )}
              >
                <span>25-Year Est. Savings</span>
                <Sun className="h-4 w-4 text-amber" />
              </div>
              <p
                className={cn(
                  "mt-3 font-heading text-2xl sm:text-3xl font-extrabold tabular-nums",
                  isDark ? "text-white" : "text-navy"
                )}
              >
                <CountUp end={est.estimated25YearSavings} prefix="₹" />
              </p>
              <p
                className={cn(
                  "mt-1.5 text-xs",
                  isDark ? "text-slate-300" : "text-slate-500"
                )}
              >
                5-year est.:{" "}
                <strong className={isDark ? "text-amber" : "text-navy"}>
                  {formatINR(est.estimated5YearSavings)}
                </strong>{" "}
                (flat tariff)
              </p>
            </div>

            {/* CO2 Offset */}
            <div
              className={cn(
                "rounded-2xl border p-5",
                isDark
                  ? "border-white/15 bg-white/8"
                  : "border-slate-200 bg-surface"
              )}
            >
              <div
                className={cn(
                  "flex items-center justify-between text-xs font-semibold uppercase tracking-wider",
                  isDark ? "text-slate-300" : "text-slate-500"
                )}
              >
                <span>Annual CO₂ Offset</span>
                <Leaf className="h-4 w-4 text-energy" />
              </div>
              <p
                className={cn(
                  "mt-3 font-heading text-2xl sm:text-3xl font-extrabold tabular-nums",
                  isDark ? "text-white" : "text-navy"
                )}
              >
                <CountUp
                  end={est.annualCo2OffsetTons}
                  decimals={1}
                  suffix=" tonnes"
                />
              </p>
              <p
                className={cn(
                  "mt-1.5 text-xs",
                  isDark ? "text-slate-300" : "text-slate-500"
                )}
              >
                ~{formatNumberIN(est.equivalentTreesPerYear)} trees/yr eq. • ~
                {est.estimatedRoofAreaSqFt} sq ft roof
              </p>
            </div>
          </div>

          {mode === "full" ? (
            <div className="rounded-2xl border border-dashed border-amber/60 bg-amber/8 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <p className="font-heading text-sm font-bold text-navy">
                  PM Surya Ghar Subsidy (Residential On-Grid)
                </p>
                <p className="text-xs text-slate-600 mt-0.5">
                  Subsidy amounts are placeholders — verify current rates with our
                  team during your site visit.
                </p>
              </div>
              <span className="shrink-0 rounded-full bg-white border border-amber/40 px-3 py-1.5 text-xs font-bold text-orange">
                ₹[XX,XXX] placeholder
              </span>
            </div>
          ) : null}

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <CTAButton
              openBooking
              showCalendar
              size="lg"
              className="rounded-full amber-glow"
            >
              Get Exact Site Quote
            </CTAButton>
            {mode === "teaser" ? (
              <Link
                href="/subsidy"
                className={cn(
                  "inline-flex items-center gap-1.5 px-3 py-2 text-sm font-semibold transition-colors rb-link-underline",
                  isDark
                    ? "text-slate-200 hover:text-amber"
                    : "text-navy hover:text-orange"
                )}
              >
                Explore subsidy & full calculator
                <ArrowRight className="h-4 w-4" />
              </Link>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}

"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { TESTIMONIALS } from "@/data/site";
import { cn } from "@/lib/utils";

interface TestimonialsProps {
  theme?: "light" | "dark";
}

export function Testimonials({ theme = "light" }: TestimonialsProps) {
  const [index, setIndex] = React.useState(0);
  const [paused, setPaused] = React.useState(false);
  const total = TESTIMONIALS.length;
  const isDark = theme === "dark";

  const prev = () => setIndex((i) => (i - 1 + total) % total);
  const next = () => setIndex((i) => (i + 1) % total);

  React.useEffect(() => {
    if (paused) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % total);
    }, 5500);
    return () => window.clearInterval(id);
  }, [total, paused]);

  const current = TESTIMONIALS[index];

  return (
    <div
      className="mx-auto max-w-4xl"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div
        className={cn(
          "relative overflow-hidden rounded-3xl p-7 sm:p-10 lg:p-12 transition-all duration-300",
          isDark
            ? "rb-glass text-white"
            : "border border-slate-200 bg-white shadow-lg shadow-navy/5"
        )}
      >
        <Quote
          className={cn(
            "pointer-events-none absolute -right-2 -top-2 h-28 w-28 sm:h-36 sm:w-36",
            isDark ? "text-amber/12" : "text-amber/18"
          )}
          aria-hidden="true"
        />

        <div
          className="relative z-10 flex flex-wrap items-center gap-1.5 mb-6"
          aria-label={`${current.rating} out of 5 stars`}
        >
          {Array.from({ length: current.rating }).map((_, i) => (
            <Star key={i} className="h-4.5 w-4.5 fill-amber text-amber" />
          ))}
          <span
            className={cn(
              "ml-2 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider",
              isDark
                ? "bg-white/10 border-white/20 text-amber"
                : "bg-surface border-slate-200 text-slate-500"
            )}
          >
            Placeholder Review
          </span>
        </div>

        <blockquote
          key={current.id}
          className={cn(
            "relative z-10 rb-word-in font-heading text-lg sm:text-2xl font-medium leading-relaxed min-h-[112px]",
            isDark ? "text-slate-100" : "text-navy"
          )}
        >
          &ldquo;{current.quote}&rdquo;
        </blockquote>

        <div
          className={cn(
            "relative z-10 mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t pt-5",
            isDark ? "border-white/12" : "border-slate-100"
          )}
        >
          <div>
            <p
              className={cn(
                "font-heading text-base font-bold",
                isDark ? "text-white" : "text-navy"
              )}
            >
              {current.name} —{" "}
              <span className="text-amber">{current.area}</span>
            </p>
            <p
              className={cn(
                "text-xs mt-0.5",
                isDark ? "text-slate-300" : "text-slate-500"
              )}
            >
              {current.system}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous testimonial"
              className={cn(
                "flex h-10 w-10 items-center justify-center rounded-full border transition-all cursor-pointer",
                isDark
                  ? "border-white/20 bg-white/8 text-white hover:bg-amber hover:text-navy hover:border-amber"
                  : "border-slate-200 text-navy hover:bg-navy hover:text-white"
              )}
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next testimonial"
              className={cn(
                "flex h-10 w-10 items-center justify-center rounded-full border transition-all cursor-pointer",
                isDark
                  ? "border-white/20 bg-white/8 text-white hover:bg-amber hover:text-navy hover:border-amber"
                  : "border-slate-200 text-navy hover:bg-navy hover:text-white"
              )}
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Dots */}
      <div className="mt-6 flex items-center justify-center gap-2">
        {TESTIMONIALS.map((item, i) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Show testimonial ${i + 1}`}
            className={cn(
              "h-2 rounded-full transition-all cursor-pointer",
              i === index
                ? "w-8 amber-gradient"
                : isDark
                ? "w-2 bg-white/30 hover:bg-white/55"
                : "w-2 bg-slate-300 hover:bg-slate-400"
            )}
          />
        ))}
      </div>
    </div>
  );
}

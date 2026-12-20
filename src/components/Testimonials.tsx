"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { TESTIMONIALS } from "@/data/site";
import { cn } from "@/lib/utils";

export function Testimonials() {
  const [index, setIndex] = React.useState(0);
  const total = TESTIMONIALS.length;

  const prev = () => setIndex((i) => (i - 1 + total) % total);
  const next = () => setIndex((i) => (i + 1) % total);

  React.useEffect(() => {
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % total);
    }, 6500);
    return () => window.clearInterval(id);
  }, [total]);

  const current = TESTIMONIALS[index];

  return (
    <div className="mx-auto max-w-4xl">
      <div className="relative rounded-3xl border border-slate-200 bg-white p-7 sm:p-10 shadow-lg shadow-navy/5">
        <Quote className="absolute right-6 top-6 h-12 w-12 text-amber/20" aria-hidden="true" />

        <div className="flex items-center gap-1 mb-5" aria-label={`${current.rating} out of 5 stars`}>
          {Array.from({ length: current.rating }).map((_, i) => (
            <Star
              key={i}
              className="h-4 w-4 fill-amber text-amber"
            />
          ))}
          <span className="ml-2 rounded-full bg-surface border border-slate-200 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-slate-500">
            Placeholder Review
          </span>
        </div>

        <blockquote className="font-heading text-lg sm:text-2xl font-medium leading-relaxed text-navy min-h-[110px]">
          &ldquo;{current.quote}&rdquo;
        </blockquote>

        <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-slate-100 pt-5">
          <div>
            <p className="font-heading text-base font-bold text-navy">
              {current.name} — <span className="text-orange">{current.area}</span>
            </p>
            <p className="text-xs text-slate-500 mt-0.5">{current.system}</p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous testimonial"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-navy hover:bg-navy hover:text-white transition-colors cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next testimonial"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-navy hover:bg-navy hover:text-white transition-colors cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Dots */}
      <div className="mt-5 flex items-center justify-center gap-2">
        {TESTIMONIALS.map((item, i) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Show testimonial ${i + 1}`}
            className={cn(
              "h-2 rounded-full transition-all cursor-pointer",
              i === index ? "w-8 amber-gradient" : "w-2 bg-slate-300 hover:bg-slate-400"
            )}
          />
        ))}
      </div>
    </div>
  );
}

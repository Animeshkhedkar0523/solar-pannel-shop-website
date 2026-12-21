"use client";

import * as React from "react";
import { CalendarCheck, Compass, TrendingDown, Zap } from "lucide-react";
import { HOW_IT_WORKS } from "@/data/site";
import { cn } from "@/lib/utils";

const STEP_ICONS = {
  CalendarCheck,
  Compass,
  Zap,
  TrendingDown,
} as const;

export function ProcessTimeline() {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const [fillProgress, setFillProgress] = React.useState(0);

  React.useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    if (
      typeof window === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setFillProgress(1);
      return;
    }

    let rafId = 0;
    const update = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const start = vh * 0.88;
      const end = vh * 0.35;
      const raw = (start - rect.top) / (start - end + rect.height * 0.25);
      setFillProgress(Math.max(0, Math.min(1, raw)));
      rafId = 0;
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div ref={containerRef} className="relative mt-14">
      {/* Desktop animated connecting gradient line */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute top-11 left-[11%] right-[11%] h-1 rounded-full bg-slate-200 overflow-hidden"
      >
        <div
          className="h-full amber-gradient rounded-full transition-[width] duration-200 ease-out"
          style={{ width: `${Math.round(fillProgress * 100)}%` }}
        />
      </div>

      {/* Mobile/tablet vertical line */}
      <div
        aria-hidden="true"
        className="lg:hidden absolute top-6 bottom-6 left-7 w-1 rounded-full bg-slate-200 overflow-hidden"
      >
        <div
          className="w-full amber-gradient rounded-full transition-[height] duration-200 ease-out"
          style={{ height: `${Math.round(fillProgress * 100)}%` }}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-4 relative">
        {HOW_IT_WORKS.map((item, idx) => {
          const Icon = STEP_ICONS[item.icon];
          const lit = fillProgress >= idx * 0.24;

          return (
            <div
              key={item.step}
              className="relative flex lg:flex-col items-start lg:items-center gap-5 lg:gap-0 pl-0"
            >
              {/* Numbered glowing circle */}
              <div
                className={cn(
                  "relative z-10 flex h-14 w-14 lg:h-22 lg:w-22 shrink-0 flex-col items-center justify-center rounded-full border-4 border-white transition-all duration-500",
                  lit
                    ? "amber-gradient text-navy shadow-[0_0_32px_rgba(245,165,36,0.5)] scale-100"
                    : "bg-slate-100 text-slate-400 shadow-sm scale-95"
                )}
              >
                <Icon className="h-5 w-5 lg:h-6 lg:w-6" />
                <span className="font-heading text-[10px] font-extrabold leading-none mt-0.5">
                  {item.step}
                </span>
              </div>

              {/* Card content */}
              <div className="flex-1 lg:mt-6 w-full rounded-2xl border border-slate-200 bg-white p-5 lg:p-6 lg:text-center shadow-sm rb-card">
                <h3 className="font-heading text-lg font-bold text-navy">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.detail}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

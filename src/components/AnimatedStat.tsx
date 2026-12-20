"use client";

import * as React from "react";
import { useInView } from "framer-motion";

interface AnimatedStatProps {
  prefix?: string;
  value: string;
  suffix?: string;
  label: string;
  note?: string;
}

export function AnimatedStat({
  prefix = "",
  value,
  suffix = "",
  label,
  note,
}: AnimatedStatProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const isNumeric = /^\d+$/.test(value);
  const [display, setDisplay] = React.useState(isNumeric ? "0" : value);

  React.useEffect(() => {
    if (!inView || !isNumeric) return;
    const target = parseInt(value, 10);
    const duration = 1200;
    const start = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(String(Math.round(eased * target)));
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, isNumeric, value]);

  return (
    <div ref={ref} className="text-center px-3 py-2">
      <p className="font-heading text-3xl sm:text-4xl lg:text-[2.6rem] font-extrabold tracking-tight text-white tabular-nums">
        <span className="amber-text-gradient">
          {prefix}
          {isNumeric ? display : value}
          {suffix}
        </span>
      </p>
      <p className="mt-1.5 text-sm font-medium text-slate-200">{label}</p>
      {note ? (
        <p className="mt-0.5 text-[11px] text-slate-400">{note}</p>
      ) : null}
    </div>
  );
}

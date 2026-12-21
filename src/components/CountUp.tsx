"use client";

import * as React from "react";

interface CountUpProps {
  end: number;
  duration?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
  startOnVisible?: boolean;
}

export function CountUp({
  end,
  duration = 1100,
  decimals = 0,
  prefix = "",
  suffix = "",
  className,
  startOnVisible = true,
}: CountUpProps) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const [inView, setInView] = React.useState(!startOnVisible);
  const [display, setDisplay] = React.useState(0);
  const previousValueRef = React.useRef(0);

  React.useEffect(() => {
    if (!startOnVisible) return;
    const el = ref.current;
    if (!el) return;

    if (
      typeof window === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      setInView(true);
      setDisplay(end);
      previousValueRef.current = end;
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [startOnVisible, end]);

  React.useEffect(() => {
    if (!inView) return;

    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setDisplay(end);
      previousValueRef.current = end;
      return;
    }

    const from = previousValueRef.current;
    const delta = end - from;
    if (delta === 0) return;

    const animDuration = from === 0 ? duration : 380;
    const startTime = performance.now();
    let frameId = 0;

    const step = (now: number) => {
      const progress = Math.min((now - startTime) / animDuration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = from + delta * eased;
      setDisplay(current);
      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      } else {
        previousValueRef.current = end;
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [end, duration, inView]);

  const formatted = React.useMemo(() => {
    return new Intl.NumberFormat("en-IN", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    }).format(decimals > 0 ? Number(display.toFixed(decimals)) : Math.round(display));
  }, [display, decimals]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface RotatingWordProps {
  words: readonly string[];
  intervalMs?: number;
  className?: string;
}

export function RotatingWord({
  words,
  intervalMs = 2600,
  className,
}: RotatingWordProps) {
  const [index, setIndex] = React.useState(0);

  React.useEffect(() => {
    if (words.length <= 1) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % words.length);
    }, intervalMs);

    return () => window.clearInterval(id);
  }, [words.length, intervalMs]);

  return (
    <span
      key={index}
      className={cn("rb-word-in font-semibold text-amber", className)}
    >
      {words[index]}
    </span>
  );
}

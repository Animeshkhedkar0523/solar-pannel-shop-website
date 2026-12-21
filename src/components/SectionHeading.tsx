import * as React from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  highlight?: string;
  description?: string;
  align?: "left" | "center";
  theme?: "light" | "dark";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  highlight,
  description,
  align = "center",
  theme = "light",
  className,
}: SectionHeadingProps) {
  let titleContent: React.ReactNode = title;
  if (highlight && title.includes(highlight)) {
    const idx = title.indexOf(highlight);
    titleContent = (
      <>
        {title.slice(0, idx)}
        <span className="rb-gradient-text">{highlight}</span>
        {title.slice(idx + highlight.length)}
      </>
    );
  }

  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" ? "mx-auto text-center" : "text-left",
        className
      )}
    >
      {eyebrow ? (
        <span
          className={cn(
            "inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] mb-4",
            theme === "dark"
              ? "bg-amber/15 text-amber border border-amber/30"
              : "bg-amber/12 text-orange border border-amber/30"
          )}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-amber" />
          {eyebrow}
        </span>
      ) : null}
      <h2
        className={cn(
          "font-heading text-3xl sm:text-4xl lg:text-[2.7rem] font-extrabold tracking-tight leading-[1.13]",
          theme === "dark" ? "text-white" : "text-navy"
        )}
      >
        {titleContent}
      </h2>
      <div
        aria-hidden="true"
        className={cn(
          "mt-4 h-1 w-16 rounded-full amber-gradient",
          align === "center" && "mx-auto"
        )}
      />
      {description ? (
        <p
          className={cn(
            "mt-4 text-base sm:text-lg leading-relaxed",
            theme === "dark" ? "text-slate-300" : "text-slate-600"
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}

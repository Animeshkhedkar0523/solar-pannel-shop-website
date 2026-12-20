import * as React from "react";
import { cn } from "@/lib/utils";

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  variant?: "light" | "surface" | "dark";
  grid?: boolean;
  containerClassName?: string;
}

export function Section({
  variant = "light",
  grid = false,
  className,
  containerClassName,
  children,
  ...props
}: SectionProps) {
  return (
    <section
      className={cn(
        "relative py-16 md:py-24 overflow-hidden",
        variant === "light" && "bg-white text-slate-900",
        variant === "surface" && "bg-surface text-slate-900",
        variant === "dark" && "bg-navy text-white",
        grid && variant === "dark" && "solar-grid-dark",
        grid && variant !== "dark" && "solar-grid-light",
        className
      )}
      {...props}
    >
      <div className={cn("mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10", containerClassName)}>
        {children}
      </div>
    </section>
  );
}

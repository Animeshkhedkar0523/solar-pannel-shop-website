import Link from "next/link";
import { cn } from "@/lib/utils";

interface LogoProps {
  theme?: "light" | "dark";
  className?: string;
}

export function Logo({ theme = "dark", className }: LogoProps) {
  return (
    <Link
      href="/"
      className={cn("inline-flex items-center gap-2.5 group focus:outline-none", className)}
      aria-label="Razorblink Technology — Home"
    >
      {/* Crisp geometric sun + blink ray emblem */}
      <span className="relative flex h-9 w-9 items-center justify-center rounded-xl amber-gradient shadow-md transition-transform duration-200 group-hover:scale-105">
        <svg
          viewBox="0 0 24 24"
          className="h-5 w-5 text-navy"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="4.2" fill="#0B1426" stroke="none" />
          <path d="M12 2.5v2.4M12 19.1v2.4M4.9 4.9l1.7 1.7M17.4 17.4l1.7 1.7M2.5 12h2.4M19.1 12h2.4M4.9 19.1l1.7-1.7M17.4 6.6l1.7-1.7" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-heading text-lg font-extrabold tracking-tight",
            theme === "dark" ? "text-white" : "text-navy"
          )}
        >
          Razor<span className="amber-text-gradient">blink</span>
        </span>
        <span
          className={cn(
            "text-[10px] font-semibold uppercase tracking-[0.2em] mt-0.5",
            theme === "dark" ? "text-slate-300" : "text-slate-500"
          )}
        >
          Technology
        </span>
      </span>
    </Link>
  );
}

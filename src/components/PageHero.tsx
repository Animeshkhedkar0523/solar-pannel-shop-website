import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { BreadcrumbJsonLd } from "@/components/BreadcrumbJsonLd";

interface PageHeroProps {
  badge?: string;
  title: string;
  description: string;
  breadcrumbs?: { label: string; href?: string }[];
}

export function PageHero({
  badge,
  title,
  description,
  breadcrumbs,
}: PageHeroProps) {
  return (
    <section className="relative bg-navy text-white solar-grid-dark pt-28 pb-14 md:pt-32 md:pb-20 overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-amber/15 blur-[90px]"
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        {breadcrumbs && breadcrumbs.length > 0 ? (
          <>
            <BreadcrumbJsonLd items={breadcrumbs} />
            <nav
            aria-label="Breadcrumb"
            className="mb-5 flex flex-wrap items-center gap-1.5 text-xs text-slate-300"
          >
            <Link href="/" className="hover:text-amber transition-colors">
              Home
            </Link>
            {breadcrumbs.map((crumb, i) => (
              <span key={i} className="inline-flex items-center gap-1.5">
                <ChevronRight className="h-3.5 w-3.5 text-slate-500" />
                {crumb.href ? (
                  <Link
                    href={crumb.href}
                    className="hover:text-amber transition-colors"
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-amber font-medium">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>
          </>
        ) : null}

        {badge ? (
          <Badge variant="dark" className="mb-4">
            {badge}
          </Badge>
        ) : null}

        <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.12] max-w-4xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-base sm:text-lg leading-relaxed text-slate-300">
          {description}
        </p>
      </div>
    </section>
  );
}

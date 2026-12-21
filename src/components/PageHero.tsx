import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { BreadcrumbJsonLd } from "@/components/BreadcrumbJsonLd";
import { PAGE_IMAGES } from "@/data/site";
import { cn } from "@/lib/utils";

interface PageHeroProps {
  badge?: string;
  title: string;
  description: string;
  image?: string;
  extraDark?: boolean;
  breadcrumbs?: { label: string; href?: string }[];
}

export function PageHero({
  badge,
  title,
  description,
  image = PAGE_IMAGES.home,
  extraDark = false,
  breadcrumbs,
}: PageHeroProps) {
  return (
    <section className="relative bg-navy text-white pt-36 pb-20 lg:pt-44 lg:pb-28 overflow-hidden">
      {/* Full-width Ken Burns photo background */}
      <div className="absolute inset-0 z-0" aria-hidden="true">
        <Image
          src={image}
          alt=""
          fill
          priority
          sizes="100vw"
          className={cn(
            "object-cover object-center rb-kenburns",
            extraDark ? "opacity-35" : "opacity-65"
          )}
        />
      </div>

      {/* Navy gradient readability overlays */}
      <div
        aria-hidden="true"
        className={cn(
          "absolute inset-0 z-[1]",
          extraDark
            ? "bg-gradient-to-r from-navy/95 via-navy/92 to-navy/85"
            : "bg-gradient-to-r from-navy/92 via-navy/80 to-navy/45"
        )}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[1] bg-gradient-to-t from-navy via-transparent to-navy/55"
      />
      <div aria-hidden="true" className="absolute inset-0 z-[2] rb-grid opacity-60" />

      {/* Subtle corner sun + rotating rays */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 -top-28 z-[2] h-80 w-80 sm:h-96 sm:w-96 flex items-center justify-center opacity-70"
      >
        <div className="rb-rays absolute inset-0" />
        <div className="rb-sun h-36 w-36" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        {breadcrumbs && breadcrumbs.length > 0 ? (
          <>
            <BreadcrumbJsonLd items={breadcrumbs} />
            <nav
              aria-label="Breadcrumb"
              className="rb-enter mb-5 flex flex-wrap items-center gap-1.5 text-xs text-slate-300"
              style={{ animationDelay: "40ms" }}
            >
              <Link href="/" className="hover:text-amber transition-colors rb-link-underline">
                Home
              </Link>
              {breadcrumbs.map((crumb, i) => (
                <span key={i} className="inline-flex items-center gap-1.5">
                  <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
                  {crumb.href ? (
                    <Link
                      href={crumb.href}
                      className="hover:text-amber transition-colors rb-link-underline"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-amber font-semibold">{crumb.label}</span>
                  )}
                </span>
              ))}
            </nav>
          </>
        ) : null}

        {badge ? (
          <div className="rb-enter mb-4" style={{ animationDelay: "100ms" }}>
            <Badge variant="dark" className="px-3.5 py-1 text-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-amber" />
              {badge}
            </Badge>
          </div>
        ) : null}

        <h1
          className="rb-enter font-heading text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08] max-w-4xl"
          style={{ animationDelay: "160ms" }}
        >
          {title}
        </h1>

        <div
          aria-hidden="true"
          className="rb-enter mt-5 h-1.5 w-20 rounded-full amber-gradient"
          style={{ animationDelay: "220ms" }}
        />

        <p
          className="rb-enter mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-slate-200"
          style={{ animationDelay: "260ms" }}
        >
          {description}
        </p>
      </div>
    </section>
  );
}

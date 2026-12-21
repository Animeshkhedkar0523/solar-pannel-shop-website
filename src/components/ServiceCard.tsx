import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BatteryCharging,
  Factory,
  Home,
  Layers,
  Wrench,
  Zap,
} from "lucide-react";
import type { ServiceItem } from "@/data/site";

const ICON_MAP = {
  Home,
  Factory,
  Zap,
  BatteryCharging,
  Layers,
  Wrench,
} as const;

interface ServiceCardProps {
  service: ServiceItem;
}

export function ServiceCard({ service }: ServiceCardProps) {
  const Icon = ICON_MAP[service.icon];

  return (
    <Link
      href={`/services/${service.slug}`}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm rb-card"
    >
      {/* Top photo with zoom on hover */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-navy">
        <Image
          src={service.image}
          alt={service.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-navy/10 to-transparent" />
        <span className="absolute top-3 left-3 rounded-full bg-navy/75 backdrop-blur-md px-3 py-1 text-[11px] font-semibold text-amber border border-white/15">
          {service.heroBadge}
        </span>
      </div>

      {/* Overlapping gradient icon badge */}
      <div className="relative flex flex-1 flex-col p-6 pt-8">
        <div className="absolute -top-6 left-6 flex h-12 w-12 items-center justify-center rounded-full amber-gradient text-navy shadow-lg ring-4 ring-white transition-transform duration-300 group-hover:scale-110">
          <Icon className="h-5 w-5" />
        </div>

        <h3 className="font-heading text-xl font-bold text-navy group-hover:text-orange transition-colors">
          {service.title}
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-slate-600 flex-1">
          {service.description}
        </p>

        <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-navy group-hover:text-orange transition-colors">
          <span className="rb-link-underline">Learn more</span>
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1.5" />
        </div>
      </div>
    </Link>
  );
}

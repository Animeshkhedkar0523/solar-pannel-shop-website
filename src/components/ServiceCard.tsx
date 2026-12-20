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
      className="group relative flex h-full flex-col rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-amber/60 hover:shadow-xl"
    >
      <div className="mb-5 flex items-center justify-between">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-navy text-amber shadow-sm transition-transform duration-300 group-hover:scale-105 group-hover:amber-gradient group-hover:text-navy">
          <Icon className="h-6 w-6" />
        </div>
        <span className="rounded-full bg-surface px-3 py-1 text-[11px] font-semibold text-slate-600 border border-slate-200/80">
          {service.heroBadge}
        </span>
      </div>

      <h3 className="font-heading text-xl font-bold text-navy group-hover:text-orange transition-colors">
        {service.title}
      </h3>
      <p className="mt-2.5 text-sm leading-relaxed text-slate-600 flex-1">
        {service.description}
      </p>

      <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-navy group-hover:text-orange transition-colors">
        <span>Learn more</span>
        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
      </div>
    </Link>
  );
}

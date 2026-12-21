"use client";

import * as React from "react";
import Image from "next/image";
import { MapPin, Zap, Maximize2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/Reveal";
import { PROJECTS, type ProjectItem } from "@/data/site";
import { cn } from "@/lib/utils";

const CATEGORIES = ["All", "Residential", "Commercial", "Off-Grid"] as const;
type CategoryFilter = (typeof CATEGORIES)[number];

interface GalleryProps {
  showFilters?: boolean;
  limit?: number;
  masonry?: boolean;
}

export function Gallery({
  showFilters = true,
  limit,
  masonry = false,
}: GalleryProps) {
  const [filter, setFilter] = React.useState<CategoryFilter>("All");
  const [selected, setSelected] = React.useState<ProjectItem | null>(null);

  const items = React.useMemo(() => {
    const filtered =
      filter === "All"
        ? PROJECTS
        : PROJECTS.filter((p) => p.category === filter);
    return typeof limit === "number" ? filtered.slice(0, limit) : filtered;
  }, [filter, limit]);

  return (
    <div>
      {showFilters ? (
        <div className="mb-8 flex flex-wrap items-center justify-center gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={cn(
                "rounded-full px-5 py-2 text-sm font-semibold transition-all cursor-pointer",
                filter === cat
                  ? "bg-navy text-white shadow-md"
                  : "bg-white text-slate-600 border border-slate-200 hover:border-amber hover:text-navy"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      ) : null}

      <div
        className={cn(
          masonry
            ? "columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5"
            : "grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        )}
      >
        {items.map((project, idx) => (
          <Reveal
            key={project.id}
            delay={(idx % 3) * 90}
            className={cn(masonry && "break-inside-avoid")}
          >
            <button
              type="button"
              onClick={() => setSelected(project)}
              className="group relative block w-full overflow-hidden rounded-2xl border border-slate-200 bg-white text-left shadow-sm rb-card cursor-pointer"
            >
              <div
                className={cn(
                  "relative w-full overflow-hidden bg-slate-100",
                  masonry
                    ? idx % 3 === 0
                      ? "aspect-[4/5]"
                      : idx % 2 === 0
                      ? "aspect-[4/3]"
                      : "aspect-square"
                    : "aspect-[4/3]"
                )}
              >
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/92 via-navy/25 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="absolute top-3 left-3 flex items-center gap-2">
                  <Badge variant="dark" className="text-[11px]">
                    {project.category}
                  </Badge>
                </div>

                <div className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                  <Maximize2 className="h-4 w-4" />
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-4 text-white translate-y-1 group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="font-heading text-base font-bold leading-snug">
                    {project.title}
                  </h3>
                  <div className="mt-1.5 flex flex-wrap items-center gap-3 text-xs text-slate-200">
                    <span className="inline-flex items-center gap-1">
                      <Zap className="h-3.5 w-3.5 text-amber" />
                      {project.capacity}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-amber" />
                      {project.location}
                    </span>
                  </div>
                </div>
              </div>
            </button>
          </Reveal>
        ))}
      </div>

      {/* Lightbox Modal */}
      <Dialog open={Boolean(selected)} onOpenChange={(o) => !o && setSelected(null)}>
        <DialogContent className="max-w-3xl p-0 overflow-hidden">
          {selected ? (
            <div>
              <div className="relative aspect-[16/10] w-full bg-navy">
                <Image
                  src={selected.image}
                  alt={selected.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 768px"
                  className="object-cover"
                />
              </div>
              <div className="p-6 space-y-4">
                <DialogHeader>
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <Badge>{selected.category}</Badge>
                    <Badge variant="slate">{selected.systemType}</Badge>
                    <span className="text-xs text-slate-500">{selected.year}</span>
                  </div>
                  <DialogTitle>{selected.title}</DialogTitle>
                  <DialogDescription>{selected.summary}</DialogDescription>
                </DialogHeader>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
                  <div className="rounded-xl bg-surface p-3 border border-slate-200">
                    <p className="text-[11px] uppercase tracking-wider text-slate-500">
                      Capacity
                    </p>
                    <p className="font-heading text-sm font-bold text-navy mt-0.5">
                      {selected.capacity}
                    </p>
                  </div>
                  <div className="rounded-xl bg-surface p-3 border border-slate-200">
                    <p className="text-[11px] uppercase tracking-wider text-slate-500">
                      Location
                    </p>
                    <p className="font-heading text-sm font-bold text-navy mt-0.5">
                      {selected.location}
                    </p>
                  </div>
                  <div className="rounded-xl bg-surface p-3 border border-slate-200 col-span-2 sm:col-span-1">
                    <p className="text-[11px] uppercase tracking-wider text-slate-500">
                      System Type
                    </p>
                    <p className="font-heading text-sm font-bold text-navy mt-0.5">
                      {selected.systemType}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ) : null}
        </DialogContent>
      </Dialog>
    </div>
  );
}

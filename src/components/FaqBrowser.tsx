"use client";

import * as React from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { FAQS } from "@/data/site";
import { cn } from "@/lib/utils";

const CATS = ["All", "General", "Subsidy", "Technical", "Maintenance"] as const;

export function FaqBrowser() {
  const [cat, setCat] = React.useState<(typeof CATS)[number]>("All");
  const [query, setQuery] = React.useState("");

  const filtered = React.useMemo(() => {
    return FAQS.filter((item) => {
      const matchCat = cat === "All" || item.category === cat;
      const q = query.trim().toLowerCase();
      const matchQuery =
        !q ||
        item.q.toLowerCase().includes(q) ||
        item.a.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [cat, query]);

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="relative">
        <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <Input
          placeholder="Search solar questions (e.g. subsidy, hybrid, cleaning)..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="pl-10 h-12 rounded-2xl bg-white"
        />
      </div>

      <div className="flex flex-wrap gap-2">
        {CATS.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCat(c)}
            className={cn(
              "rounded-full px-4 py-1.5 text-xs font-semibold transition-all cursor-pointer",
              cat === c
                ? "bg-navy text-white"
                : "bg-white border border-slate-200 text-slate-600 hover:border-amber"
            )}
          >
            {c}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
          No matching questions found. Try another keyword or chat with us on WhatsApp.
        </div>
      ) : (
        <Accordion type="single" collapsible className="space-y-3">
          {filtered.map((item) => (
            <AccordionItem key={item.id} value={item.id}>
              <AccordionTrigger>
                <span className="flex flex-col items-start gap-1 text-left">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-orange">
                    {item.category}
                  </span>
                  <span>{item.q}</span>
                </span>
              </AccordionTrigger>
              <AccordionContent>{item.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      )}
    </div>
  );
}

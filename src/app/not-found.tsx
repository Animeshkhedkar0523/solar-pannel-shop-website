import Link from "next/link";
import { ArrowLeft, CalendarCheck, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="min-h-[82vh] flex items-center justify-center bg-navy text-white solar-grid-dark px-4 pt-24 pb-16">
      <div className="max-w-lg text-center space-y-6">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl amber-gradient text-navy shadow-xl">
          <Sun className="h-8 w-8" />
        </div>
        <p className="font-heading text-6xl sm:text-7xl font-extrabold amber-text-gradient">
          404
        </p>
        <h1 className="font-heading text-2xl sm:text-3xl font-bold">
          Looks like this page is in the shade
        </h1>
        <p className="text-slate-300 text-sm sm:text-base">
          The link you followed may have moved or no longer exists. Head back to
          our homepage or book your free solar site visit in Lucknow.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <Button asChild size="lg" className="w-full sm:w-auto">
            <Link href="/book">
              <CalendarCheck className="h-4 w-4" />
              Book Free Site Visit
            </Link>
          </Button>
          <Button asChild variant="outlineDark" size="lg" className="w-full sm:w-auto">
            <Link href="/">
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

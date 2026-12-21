import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, CalendarCheck, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PAGE_IMAGES } from "@/data/site";

export default function NotFound() {
  return (
    <section className="relative min-h-[88vh] flex items-center justify-center bg-navy text-white px-4 pt-28 pb-20 overflow-hidden">
      <div className="absolute inset-0 z-0" aria-hidden="true">
        <Image
          src={PAGE_IMAGES.notFound}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-35 rb-kenburns"
        />
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[1] bg-gradient-to-b from-navy/90 via-navy/85 to-navy/95"
      />
      <div aria-hidden="true" className="absolute inset-0 z-[2] rb-grid opacity-55" />

      <div className="relative z-10 max-w-lg text-center space-y-6 rounded-3xl rb-glass p-8 sm:p-10">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full amber-gradient text-navy shadow-xl rb-sun-icon">
          <Sun className="h-8 w-8" />
        </div>
        <p className="font-heading text-6xl sm:text-7xl font-extrabold rb-gradient-text">
          404
        </p>
        <h1 className="font-heading text-2xl sm:text-3xl font-bold">
          Lost in the sunshine?
        </h1>
        <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
          The page you&apos;re looking for may have moved or no longer exists.
          Head back home or book your free rooftop solar site visit in Lucknow.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <Button asChild size="lg" className="w-full sm:w-auto rounded-full amber-glow">
            <Link href="/book">
              <CalendarCheck className="h-4 w-4" />
              Book a Site Visit
            </Link>
          </Button>
          <Button asChild variant="outlineDark" size="lg" className="w-full sm:w-auto rounded-full">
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

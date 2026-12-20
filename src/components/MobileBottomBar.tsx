"use client";

import { usePathname } from "next/navigation";
import { CalendarCheck, Phone } from "lucide-react";
import { useBookingModal } from "@/components/BookingModalProvider";
import { WhatsAppIcon } from "@/components/WhatsAppFloat";
import { SITE, buildWhatsAppUrl } from "@/data/site";

export function MobileBottomBar() {
  const pathname = usePathname();
  const { openModal } = useBookingModal();

  if (pathname.startsWith("/admin")) return null;

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-30 md:hidden border-t border-slate-200 bg-white/95 backdrop-blur-md shadow-[0_-4px_20px_rgba(11,20,38,0.08)]"
      role="navigation"
      aria-label="Quick contact actions"
    >
      <div className="grid grid-cols-3 divide-x divide-slate-200">
        <a
          href={SITE.primaryPhone.href}
          className="flex items-center justify-center gap-1.5 py-3 text-xs font-semibold text-navy hover:bg-slate-50 active:bg-slate-100"
        >
          <Phone className="h-4 w-4 text-orange" />
          Call
        </a>
        <a
          href={buildWhatsAppUrl(
            "Hi Razorblink Technology, I would like information on rooftop solar in Lucknow."
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 py-3 text-xs font-semibold text-[#128C7E] hover:bg-emerald-50 active:bg-emerald-100"
        >
          <WhatsAppIcon className="h-4 w-4 text-whatsapp" />
          WhatsApp
        </a>
        <button
          type="button"
          onClick={() => openModal()}
          className="flex items-center justify-center gap-1.5 py-3 text-xs font-bold amber-gradient text-navy active:brightness-95 cursor-pointer"
        >
          <CalendarCheck className="h-4 w-4" />
          Book Visit
        </button>
      </div>
    </div>
  );
}

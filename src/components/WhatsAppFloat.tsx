"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Send, X } from "lucide-react";
import { SITE, buildWhatsAppUrl } from "@/data/site";

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.47 0 .11 5.36.11 11.95c0 2.11.55 4.17 1.6 5.99L0 24l6.23-1.63a11.9 11.9 0 0 0 5.83 1.49h.01c6.59 0 11.95-5.36 11.95-11.95 0-3.19-1.24-6.19-3.5-8.43Zm-8.46 18.36h-.01a9.89 9.89 0 0 1-5.04-1.38l-.36-.21-3.7.97.99-3.61-.24-.37a9.9 9.9 0 0 1-1.52-5.29c0-5.46 4.44-9.9 9.91-9.9 2.65 0 5.13 1.03 7 2.91a9.83 9.83 0 0 1 2.9 7c0 5.46-4.44 9.88-9.93 9.88Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.21 5.08 4.5.71.31 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z" />
    </svg>
  );
}

export function WhatsAppFloat() {
  const pathname = usePathname();
  const [open, setOpen] = React.useState(false);

  if (pathname.startsWith("/admin")) return null;

  return (
    <div className="fixed bottom-20 md:bottom-6 right-4 sm:right-6 z-40 flex flex-col items-end gap-3">
      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-label="WhatsApp quick chat"
            className="w-[calc(100vw-2rem)] max-w-[330px] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between bg-[#075E54] px-4 py-3 text-white">
              <div className="flex items-center gap-3">
                <div className="relative flex h-10 w-10 items-center justify-center rounded-full amber-gradient text-navy font-heading font-extrabold text-sm">
                  RB
                  <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-whatsapp ring-2 ring-[#075E54]" />
                </div>
                <div>
                  <p className="font-heading text-sm font-bold leading-tight">
                    {SITE.name}
                  </p>
                  <p className="text-[11px] text-emerald-100">
                    typically replies within minutes
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close WhatsApp popup"
                className="rounded-lg p-1.5 text-white/80 hover:bg-white/10 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="bg-[#ECE5DD] p-4 space-y-3">
              <div className="rounded-2xl rounded-tl-sm bg-white p-3 text-sm text-slate-800 shadow-sm max-w-[92%]">
                <p>
                  Hello! Looking for rooftop solar in Lucknow? Tap a quick option
                  below to chat with us directly on WhatsApp.
                </p>
                <p className="mt-1 text-right text-[10px] text-slate-400">
                  Gomti Nagar Support Team
                </p>
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                {SITE.whatsappQuickReplies.map((reply) => (
                  <a
                    key={reply.label}
                    href={buildWhatsAppUrl(reply.message)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#25D366]/50 bg-white px-3 py-1.5 text-xs font-semibold text-[#075E54] shadow-sm transition-all hover:bg-[#25D366] hover:text-white"
                  >
                    {reply.label}
                  </a>
                ))}
              </div>
            </div>

            {/* Footer CTA */}
            <div className="bg-white p-3 border-t border-slate-100">
              <a
                href={buildWhatsAppUrl(
                  "Hi Razorblink Technology, I would like to talk about a solar system."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-whatsapp py-2.5 text-sm font-semibold text-white transition-all hover:brightness-95"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Start WhatsApp Chat
                <Send className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Trigger button with tooltip and pulse ring */}
      <div className="group relative flex items-center">
        {!open ? (
          <span className="pointer-events-none mr-3 hidden sm:inline-flex rounded-full bg-navy px-3 py-1.5 text-xs font-semibold text-white opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100">
            Chat with us
          </span>
        ) : null}
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label={open ? "Close WhatsApp chat" : "Chat with us on WhatsApp"}
          className="relative flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-white shadow-xl transition-transform duration-200 hover:scale-105 active:scale-95 cursor-pointer"
        >
          {!open ? (
            <span className="pointer-events-none absolute inset-0 rounded-full bg-whatsapp animate-pulse-ring" />
          ) : null}
          {open ? (
            <X className="h-6 w-6 relative z-10" />
          ) : (
            <WhatsAppIcon className="h-7 w-7 relative z-10" />
          )}
        </button>
      </div>
    </div>
  );
}

export { WhatsAppIcon };

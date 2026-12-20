"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarCheck, Menu, Phone, X } from "lucide-react";
import { Logo } from "@/components/Logo";
import { Button } from "@/components/ui/button";
import { useBookingModal } from "@/components/BookingModalProvider";
import { SITE } from "@/data/site";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const { openModal } = useBookingModal();

  const isAdmin = pathname.startsWith("/admin");
  const isHome = pathname === "/";

  React.useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  if (isAdmin) return null;

  const useDarkChrome = isHome && !scrolled;

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-40 transition-all duration-300",
          useDarkChrome
            ? "bg-navy/35 backdrop-blur-md border-b border-white/10"
            : "bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-sm"
        )}
      >
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Logo theme={useDarkChrome ? "dark" : "light"} />

          {/* Desktop Navigation */}
          <nav
            className="hidden lg:flex items-center gap-1"
            aria-label="Primary navigation"
          >
            {SITE.navLinks.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "rounded-lg px-3.5 py-2 text-sm font-medium transition-colors",
                    useDarkChrome
                      ? active
                        ? "text-amber bg-white/10"
                        : "text-slate-200 hover:text-white hover:bg-white/10"
                      : active
                      ? "text-orange bg-amber/10"
                      : "text-slate-700 hover:text-navy hover:bg-slate-100"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-2.5">
            <a
              href={SITE.primaryPhone.href}
              aria-label={`Call ${SITE.primaryPhone.display}`}
              title={`Call ${SITE.primaryPhone.display}`}
              className={cn(
                "flex h-10 w-10 items-center justify-center rounded-xl border transition-colors",
                useDarkChrome
                  ? "border-white/20 text-white hover:bg-white/10"
                  : "border-slate-200 text-navy hover:bg-slate-100"
              )}
            >
              <Phone className="h-4 w-4" />
            </a>
            <Button
              size="sm"
              onClick={() => openModal()}
              className="h-10 px-4 text-sm font-semibold rounded-xl"
            >
              <CalendarCheck className="h-4 w-4" />
              Book Free Site Visit
            </Button>
          </div>

          {/* Mobile Actions */}
          <div className="flex lg:hidden items-center gap-2">
            <a
              href={SITE.primaryPhone.href}
              aria-label={`Call ${SITE.primaryPhone.display}`}
              className={cn(
                "flex h-9 w-9 items-center justify-center rounded-xl border transition-colors",
                useDarkChrome
                  ? "border-white/25 text-white bg-white/5"
                  : "border-slate-200 text-navy bg-white"
              )}
            >
              <Phone className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className={cn(
                "flex h-9 w-9 items-center justify-center rounded-xl border transition-colors cursor-pointer",
                useDarkChrome
                  ? "border-white/25 text-white bg-white/5"
                  : "border-slate-200 text-navy bg-white"
              )}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-in Menu */}
      <AnimatePresence>
        {mobileOpen ? (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="absolute inset-0 bg-navy/70 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 300 }}
              className="absolute right-0 top-0 bottom-0 flex w-[82%] max-w-sm flex-col bg-navy text-white shadow-2xl border-l border-white/10"
              aria-label="Mobile menu"
            >
              <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
                <Logo theme="dark" />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 text-slate-200 hover:bg-white/10 cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav className="flex-1 overflow-y-auto px-4 py-5 space-y-1">
                {SITE.navLinks.map((link) => {
                  const active =
                    link.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(link.href);
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={cn(
                        "flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors",
                        active
                          ? "bg-amber/15 text-amber border border-amber/30"
                          : "text-slate-200 hover:bg-white/8 hover:text-white"
                      )}
                    >
                      {link.label}
                    </Link>
                  );
                })}
                <Link
                  href="/faq"
                  className="flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium text-slate-200 hover:bg-white/8 hover:text-white"
                >
                  FAQs
                </Link>
              </nav>

              <div className="border-t border-white/10 p-4 space-y-3">
                <Button
                  className="w-full h-12"
                  onClick={() => {
                    setMobileOpen(false);
                    openModal();
                  }}
                >
                  <CalendarCheck className="h-4 w-4" />
                  Book Free Site Visit
                </Button>
                <div className="grid grid-cols-2 gap-2 text-xs text-slate-300">
                  {SITE.phones.map((p) => (
                    <a
                      key={p.href}
                      href={p.href}
                      className="flex items-center justify-center gap-1.5 rounded-xl border border-white/15 py-2.5 hover:bg-white/10"
                    >
                      <Phone className="h-3.5 w-3.5 text-amber" />
                      {p.display.replace("+91 ", "")}
                    </a>
                  ))}
                </div>
              </div>
            </motion.aside>
          </div>
        ) : null}
      </AnimatePresence>
    </>
  );
}

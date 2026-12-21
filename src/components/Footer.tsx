"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Instagram,
  Mail,
  MapPin,
  Phone,
  Facebook,
  Youtube,
  Linkedin,
  ExternalLink,
} from "lucide-react";
import { Logo } from "@/components/Logo";
import { SERVICES, SITE, buildWhatsAppUrl } from "@/data/site";

export function Footer() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;

  return (
    <footer className="relative bg-navy text-slate-300 solar-grid-dark pb-20 md:pb-0 overflow-hidden">
      {/* Amber -> Orange gradient top border */}
      <div aria-hidden="true" className="h-1 w-full amber-gradient" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-28 top-10 h-64 w-64 rounded-full bg-amber/10 blur-[100px]" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Logo theme="dark" />
            <p className="text-sm leading-relaxed text-slate-300 max-w-sm">
              {SITE.tagline} Rooftop solar EPC for homes, offices, and industries
              across Lucknow — from free site visit to net metering and long-term
              support.
            </p>
            <div className="flex items-center gap-2.5 pt-1">
              <a
                href={SITE.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/8 text-white border border-white/10 transition-colors hover:bg-amber hover:text-navy"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={SITE.social.facebook}
                aria-label="Facebook (placeholder)"
                title="Facebook URL placeholder"
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 text-slate-400 border border-white/10 transition-colors hover:bg-white/15 hover:text-white"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href={SITE.social.youtube}
                aria-label="YouTube (placeholder)"
                title="YouTube URL placeholder"
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 text-slate-400 border border-white/10 transition-colors hover:bg-white/15 hover:text-white"
              >
                <Youtube className="h-4 w-4" />
              </a>
              <a
                href={SITE.social.linkedin}
                aria-label="LinkedIn (placeholder)"
                title="LinkedIn URL placeholder"
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 text-slate-400 border border-white/10 transition-colors hover:bg-white/15 hover:text-white"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: "Home", href: "/" },
                { label: "About Us", href: "/about" },
                { label: "Products", href: "/products" },
                { label: "Projects", href: "/projects" },
                { label: "Subsidy & Savings", href: "/subsidy" },
                { label: "Book Site Visit", href: "/book" },
                { label: "FAQs", href: "/faq" },
                { label: "Contact", href: "/contact" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="hover:text-amber transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {SERVICES.map((svc) => (
                <li key={svc.slug}>
                  <Link
                    href={`/services/${svc.slug}`}
                    className="hover:text-amber transition-colors"
                  >
                    {svc.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact + Map */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-white">
              Visit & Contact
            </h3>
            <div className="space-y-2.5 text-sm">
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-amber mt-0.5" />
                <span>{SITE.address}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-amber mt-0.5" />
                <div className="flex flex-col gap-0.5">
                  {SITE.phones.map((phone) => (
                    <a
                      key={phone.href}
                      href={phone.href}
                      className="hover:text-amber transition-colors"
                    >
                      {phone.display}
                    </a>
                  ))}
                  <a
                    href={buildWhatsAppUrl("Hi Razorblink Technology, I have a solar enquiry.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-whatsapp hover:underline text-xs mt-0.5"
                  >
                    WhatsApp: {SITE.whatsappDisplay}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-amber mt-0.5" />
                <a
                  href={`mailto:${SITE.email}`}
                  className="hover:text-amber transition-colors break-all"
                >
                  {SITE.email}
                </a>
              </div>
            </div>

            <div className="overflow-hidden rounded-xl border border-white/15 bg-navy-elevated">
              <iframe
                title="Razorblink Technology Gomti Nagar Lucknow location map"
                src={SITE.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-32 w-full border-0 grayscale contrast-125 opacity-90 hover:grayscale-0 hover:opacity-100 transition-all"
              />
              <a
                href={SITE.mapLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between px-3 py-1.5 text-[11px] font-medium text-slate-300 hover:text-amber bg-white/5"
              >
                <span>Gomti Nagar, Lucknow</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/privacy-policy" className="hover:text-amber transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-amber transition-colors">
              Terms & Conditions
            </Link>
            <Link href="/admin/bookings" className="hover:text-slate-200 transition-colors">
              Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

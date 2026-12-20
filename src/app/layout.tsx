import type { Metadata } from "next";
import { DM_Sans, Sora } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { ScrollToTop } from "@/components/ScrollToTop";
import { MobileBottomBar } from "@/components/MobileBottomBar";
import { Providers } from "@/components/Providers";
import { SITE } from "@/data/site";
import "./globals.css";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://razorblink-technology.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${SITE.name} — Rooftop Solar Panel Installation in Lucknow`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  keywords: [
    "solar panel installation in Lucknow",
    "rooftop solar Lucknow",
    "solar subsidy Lucknow",
    "PM Surya Ghar Lucknow",
    "Razorblink Technology",
    "SolaX inverter Lucknow",
    "commercial solar EPC Lucknow",
    "hybrid solar system Lucknow",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: SITE.name,
    title: `${SITE.name} — Reliable Solar Power for Lucknow`,
    description: SITE.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} — Rooftop Solar in Lucknow`,
    description: SITE.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    additionalType: "https://schema.org/EnergyService",
    name: SITE.name,
    description: SITE.description,
    url: siteUrl,
    telephone: SITE.phones.map((p) => p.display),
    email: SITE.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "3/144, Vidhayak Puram, Patrakar Puram, Gomti Nagar",
      addressLocality: "Lucknow",
      addressRegion: "Uttar Pradesh",
      addressCountry: "IN",
    },
    areaServed: "Lucknow, Uttar Pradesh",
    sameAs: [SITE.social.instagram],
  };

  return (
    <html lang="en" className={`${sora.variable} ${dmSans.variable}`}>
      <body className="min-h-screen flex flex-col bg-white text-slate-900 antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Providers>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <ScrollToTop />
          <WhatsAppFloat />
          <MobileBottomBar />
        </Providers>
      </body>
    </html>
  );
}

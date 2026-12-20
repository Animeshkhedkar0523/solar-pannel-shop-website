# Razorblink Technology — Next.js Solar Website

A modern, multi-page rooftop solar website built for **Razorblink Technology** (Gomti Nagar, Lucknow, Uttar Pradesh) using Next.js App Router, TypeScript, Tailwind CSS v4, Radix UI primitives, Framer Motion, React Hook Form + Zod, and Firebase Firestore (with automatic `localStorage` demo fallback).

---

## 1. Quick Start

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 2. Environment Variables (`.env.local`)

See `.env.example` for all supported variables:

| Variable | Required | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Yes | Canonical URL used in `sitemap.xml`, `robots.txt`, and Open Graph metadata |
| `ADMIN_PASSWORD` | Yes | Password protecting `/admin/bookings` (defaults to `razorblink-demo-2026` if unset — **change before production!**) |
| `NEXT_PUBLIC_FIREBASE_*` | Optional | Cloud Firestore config. When left blank, bookings automatically fall back to browser `localStorage` so the demo works out of the box |

---

## 3. Enabling Firebase Firestore

1. Create a Firebase project at [console.firebase.google.com](https://console.firebase.google.com).
2. Enable **Cloud Firestore**.
3. Copy your Web App config values into `.env.local`:
   - `NEXT_PUBLIC_FIREBASE_API_KEY`
   - `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`
   - `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
   - `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`
   - `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`
   - `NEXT_PUBLIC_FIREBASE_APP_ID`
4. Restart the dev server (or redeploy on Vercel). All booking reads, writes, slot collision checks, and admin status updates go through **`src/lib/bookings.ts`**.

> **Note:** Configure appropriate Firestore security rules before going live in production.

---

## 4. Editing Content, Placeholders & Photos

Every editable detail lives in **one file**:

- **`src/data/site.ts`**
  - Business contacts, Gomti Nagar address, phones, email, social links
  - Centralized `IMAGES` map (`/images/*.jpg`) — replace these files inside `public/images/` or point URLs to the client's real Instagram/photography assets
  - Placeholder statistics (`STATS`), testimonials (`TESTIMONIALS`), projects (`PROJECTS`), products (`PRODUCTS`), FAQs (`FAQS`), team/certifications/timeline (`ABOUT_DATA`)
  - PM Surya Ghar subsidy tiers (`SUBSIDY_DATA`) — all amounts are marked as placeholders ("verify current rates")
  - Solar savings calculator formulas (`CALCULATOR_CONFIG`)

---

## 5. Booking System & Admin Dashboard

- **Customer flow:** `/book` (also opens as a modal from any "Book Free Site Visit" button, and supports pre-selecting a service via query param like `/book?service=hybrid`).
  - 5 steps: Service → Property Details → Date & Time (next 30 days, Sundays disabled, booked slots disabled) → Contact (10-digit Indian phone validation) → Review & Confirm.
  - Generates booking reference IDs (`RB-2026-0001`), `.ics` calendar download, and a pre-filled WhatsApp confirmation link (`https://wa.me/919454600973?text=...`).
- **Admin view:** `/admin/bookings` (`noindex`)
  - Protected via server-verified HttpOnly session cookie against `ADMIN_PASSWORD`.
  - Filter by status, date, or search query; change status (`pending`, `confirmed`, `completed`, `cancelled`); one-click WhatsApp customer confirmation; export filtered bookings to CSV.

---

## 6. SEO, Performance & Security

- Structured JSON-LD markup: `LocalBusiness`, `BreadcrumbList` across subpages, and `FAQPage` on `/faq`.
- Dynamic `sitemap.xml`, `robots.txt`, generated app icon, and Open Graph preview image.
- `vercel.json` configures baseline security headers (`nosniff`, `SAMEORIGIN`, `strict-origin-when-cross-origin`) and long-lived immutable caching for `/images/*`.

---

## 7. Deploying to Vercel

1. Repository: `https://github.com/Animeshkhedkar0523/solar-pannel-shop-website`
2. Import the project in [Vercel](https://vercel.com/new).
3. Add the environment variables from `.env.example` (set a strong `ADMIN_PASSWORD` and your real `NEXT_PUBLIC_SITE_URL`).
4. Click **Deploy**.

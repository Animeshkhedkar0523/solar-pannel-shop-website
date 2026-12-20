"use client";

import { useSearchParams } from "next/navigation";
import { BookingWizard } from "@/components/BookingWizard";
import { SERVICES_BY_SLUG, type ServiceSlug } from "@/data/site";

export function BookPageWizard() {
  const searchParams = useSearchParams();
  const raw = searchParams.get("service");
  const validService =
    raw && raw in SERVICES_BY_SLUG ? (raw as ServiceSlug) : undefined;

  return <BookingWizard defaultService={validService} />;
}

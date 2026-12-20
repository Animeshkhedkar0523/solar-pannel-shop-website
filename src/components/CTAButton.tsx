"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, CalendarCheck } from "lucide-react";
import { Button, type ButtonProps } from "@/components/ui/button";
import { useBookingModal } from "@/components/BookingModalProvider";
import type { ServiceSlug } from "@/data/site";

interface CTAButtonProps extends ButtonProps {
  href?: string;
  openBooking?: boolean;
  defaultService?: ServiceSlug;
  showArrow?: boolean;
  showCalendar?: boolean;
  external?: boolean;
}

export function CTAButton({
  href,
  openBooking = false,
  defaultService,
  showArrow = false,
  showCalendar = false,
  external = false,
  children,
  onClick,
  ...props
}: CTAButtonProps) {
  const { openModal } = useBookingModal();

  if (openBooking) {
    return (
      <Button
        onClick={(e) => {
          onClick?.(e);
          openModal(defaultService);
        }}
        {...props}
      >
        {showCalendar ? <CalendarCheck className="h-4 w-4 shrink-0" /> : null}
        {children}
        {showArrow ? <ArrowRight className="h-4 w-4 shrink-0" /> : null}
      </Button>
    );
  }

  if (href) {
    return (
      <Button asChild {...props}>
        {external ? (
          <a href={href} target="_blank" rel="noopener noreferrer">
            {showCalendar ? <CalendarCheck className="h-4 w-4 shrink-0" /> : null}
            {children}
            {showArrow ? <ArrowRight className="h-4 w-4 shrink-0" /> : null}
          </a>
        ) : (
          <Link href={href}>
            {showCalendar ? <CalendarCheck className="h-4 w-4 shrink-0" /> : null}
            {children}
            {showArrow ? <ArrowRight className="h-4 w-4 shrink-0" /> : null}
          </Link>
        )}
      </Button>
    );
  }

  return (
    <Button onClick={onClick} {...props}>
      {showCalendar ? <CalendarCheck className="h-4 w-4 shrink-0" /> : null}
      {children}
      {showArrow ? <ArrowRight className="h-4 w-4 shrink-0" /> : null}
    </Button>
  );
}

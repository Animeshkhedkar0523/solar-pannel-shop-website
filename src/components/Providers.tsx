"use client";

import * as React from "react";
import { MotionConfig } from "framer-motion";
import { Toaster } from "sonner";
import { BookingModalProvider } from "@/components/BookingModalProvider";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <BookingModalProvider>
        {children}
        <Toaster
          position="top-right"
          richColors
          closeButton
          toastOptions={{
            className: "font-sans",
          }}
        />
      </BookingModalProvider>
    </MotionConfig>
  );
}

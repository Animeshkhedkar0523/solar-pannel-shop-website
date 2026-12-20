"use client";

import * as React from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { BookingWizard } from "@/components/BookingWizard";
import type { ServiceSlug } from "@/data/site";

interface BookingModalContextValue {
  openModal: (service?: ServiceSlug) => void;
  closeModal: () => void;
}

const BookingModalContext = React.createContext<BookingModalContextValue>({
  openModal: () => {},
  closeModal: () => {},
});

export function useBookingModal() {
  return React.useContext(BookingModalContext);
}

export function BookingModalProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [open, setOpen] = React.useState(false);
  const [defaultService, setDefaultService] = React.useState<
    ServiceSlug | undefined
  >(undefined);

  const openModal = React.useCallback((service?: ServiceSlug) => {
    setDefaultService(service);
    setOpen(true);
  }, []);

  const closeModal = React.useCallback(() => {
    setOpen(false);
  }, []);

  return (
    <BookingModalContext.Provider value={{ openModal, closeModal }}>
      {children}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-4xl p-0 overflow-hidden border-slate-200">
          <div className="bg-navy px-6 py-5 text-white border-b border-white/10">
            <DialogHeader>
              <DialogTitle className="text-white text-xl sm:text-2xl">
                Book a Free Solar Site Visit
              </DialogTitle>
              <DialogDescription className="text-slate-300">
                Lucknow&apos;s quick 5-step booking. Pick your service, preferred slot, and get instant confirmation.
              </DialogDescription>
            </DialogHeader>
          </div>
          <div className="p-4 sm:p-6 bg-surface">
            <BookingWizard
              defaultService={defaultService}
              compact
              onDone={closeModal}
            />
          </div>
        </DialogContent>
      </Dialog>
    </BookingModalContext.Provider>
  );
}

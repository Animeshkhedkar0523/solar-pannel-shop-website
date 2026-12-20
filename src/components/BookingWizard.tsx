"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  BatteryCharging,
  Calendar as CalendarIcon,
  CalendarPlus,
  CheckCircle2,
  Clock,
  Edit3,
  Factory,
  Home,
  Layers,
  Loader2,
  ShieldCheck,
  Wrench,
  Zap,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Slider } from "@/components/ui/slider";
import { WhatsAppIcon } from "@/components/WhatsAppFloat";
import {
  SERVICES,
  type ServiceSlug,
  buildWhatsAppUrl,
} from "@/data/site";
import {
  TIME_SLOTS,
  type BookingRecord,
  type TimeSlotId,
  createBooking,
  formatBookingWhatsAppMessage,
  getBookedSlotsForDate,
  getSlotLabel,
} from "@/lib/bookings";
import { downloadBookingIcs } from "@/lib/ics";
import { cn, formatINR } from "@/lib/utils";

const SERVICE_ICONS = {
  Home,
  Factory,
  Zap,
  BatteryCharging,
  Layers,
  Wrench,
} as const;

const PROPERTY_TYPES = [
  "House",
  "Apartment",
  "Shop",
  "Factory",
  "Office",
  "Other",
] as const;

const ROOF_TYPES = [
  "Flat Concrete (RCC)",
  "Metal / Tin Sheet",
  "Sloped / Tiled",
  "Not Sure",
] as const;

const bookingSchema = z.object({
  service: z.enum([
    "residential",
    "commercial",
    "on-grid",
    "off-grid",
    "hybrid",
    "maintenance",
  ]),
  propertyType: z.enum(PROPERTY_TYPES),
  roofType: z.enum(ROOF_TYPES),
  monthlyBill: z.number().min(500).max(100000),
  cityArea: z.string().min(2, "Please enter your area or locality"),
  preferredDate: z.string().min(10, "Please choose a visit date"),
  timeSlot: z.enum(["10-12", "12-2", "2-4", "4-6"]),
  fullName: z.string().min(2, "Please enter your full name"),
  mobile: z
    .string()
    .regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number"),
  email: z
    .string()
    .email("Enter a valid email address")
    .optional()
    .or(z.literal("")),
  address: z.string().min(6, "Please enter your street / house address"),
  pincode: z.string().regex(/^\d{6}$/, "Enter a valid 6-digit pincode"),
  notes: z.string().max(400).optional(),
});

type BookingFormValues = z.infer<typeof bookingSchema>;

const STEPS = [
  { id: 1, title: "Service" },
  { id: 2, title: "Property" },
  { id: 3, title: "Date & Time" },
  { id: 4, title: "Contact" },
  { id: 5, title: "Review" },
] as const;

function buildNext30Days(): {
  iso: string;
  dayShort: string;
  dateNum: string;
  monthShort: string;
  isSunday: boolean;
}[] {
  const days = [];
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  for (let i = 1; i <= 30; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const dd = String(d.getDate()).padStart(2, "0");
    days.push({
      iso: `${yyyy}-${mm}-${dd}`,
      dayShort: d.toLocaleDateString("en-IN", { weekday: "short" }),
      dateNum: String(d.getDate()),
      monthShort: d.toLocaleDateString("en-IN", { month: "short" }),
      isSunday: d.getDay() === 0,
    });
  }
  return days;
}

interface BookingWizardProps {
  defaultService?: ServiceSlug;
  compact?: boolean;
  onDone?: () => void;
}

export function BookingWizard({
  defaultService,
  compact = false,
  onDone,
}: BookingWizardProps) {
  const [step, setStep] = React.useState(1);
  const [submitting, setSubmitting] = React.useState(false);
  const [completedBooking, setCompletedBooking] =
    React.useState<BookingRecord | null>(null);
  const [bookedSlots, setBookedSlots] = React.useState<TimeSlotId[]>([]);
  const [loadingSlots, setLoadingSlots] = React.useState(false);

  const calendarDays = React.useMemo(() => buildNext30Days(), []);
  const firstAvailableDate = React.useMemo(
    () => calendarDays.find((d) => !d.isSunday)?.iso ?? calendarDays[0].iso,
    [calendarDays]
  );

  const form = useForm<BookingFormValues>({
    resolver: zodResolver(bookingSchema),
    mode: "onChange",
    defaultValues: {
      service: defaultService ?? "residential",
      propertyType: "House",
      roofType: "Flat Concrete (RCC)",
      monthlyBill: 5000,
      cityArea: "Gomti Nagar, Lucknow",
      preferredDate: firstAvailableDate,
      timeSlot: "10-12",
      fullName: "",
      mobile: "",
      email: "",
      address: "",
      pincode: "226010",
      notes: "",
    },
  });

  const values = form.watch();
  const selectedDate = values.preferredDate;

  // Load already booked slots when date changes
  React.useEffect(() => {
    let active = true;
    async function loadSlots() {
      if (!selectedDate) return;
      setLoadingSlots(true);
      try {
        const taken = await getBookedSlotsForDate(selectedDate);
        if (!active) return;
        setBookedSlots(taken);
        // If current selected slot is booked, auto-pick first open slot
        const currentSlot = form.getValues("timeSlot");
        if (taken.includes(currentSlot)) {
          const open = TIME_SLOTS.find((s) => !taken.includes(s.id));
          if (open) {
            form.setValue("timeSlot", open.id, { shouldValidate: true });
          }
        }
      } finally {
        if (active) setLoadingSlots(false);
      }
    }
    loadSlots();
    return () => {
      active = false;
    };
  }, [selectedDate, form]);

  const validateStep = async (stepNumber: number): Promise<boolean> => {
    switch (stepNumber) {
      case 1:
        return form.trigger(["service"]);
      case 2:
        return form.trigger(["propertyType", "roofType", "monthlyBill", "cityArea"]);
      case 3: {
        const valid = await form.trigger(["preferredDate", "timeSlot"]);
        if (!valid) return false;
        if (bookedSlots.includes(form.getValues("timeSlot"))) {
          toast.error("Please select an available time slot.");
          return false;
        }
        return true;
      }
      case 4:
        return form.trigger(["fullName", "mobile", "email", "address", "pincode", "notes"]);
      default:
        return true;
    }
  };

  const handleNext = async () => {
    const ok = await validateStep(step);
    if (!ok) {
      toast.error("Please check the highlighted fields before continuing.");
      return;
    }
    setStep((s) => Math.min(5, s + 1));
  };

  const handleBack = () => {
    setStep((s) => Math.max(1, s - 1));
  };

  const handleSubmit = form.handleSubmit(async (data) => {
    setSubmitting(true);
    try {
      const record = await createBooking({
        ...data,
        email: data.email || undefined,
        notes: data.notes || undefined,
      });
      setCompletedBooking(record);
      toast.success(`Site visit booked! Reference: ${record.id}`);
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Could not save booking. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  });

  const resetWizard = () => {
    setCompletedBooking(null);
    setStep(1);
    form.reset({
      service: defaultService ?? "residential",
      propertyType: "House",
      roofType: "Flat Concrete (RCC)",
      monthlyBill: 5000,
      cityArea: "Gomti Nagar, Lucknow",
      preferredDate: firstAvailableDate,
      timeSlot: "10-12",
      fullName: "",
      mobile: "",
      email: "",
      address: "",
      pincode: "226010",
      notes: "",
    });
  };

  if (completedBooking) {
    const whatsappHref = buildWhatsAppUrl(
      formatBookingWhatsAppMessage(completedBooking)
    );
    const serviceLabel =
      SERVICES.find((s) => s.slug === completedBooking.service)?.title ??
      completedBooking.service;

    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 text-center space-y-6">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-energy/15 text-energy">
          <CheckCircle2 className="h-9 w-9" />
        </div>
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-navy px-3.5 py-1 text-xs font-semibold text-amber tracking-wider">
            Booking Confirmed (Pending Review)
          </span>
          <h3 className="mt-3 font-heading text-2xl sm:text-3xl font-bold text-navy">
            Thank you, {completedBooking.fullName}!
          </h3>
          <p className="mt-2 text-sm text-slate-600">
            Your free solar site visit request has been saved. Keep your booking
            reference handy:
          </p>
          <p className="mt-3 inline-block rounded-xl border-2 border-dashed border-amber bg-amber/10 px-5 py-2 font-heading text-2xl font-extrabold tracking-wide text-navy">
            {completedBooking.id}
          </p>
        </div>

        <div className="mx-auto max-w-lg rounded-2xl border border-slate-200 bg-surface p-4 text-left text-sm space-y-1.5">
          <p>
            <span className="text-slate-500">Service:</span>{" "}
            <strong className="text-navy">{serviceLabel}</strong>
          </p>
          <p>
            <span className="text-slate-500">Date & Slot:</span>{" "}
            <strong className="text-navy">
              {completedBooking.preferredDate} •{" "}
              {getSlotLabel(completedBooking.timeSlot)}
            </strong>
          </p>
          <p>
            <span className="text-slate-500">Address:</span>{" "}
            <strong className="text-navy">
              {completedBooking.address}, {completedBooking.cityArea} -{" "}
              {completedBooking.pincode}
            </strong>
          </p>
          <p className="text-[11px] text-slate-500 pt-1">
            Saved via:{" "}
            {completedBooking.source === "firestore"
              ? "Cloud Firestore"
              : "Local Demo Storage (configure Firebase keys in .env.local for cloud sync)"}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-1">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-whatsapp px-6 py-3 text-sm font-semibold text-white shadow-md hover:brightness-95 transition-all"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Confirm on WhatsApp
          </a>
          <Button
            type="button"
            variant="outline"
            onClick={() => downloadBookingIcs(completedBooking)}
            className="w-full sm:w-auto h-11"
          >
            <CalendarPlus className="h-4 w-4" />
            Add to Calendar (.ics)
          </Button>
        </div>

        <div className="flex items-center justify-center gap-4 text-xs text-slate-500 pt-2">
          <button
            type="button"
            onClick={resetWizard}
            className="underline hover:text-navy cursor-pointer"
          >
            Book another visit
          </button>
          {onDone ? (
            <button
              type="button"
              onClick={onDone}
              className="underline hover:text-navy cursor-pointer"
            >
              Close window
            </button>
          ) : null}
        </div>
      </div>
    );
  }

  const selectedServiceObj = SERVICES.find((s) => s.slug === values.service);
  const progressPercent = (step / STEPS.length) * 100;

  return (
    <div
      className={cn(
        "rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden",
        !compact && "shadow-xl shadow-navy/5"
      )}
    >
      {/* Progress Header */}
      <div className="border-b border-slate-200 bg-surface/80 px-5 sm:px-7 py-4">
        <div className="flex items-center justify-between gap-2 mb-3">
          {STEPS.map((s) => {
            const done = step > s.id;
            const current = step === s.id;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => {
                  if (s.id < step) setStep(s.id);
                }}
                disabled={s.id > step}
                className={cn(
                  "flex items-center gap-2 text-xs font-semibold transition-colors",
                  current && "text-navy",
                  done && "text-green-700 cursor-pointer",
                  s.id > step && "text-slate-400 cursor-not-allowed"
                )}
              >
                <span
                  className={cn(
                    "flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold transition-all",
                    current && "amber-gradient text-navy shadow-sm",
                    done && "bg-energy text-white",
                    s.id > step && "bg-slate-200 text-slate-500"
                  )}
                >
                  {done ? "✓" : s.id}
                </span>
                <span className="hidden sm:inline">{s.title}</span>
              </button>
            );
          })}
        </div>
        <div className="h-1.5 w-full rounded-full bg-slate-200 overflow-hidden">
          <div
            className="h-full amber-gradient transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Form Steps */}
      <form onSubmit={handleSubmit} className="p-5 sm:p-7">
        <AnimatePresence mode="wait">
          {/* STEP 1: SERVICE */}
          {step === 1 ? (
            <motion.div
              key="step-1"
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.2 }}
              className="space-y-5"
            >
              <div>
                <h3 className="font-heading text-xl font-bold text-navy">
                  Which solar service are you looking for?
                </h3>
                <p className="text-sm text-slate-600 mt-1">
                  Select one option to tailor your free site visit.
                </p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {SERVICES.map((svc) => {
                  const Icon = SERVICE_ICONS[svc.icon];
                  const active = values.service === svc.slug;
                  return (
                    <button
                      key={svc.slug}
                      type="button"
                      onClick={() =>
                        form.setValue("service", svc.slug, {
                          shouldValidate: true,
                        })
                      }
                      className={cn(
                        "flex flex-col items-start rounded-2xl border-2 p-4 text-left transition-all cursor-pointer",
                        active
                          ? "border-amber bg-amber/10 shadow-sm"
                          : "border-slate-200 bg-white hover:border-slate-300 hover:bg-surface"
                      )}
                    >
                      <div
                        className={cn(
                          "mb-3 flex h-10 w-10 items-center justify-center rounded-xl",
                          active
                            ? "amber-gradient text-navy"
                            : "bg-navy/5 text-navy"
                        )}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="font-heading text-sm font-bold text-navy">
                        {svc.shortTitle}
                      </span>
                      <span className="mt-1 text-xs text-slate-500">
                        {svc.heroBadge}
                      </span>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          ) : null}

          {/* STEP 2: PROPERTY DETAILS */}
          {step === 2 ? (
            <motion.div
              key="step-2"
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.2 }}
              className="space-y-6"
            >
              <div>
                <h3 className="font-heading text-xl font-bold text-navy">
                  Tell us about your property
                </h3>
                <p className="text-sm text-slate-600 mt-1">
                  This helps our engineer bring the right tools and preliminary
                  sizing.
                </p>
              </div>

              <div className="space-y-2.5">
                <Label>Property Type</Label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {PROPERTY_TYPES.map((type) => {
                    const active = values.propertyType === type;
                    return (
                      <button
                        key={type}
                        type="button"
                        onClick={() =>
                          form.setValue("propertyType", type, {
                            shouldValidate: true,
                          })
                        }
                        className={cn(
                          "rounded-xl border-2 px-3 py-2.5 text-sm font-semibold transition-all cursor-pointer",
                          active
                            ? "border-amber bg-amber/10 text-navy"
                            : "border-slate-200 text-slate-600 hover:border-slate-300"
                        )}
                      >
                        {type}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2.5">
                <Label>Roof Type</Label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {ROOF_TYPES.map((roof) => {
                    const active = values.roofType === roof;
                    return (
                      <button
                        key={roof}
                        type="button"
                        onClick={() =>
                          form.setValue("roofType", roof, {
                            shouldValidate: true,
                          })
                        }
                        className={cn(
                          "rounded-xl border-2 px-3.5 py-2.5 text-sm font-semibold text-left transition-all cursor-pointer",
                          active
                            ? "border-amber bg-amber/10 text-navy"
                            : "border-slate-200 text-slate-600 hover:border-slate-300"
                        )}
                      >
                        {roof}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-surface p-4 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <Label>Average Monthly Electricity Bill</Label>
                  <span className="font-heading text-xl font-extrabold text-navy tabular-nums">
                    {formatINR(values.monthlyBill)}
                  </span>
                </div>
                <Slider
                  value={[values.monthlyBill]}
                  min={1000}
                  max={50000}
                  step={500}
                  onValueChange={(v) =>
                    form.setValue("monthlyBill", v[0] ?? 5000, {
                      shouldValidate: true,
                    })
                  }
                />
                <div className="flex justify-between text-[11px] text-slate-500">
                  <span>₹1,000</span>
                  <span>₹25,000</span>
                  <span>₹50,000</span>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="cityArea">City / Locality *</Label>
                <Input
                  id="cityArea"
                  placeholder="e.g., Gomti Nagar, Lucknow"
                  {...form.register("cityArea")}
                />
                {form.formState.errors.cityArea ? (
                  <p className="text-xs text-red-600">
                    {form.formState.errors.cityArea.message}
                  </p>
                ) : null}
              </div>
            </motion.div>
          ) : null}

          {/* STEP 3: DATE & TIME */}
          {step === 3 ? (
            <motion.div
              key="step-3"
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.2 }}
              className="space-y-6"
            >
              <div>
                <h3 className="font-heading text-xl font-bold text-navy">
                  Choose a preferred date & time slot
                </h3>
                <p className="text-sm text-slate-600 mt-1">
                  Showing the next 30 days (Sundays closed). Already booked
                  slots are automatically disabled.
                </p>
              </div>

              <div className="space-y-2.5">
                <Label className="inline-flex items-center gap-1.5">
                  <CalendarIcon className="h-4 w-4 text-amber" />
                  Select Date
                </Label>
                <div className="grid grid-cols-4 sm:grid-cols-6 gap-2 max-h-56 overflow-y-auto pr-1">
                  {calendarDays.map((day) => {
                    const selected = values.preferredDate === day.iso;
                    return (
                      <button
                        key={day.iso}
                        type="button"
                        disabled={day.isSunday}
                        onClick={() =>
                          form.setValue("preferredDate", day.iso, {
                            shouldValidate: true,
                          })
                        }
                        className={cn(
                          "flex flex-col items-center justify-center rounded-xl border p-2 text-center transition-all",
                          day.isSunday &&
                            "cursor-not-allowed border-slate-100 bg-slate-50 text-slate-300 line-through",
                          !day.isSunday &&
                            selected &&
                            "border-amber amber-gradient text-navy shadow-sm cursor-pointer",
                          !day.isSunday &&
                            !selected &&
                            "border-slate-200 bg-white text-navy hover:border-amber cursor-pointer"
                        )}
                      >
                        <span className="text-[10px] font-semibold uppercase">
                          {day.dayShort}
                        </span>
                        <span className="font-heading text-base font-bold leading-tight">
                          {day.dateNum}
                        </span>
                        <span className="text-[10px]">{day.monthShort}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <Label className="inline-flex items-center gap-1.5">
                    <Clock className="h-4 w-4 text-amber" />
                    Select Time Slot
                  </Label>
                  {loadingSlots ? (
                    <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                      <Loader2 className="h-3 w-3 animate-spin" />
                      Checking availability...
                    </span>
                  ) : null}
                </div>
                <div className="grid sm:grid-cols-2 gap-3">
                  {TIME_SLOTS.map((slot) => {
                    const isBooked = bookedSlots.includes(slot.id);
                    const active = values.timeSlot === slot.id && !isBooked;
                    return (
                      <button
                        key={slot.id}
                        type="button"
                        disabled={isBooked}
                        onClick={() =>
                          form.setValue("timeSlot", slot.id, {
                            shouldValidate: true,
                          })
                        }
                        className={cn(
                          "flex items-center justify-between rounded-xl border-2 px-4 py-3 text-sm font-semibold transition-all",
                          isBooked &&
                            "cursor-not-allowed border-slate-100 bg-slate-50 text-slate-400",
                          !isBooked &&
                            active &&
                            "border-amber bg-amber/10 text-navy cursor-pointer",
                          !isBooked &&
                            !active &&
                            "border-slate-200 text-slate-700 hover:border-slate-300 cursor-pointer"
                        )}
                      >
                        <span>{slot.label}</span>
                        {isBooked ? (
                          <span className="rounded-full bg-slate-200 px-2 py-0.5 text-[10px] font-bold uppercase text-slate-500">
                            Booked
                          </span>
                        ) : active ? (
                          <span className="h-2.5 w-2.5 rounded-full bg-amber" />
                        ) : null}
                      </button>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          ) : null}

          {/* STEP 4: CONTACT */}
          {step === 4 ? (
            <motion.div
              key="step-4"
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.2 }}
              className="space-y-4"
            >
              <div>
                <h3 className="font-heading text-xl font-bold text-navy">
                  Your contact & site address
                </h3>
                <p className="text-sm text-slate-600 mt-1">
                  We use these details solely to coordinate your site visit.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="fullName">Full Name *</Label>
                  <Input
                    id="fullName"
                    placeholder="e.g., Rahul Sharma"
                    {...form.register("fullName")}
                  />
                  {form.formState.errors.fullName ? (
                    <p className="text-xs text-red-600">
                      {form.formState.errors.fullName.message}
                    </p>
                  ) : null}
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="mobile">Mobile Number (10-digit) *</Label>
                  <Input
                    id="mobile"
                    inputMode="numeric"
                    maxLength={10}
                    placeholder="98XXXXXXXX"
                    {...form.register("mobile")}
                  />
                  {form.formState.errors.mobile ? (
                    <p className="text-xs text-red-600">
                      {form.formState.errors.mobile.message}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="email">Email (optional)</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    {...form.register("email")}
                  />
                  {form.formState.errors.email ? (
                    <p className="text-xs text-red-600">
                      {form.formState.errors.email.message}
                    </p>
                  ) : null}
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="pincode">Pincode *</Label>
                  <Input
                    id="pincode"
                    inputMode="numeric"
                    maxLength={6}
                    placeholder="226010"
                    {...form.register("pincode")}
                  />
                  {form.formState.errors.pincode ? (
                    <p className="text-xs text-red-600">
                      {form.formState.errors.pincode.message}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="address">Full Address *</Label>
                <Input
                  id="address"
                  placeholder="House/Plot No., Street, Landmark"
                  {...form.register("address")}
                />
                {form.formState.errors.address ? (
                  <p className="text-xs text-red-600">
                    {form.formState.errors.address.message}
                  </p>
                ) : null}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="notes">Notes / Special Requests (optional)</Label>
                <Textarea
                  id="notes"
                  rows={2}
                  placeholder="e.g., Gate timing, existing inverter setup, subsidy questions..."
                  {...form.register("notes")}
                />
              </div>
            </motion.div>
          ) : null}

          {/* STEP 5: REVIEW & CONFIRM */}
          {step === 5 ? (
            <motion.div
              key="step-5"
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.2 }}
              className="space-y-4"
            >
              <div>
                <h3 className="font-heading text-xl font-bold text-navy">
                  Review & confirm your free site visit
                </h3>
                <p className="text-sm text-slate-600 mt-1">
                  Double-check your details below or tap edit on any section.
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-200 bg-surface p-4">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Service
                    </span>
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-orange hover:underline cursor-pointer"
                    >
                      <Edit3 className="h-3 w-3" /> Edit
                    </button>
                  </div>
                  <p className="font-heading text-sm font-bold text-navy">
                    {selectedServiceObj?.title}
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 bg-surface p-4">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Date & Slot
                    </span>
                    <button
                      type="button"
                      onClick={() => setStep(3)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-orange hover:underline cursor-pointer"
                    >
                      <Edit3 className="h-3 w-3" /> Edit
                    </button>
                  </div>
                  <p className="font-heading text-sm font-bold text-navy">
                    {values.preferredDate} • {getSlotLabel(values.timeSlot)}
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 bg-surface p-4">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Property
                    </span>
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-orange hover:underline cursor-pointer"
                    >
                      <Edit3 className="h-3 w-3" /> Edit
                    </button>
                  </div>
                  <p className="text-sm font-semibold text-navy">
                    {values.propertyType} • {values.roofType}
                  </p>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Est. bill: {formatINR(values.monthlyBill)}/mo • {values.cityArea}
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 bg-surface p-4">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Contact
                    </span>
                    <button
                      type="button"
                      onClick={() => setStep(4)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-orange hover:underline cursor-pointer"
                    >
                      <Edit3 className="h-3 w-3" /> Edit
                    </button>
                  </div>
                  <p className="text-sm font-semibold text-navy">
                    {values.fullName} • +91 {values.mobile}
                  </p>
                  <p className="text-xs text-slate-600 mt-0.5">
                    {values.address} — {values.pincode}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 rounded-xl bg-energy/10 border border-energy/25 px-3.5 py-2.5 text-xs text-green-800">
                <ShieldCheck className="h-4 w-4 shrink-0 text-energy" />
                No payment required. Free rooftop inspection with no obligation.
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>

        {/* Navigation Footer */}
        <div className="mt-7 flex items-center justify-between gap-3 border-t border-slate-100 pt-5">
          {step > 1 ? (
            <Button type="button" variant="outline" onClick={handleBack}>
              <ArrowLeft className="h-4 w-4" />
              Back
            </Button>
          ) : (
            <span className="text-xs text-slate-400">Step {step} of 5</span>
          )}

          {step < 5 ? (
            <Button type="button" onClick={handleNext} size="lg" className="h-11 px-6">
              Continue
              <ArrowRight className="h-4 w-4" />
            </Button>
          ) : (
            <Button
              type="submit"
              disabled={submitting}
              size="lg"
              className="h-11 px-7"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Confirming...
                </>
              ) : (
                <>
                  Confirm Free Site Visit
                  <CheckCircle2 className="h-4 w-4" />
                </>
              )}
            </Button>
          )}
        </div>
      </form>
    </div>
  );
}

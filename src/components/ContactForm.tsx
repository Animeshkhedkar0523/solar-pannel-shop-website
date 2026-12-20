"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { WhatsAppIcon } from "@/components/WhatsAppFloat";
import { SERVICES, buildWhatsAppUrl } from "@/data/site";

const contactSchema = z.object({
  name: z.string().min(2, "Please enter your name"),
  phone: z.string().regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number"),
  email: z.string().email("Enter a valid email").optional().or(z.literal("")),
  service: z.string().min(1, "Please select a service"),
  message: z.string().min(8, "Please enter a brief message"),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export function ContactForm() {
  const [submitted, setSubmitted] = React.useState<ContactFormValues | null>(null);
  const [sending, setSending] = React.useState(false);

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      service: "residential",
      message: "",
    },
  });

  const onSubmit = form.handleSubmit(async (data) => {
    setSending(true);
    await new Promise((r) => setTimeout(r, 450));
    setSending(false);
    setSubmitted(data);
    toast.success("Enquiry received! You can also send it directly on WhatsApp.");
  });

  if (submitted) {
    const waText = [
      `Hi Razorblink Technology, I submitted an enquiry on your website.`,
      `Name: ${submitted.name}`,
      `Phone: ${submitted.phone}`,
      submitted.email ? `Email: ${submitted.email}` : null,
      `Service: ${submitted.service}`,
      `Message: ${submitted.message}`,
    ]
      .filter(Boolean)
      .join("\n");

    return (
      <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center space-y-5 shadow-sm">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-energy/15 text-energy">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <h3 className="font-heading text-2xl font-bold text-navy">
          Thank you, {submitted.name}!
        </h3>
        <p className="text-sm text-slate-600 max-w-md mx-auto">
          This demo form captured your message locally. For an immediate reply,
          forward your enquiry directly to our WhatsApp desk below.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-3">
          <a
            href={buildWhatsAppUrl(waText)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-whatsapp px-6 text-sm font-semibold text-white hover:brightness-95"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Send on WhatsApp
          </a>
          <Button
            variant="outline"
            onClick={() => {
              setSubmitted(null);
              form.reset();
            }}
          >
            Send Another Message
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm space-y-5"
    >
      <div>
        <h2 className="font-heading text-2xl font-bold text-navy">
          Send us a message
        </h2>
        <p className="text-sm text-slate-600 mt-1">
          Questions about pricing, inverters, or subsidies? We&apos;re happy to help.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="c-name">Full Name *</Label>
          <Input id="c-name" placeholder="Your name" {...form.register("name")} />
          {form.formState.errors.name ? (
            <p className="text-xs text-red-600">{form.formState.errors.name.message}</p>
          ) : null}
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="c-phone">Mobile Number *</Label>
          <Input
            id="c-phone"
            inputMode="numeric"
            maxLength={10}
            placeholder="98XXXXXXXX"
            {...form.register("phone")}
          />
          {form.formState.errors.phone ? (
            <p className="text-xs text-red-600">{form.formState.errors.phone.message}</p>
          ) : null}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="c-email">Email (optional)</Label>
          <Input
            id="c-email"
            type="email"
            placeholder="you@example.com"
            {...form.register("email")}
          />
          {form.formState.errors.email ? (
            <p className="text-xs text-red-600">{form.formState.errors.email.message}</p>
          ) : null}
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="c-service">Interested Service *</Label>
          <select
            id="c-service"
            {...form.register("service")}
            className="flex h-11 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber/60 focus-visible:border-amber"
          >
            {SERVICES.map((svc) => (
              <option key={svc.slug} value={svc.slug}>
                {svc.title}
              </option>
            ))}
            <option value="general">General Enquiry / Quote</option>
          </select>
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="c-message">Message *</Label>
        <Textarea
          id="c-message"
          rows={4}
          placeholder="Tell us about your roof, monthly bill, or query..."
          {...form.register("message")}
        />
        {form.formState.errors.message ? (
          <p className="text-xs text-red-600">{form.formState.errors.message.message}</p>
        ) : null}
      </div>

      <Button type="submit" disabled={sending} size="lg" className="w-full sm:w-auto">
        {sending ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Sending...
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            Submit Enquiry
          </>
        )}
      </Button>
    </form>
  );
}

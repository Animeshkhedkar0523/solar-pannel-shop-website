import { SITE } from "@/data/site";
import { type BookingRecord, getSlotLabel } from "@/lib/bookings";

function toIcsDate(dateStr: string, hour: number): string {
  const [y, m, d] = dateStr.split("-");
  const hh = String(hour).padStart(2, "0");
  return `${y}${m}${d}T${hh}0000`;
}

function slotStartHour(slot: BookingRecord["timeSlot"]): { start: number; end: number } {
  switch (slot) {
    case "10-12":
      return { start: 10, end: 12 };
    case "12-2":
      return { start: 12, end: 14 };
    case "2-4":
      return { start: 14, end: 16 };
    case "4-6":
      return { start: 16, end: 18 };
  }
}

function escapeIcs(text: string): string {
  return text
    .replace(/\\/g, "\\\\")
    .replace(/\n/g, "\\n")
    .replace(/,/g, "\\,")
    .replace(/;/g, "\\;");
}

export function downloadBookingIcs(booking: BookingRecord): void {
  const { start, end } = slotStartHour(booking.timeSlot);
  const dtStamp = new Date()
    .toISOString()
    .replace(/[-:]/g, "")
    .replace(/\.\d{3}/, "");

  const description = [
    `Booking ID: ${booking.id}`,
    `Service: ${booking.service}`,
    `Property: ${booking.propertyType} (${booking.roofType})`,
    `Time Slot: ${getSlotLabel(booking.timeSlot)}`,
    `Contact: ${SITE.primaryPhone.display} / ${SITE.whatsappDisplay}`,
  ].join("\n");

  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Razorblink Technology//Solar Site Visit//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${booking.id}@razorblinktechnology`,
    `DTSTAMP:${dtStamp}`,
    `DTSTART:${toIcsDate(booking.preferredDate, start)}`,
    `DTEND:${toIcsDate(booking.preferredDate, end)}`,
    `SUMMARY:${escapeIcs(`Razorblink Free Solar Site Visit (${booking.id})`)}`,
    `DESCRIPTION:${escapeIcs(description)}`,
    `LOCATION:${escapeIcs(`${booking.address}, ${booking.cityArea} - ${booking.pincode}`)}`,
    "STATUS:CONFIRMED",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `razorblink-site-visit-${booking.id}.ics`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

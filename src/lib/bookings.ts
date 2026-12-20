import {
  collection,
  doc,
  getDocs,
  query,
  orderBy,
  setDoc,
  updateDoc,
  where,
} from "firebase/firestore";
import { getFirebaseDb, isFirebaseConfigured } from "@/lib/firebase";
import type { ServiceSlug } from "@/data/site";

export type BookingStatus = "pending" | "confirmed" | "completed" | "cancelled";

export const TIME_SLOTS = [
  { id: "10-12", label: "10:00 AM – 12:00 PM" },
  { id: "12-2", label: "12:00 PM – 2:00 PM" },
  { id: "2-4", label: "2:00 PM – 4:00 PM" },
  { id: "4-6", label: "4:00 PM – 6:00 PM" },
] as const;

export type TimeSlotId = (typeof TIME_SLOTS)[number]["id"];

export interface BookingInput {
  service: ServiceSlug;
  propertyType: "House" | "Apartment" | "Shop" | "Factory" | "Office" | "Other";
  roofType: "Flat Concrete (RCC)" | "Metal / Tin Sheet" | "Sloped / Tiled" | "Not Sure";
  monthlyBill: number;
  cityArea: string;
  preferredDate: string; // YYYY-MM-DD
  timeSlot: TimeSlotId;
  fullName: string;
  mobile: string;
  email?: string;
  address: string;
  pincode: string;
  notes?: string;
}

export interface BookingRecord extends BookingInput {
  id: string; // e.g., RB-2026-0001
  status: BookingStatus;
  createdAt: string; // ISO string
  source: "firestore" | "local";
}

const STORAGE_KEY = "razorblink_bookings_v1";
const COLLECTION_NAME = "bookings";

function getLocalBookings(): BookingRecord[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as BookingRecord[]) : [];
  } catch {
    return [];
  }
}

function saveLocalBookings(items: BookingRecord[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // ignore storage quota errors
  }
}

function generateBookingId(existingCount: number): string {
  const year = new Date().getFullYear();
  const nextNumber = existingCount + 1;
  return `RB-${year}-${String(nextNumber).padStart(4, "0")}`;
}

export function getStorageMode(): "firestore" | "local" {
  return isFirebaseConfigured() ? "firestore" : "local";
}

export async function listBookings(): Promise<BookingRecord[]> {
  const db = getFirebaseDb();
  if (db) {
    try {
      const q = query(
        collection(db, COLLECTION_NAME),
        orderBy("createdAt", "desc")
      );
      const snap = await getDocs(q);
      return snap.docs.map((d) => ({
        ...(d.data() as BookingRecord),
        id: d.id,
        source: "firestore",
      }));
    } catch (err) {
      console.warn("Firestore read failed; falling back to localStorage.", err);
    }
  }
  return getLocalBookings().sort((a, b) =>
    b.createdAt.localeCompare(a.createdAt)
  );
}

export async function getBookedSlotsForDate(dateISO: string): Promise<TimeSlotId[]> {
  const db = getFirebaseDb();
  if (db) {
    try {
      const q = query(
        collection(db, COLLECTION_NAME),
        where("preferredDate", "==", dateISO)
      );
      const snap = await getDocs(q);
      return snap.docs
        .map((d) => d.data() as BookingRecord)
        .filter((b) => b.status !== "cancelled")
        .map((b) => b.timeSlot);
    } catch (err) {
      console.warn("Firestore slot check failed; using localStorage.", err);
    }
  }
  return getLocalBookings()
    .filter((b) => b.preferredDate === dateISO && b.status !== "cancelled")
    .map((b) => b.timeSlot);
}

export async function createBooking(input: BookingInput): Promise<BookingRecord> {
  const db = getFirebaseDb();
  const createdAt = new Date().toISOString();

  // Check slot availability first
  const taken = await getBookedSlotsForDate(input.preferredDate);
  if (taken.includes(input.timeSlot)) {
    throw new Error("That time slot was just booked. Please pick another slot.");
  }

  if (db) {
    try {
      const existingSnap = await getDocs(collection(db, COLLECTION_NAME));
      const id = generateBookingId(existingSnap.size);
      const record: BookingRecord = {
        ...input,
        id,
        status: "pending",
        createdAt,
        source: "firestore",
      };
      await setDoc(doc(db, COLLECTION_NAME, id), record);
      return record;
    } catch (err) {
      console.warn("Firestore write failed; falling back to localStorage.", err);
    }
  }

  const local = getLocalBookings();
  const id = generateBookingId(local.length);
  const record: BookingRecord = {
    ...input,
    id,
    status: "pending",
    createdAt,
    source: "local",
  };
  saveLocalBookings([record, ...local]);
  return record;
}

export async function updateBookingStatus(
  id: string,
  status: BookingStatus
): Promise<void> {
  const db = getFirebaseDb();
  if (db) {
    try {
      await updateDoc(doc(db, COLLECTION_NAME, id), { status });
      return;
    } catch (err) {
      console.warn("Firestore update failed; falling back to localStorage.", err);
    }
  }

  const local = getLocalBookings();
  const updated = local.map((item) =>
    item.id === id ? { ...item, status } : item
  );
  saveLocalBookings(updated);
}

export function getSlotLabel(slotId: string): string {
  return TIME_SLOTS.find((s) => s.id === slotId)?.label ?? slotId;
}

export function formatBookingWhatsAppMessage(booking: BookingRecord): string {
  return [
    `Hello Razorblink Technology! I just booked a free site visit.`,
    ``,
    `Booking ID: ${booking.id}`,
    `Service: ${booking.service}`,
    `Property: ${booking.propertyType} (${booking.roofType})`,
    `Est. Monthly Bill: ₹${booking.monthlyBill.toLocaleString("en-IN")}`,
    `Preferred Date: ${booking.preferredDate}`,
    `Time Slot: ${getSlotLabel(booking.timeSlot)}`,
    `Name: ${booking.fullName}`,
    `Mobile: ${booking.mobile}`,
    booking.email ? `Email: ${booking.email}` : null,
    `Location: ${booking.address}, ${booking.cityArea} - ${booking.pincode}`,
    booking.notes ? `Notes: ${booking.notes}` : null,
  ]
    .filter(Boolean)
    .join("\n");
}

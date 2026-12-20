import type { Metadata } from "next";
import { cookies } from "next/headers";
import { AdminBookingsClient } from "@/components/AdminBookingsClient";
import { ADMIN_COOKIE_NAME, verifyAdminToken } from "@/lib/admin-auth";

export const metadata: Metadata = {
  title: "Admin Bookings",
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

export default async function AdminBookingsPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  const isAuthenticated = verifyAdminToken(token);

  return <AdminBookingsClient initialAuthenticated={isAuthenticated} />;
}

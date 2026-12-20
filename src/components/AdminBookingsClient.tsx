"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  Download,
  Lock,
  LogOut,
  RefreshCw,
  Search,
  Database,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Logo } from "@/components/Logo";
import { WhatsAppIcon } from "@/components/WhatsAppFloat";
import {
  type BookingRecord,
  type BookingStatus,
  getSlotLabel,
  getStorageMode,
  listBookings,
  updateBookingStatus,
} from "@/lib/bookings";
import { cn, formatINR } from "@/lib/utils";

const STATUS_OPTIONS: BookingStatus[] = [
  "pending",
  "confirmed",
  "completed",
  "cancelled",
];

const STATUS_STYLES: Record<BookingStatus, string> = {
  pending: "bg-amber/15 text-amber-800 border-amber/35",
  confirmed: "bg-blue-50 text-blue-700 border-blue-200",
  completed: "bg-energy/15 text-green-800 border-energy/35",
  cancelled: "bg-red-50 text-red-700 border-red-200",
};

function escapeCsvCell(value: unknown): string {
  const s = String(value ?? "");
  if (/[",\n]/.test(s)) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

export function AdminBookingsClient({
  initialAuthenticated,
}: {
  initialAuthenticated: boolean;
}) {
  const [authenticated, setAuthenticated] = React.useState(initialAuthenticated);
  const [password, setPassword] = React.useState("");
  const [authLoading, setAuthLoading] = React.useState(false);

  const [bookings, setBookings] = React.useState<BookingRecord[]>([]);
  const [loading, setLoading] = React.useState(false);
  const [statusFilter, setStatusFilter] = React.useState<"all" | BookingStatus>("all");
  const [dateFilter, setDateFilter] = React.useState("");
  const [searchQuery, setSearchQuery] = React.useState("");

  const storageMode = getStorageMode();

  const fetchBookings = React.useCallback(async () => {
    setLoading(true);
    try {
      const data = await listBookings();
      setBookings(data);
    } finally {
      setLoading(false);
    }
  }, []);

  React.useEffect(() => {
    if (authenticated) {
      fetchBookings();
    }
  }, [authenticated, fetchBookings]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthLoading(true);
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const json = (await res.json()) as { authenticated?: boolean; error?: string };
      if (!res.ok || !json.authenticated) {
        toast.error(json.error || "Invalid password.");
        return;
      }
      setAuthenticated(true);
      setPassword("");
      toast.success("Signed in to bookings admin.");
    } catch {
      toast.error("Authentication request failed.");
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/auth", { method: "DELETE" });
    setAuthenticated(false);
    setBookings([]);
    toast.success("Signed out.");
  };

  const handleStatusChange = async (id: string, status: BookingStatus) => {
    await updateBookingStatus(id, status);
    setBookings((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status } : item))
    );
    toast.success(`Updated ${id} → ${status}`);
  };

  const filtered = React.useMemo(() => {
    return bookings.filter((b) => {
      if (statusFilter !== "all" && b.status !== statusFilter) return false;
      if (dateFilter && b.preferredDate !== dateFilter) return false;
      const q = searchQuery.trim().toLowerCase();
      if (q) {
        const hay = `${b.id} ${b.fullName} ${b.mobile} ${b.cityArea} ${b.service}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [bookings, statusFilter, dateFilter, searchQuery]);

  const exportCsv = () => {
    const headers = [
      "Booking ID",
      "Status",
      "Service",
      "Name",
      "Mobile",
      "Email",
      "Property Type",
      "Roof Type",
      "Monthly Bill (INR)",
      "Preferred Date",
      "Time Slot",
      "City / Area",
      "Address",
      "Pincode",
      "Notes",
      "Created At",
    ];
    const rows = filtered.map((b) => [
      b.id,
      b.status,
      b.service,
      b.fullName,
      b.mobile,
      b.email ?? "",
      b.propertyType,
      b.roofType,
      b.monthlyBill,
      b.preferredDate,
      getSlotLabel(b.timeSlot),
      b.cityArea,
      b.address,
      b.pincode,
      b.notes ?? "",
      b.createdAt,
    ]);
    const csv = [headers, ...rows]
      .map((row) => row.map(escapeCsvCell).join(","))
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `razorblink-bookings-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success(`Exported ${filtered.length} booking(s) to CSV.`);
  };

  if (!authenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-navy solar-grid-dark px-4 py-12">
        <div className="w-full max-w-md rounded-3xl border border-white/15 bg-navy-elevated/90 p-7 sm:p-8 text-white shadow-2xl backdrop-blur-md space-y-6">
          <div className="flex flex-col items-center text-center space-y-3">
            <Logo theme="dark" />
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber/15 text-amber border border-amber/30 mt-2">
              <Lock className="h-6 w-6" />
            </div>
            <h1 className="font-heading text-2xl font-bold">
              Admin Bookings Portal
            </h1>
            <p className="text-sm text-slate-300">
              Enter your <code className="text-amber">ADMIN_PASSWORD</code> from{" "}
              <code className="text-amber">.env.local</code> to manage site visit
              bookings.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <Input
              type="password"
              placeholder="Admin password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoFocus
              className="bg-white/10 border-white/20 text-white placeholder:text-slate-400"
            />
            <Button
              type="submit"
              disabled={authLoading}
              className="w-full h-11"
            >
              {authLoading ? "Verifying..." : "Unlock Dashboard"}
            </Button>
          </form>

          <div className="text-center pt-1">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-amber"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to public website
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface">
      {/* Top Admin Header */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Logo theme="light" />
            <Badge variant="navy" className="hidden sm:inline-flex">
              Admin Bookings
            </Badge>
          </div>
          <div className="flex items-center gap-2">
            <Badge
              variant={storageMode === "firestore" ? "green" : "default"}
              className="hidden md:inline-flex"
            >
              <Database className="h-3 w-3" />
              {storageMode === "firestore" ? "Firestore Live" : "Local Demo Mode"}
            </Badge>
            <Button variant="outline" size="sm" onClick={fetchBookings} disabled={loading}>
              <RefreshCw className={cn("h-3.5 w-3.5", loading && "animate-spin")} />
              <span className="hidden sm:inline">Refresh</span>
            </Button>
            <Button variant="outline" size="sm" onClick={handleLogout}>
              <LogOut className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Logout</span>
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* Stats Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: "Total Bookings", value: bookings.length, tone: "text-navy" },
            {
              label: "Pending",
              value: bookings.filter((b) => b.status === "pending").length,
              tone: "text-orange",
            },
            {
              label: "Confirmed",
              value: bookings.filter((b) => b.status === "confirmed").length,
              tone: "text-blue-700",
            },
            {
              label: "Completed",
              value: bookings.filter((b) => b.status === "completed").length,
              tone: "text-green-700",
            },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                {stat.label}
              </p>
              <p className={cn("mt-1 font-heading text-3xl font-extrabold", stat.tone)}>
                {stat.value}
              </p>
            </div>
          ))}
        </div>

        {/* Filters & Export */}
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 flex-1">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <Input
                placeholder="Search ID, name, mobile, locality..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 h-10"
              />
            </div>

            <select
              aria-label="Filter by status"
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(e.target.value as "all" | BookingStatus)
              }
              className="h-10 rounded-xl border border-slate-200 bg-white px-3 text-sm font-medium text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber"
            >
              <option value="all">All Statuses</option>
              {STATUS_OPTIONS.map((s) => (
                <option key={s} value={s}>
                  {s.charAt(0).toUpperCase() + s.slice(1)}
                </option>
              ))}
            </select>

            <div className="relative">
              <Calendar className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <Input
                type="date"
                value={dateFilter}
                onChange={(e) => setDateFilter(e.target.value)}
                className="pl-9 h-10 w-full sm:w-auto"
                aria-label="Filter by preferred date"
              />
            </div>

            {dateFilter || statusFilter !== "all" || searchQuery ? (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setDateFilter("");
                  setStatusFilter("all");
                  setSearchQuery("");
                }}
              >
                Clear
              </Button>
            ) : null}
          </div>

          <Button onClick={exportCsv} disabled={filtered.length === 0} size="sm" className="h-10">
            <Download className="h-4 w-4" />
            Export CSV ({filtered.length})
          </Button>
        </div>

        {/* Table */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          {filtered.length === 0 ? (
            <div className="p-12 text-center space-y-2">
              <p className="font-heading text-lg font-bold text-navy">
                No bookings found
              </p>
              <p className="text-sm text-slate-500">
                Submit a booking at{" "}
                <Link href="/book" className="text-orange underline font-medium">
                  /book
                </Link>{" "}
                to see it appear here.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm min-w-[920px]">
                <thead className="bg-navy text-white text-xs uppercase tracking-wider font-heading">
                  <tr>
                    <th className="px-4 py-3.5">Booking ID</th>
                    <th className="px-4 py-3.5">Customer</th>
                    <th className="px-4 py-3.5">Service / Property</th>
                    <th className="px-4 py-3.5">Visit Slot</th>
                    <th className="px-4 py-3.5">Location</th>
                    <th className="px-4 py-3.5">Status</th>
                    <th className="px-4 py-3.5 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {filtered.map((b) => (
                    <tr key={b.id} className="hover:bg-surface/70 transition-colors align-top">
                      <td className="px-4 py-4">
                        <p className="font-heading font-bold text-navy">{b.id}</p>
                        <p className="text-[11px] text-slate-400 mt-0.5">
                          {new Date(b.createdAt).toLocaleDateString("en-IN")}
                        </p>
                      </td>
                      <td className="px-4 py-4">
                        <p className="font-semibold text-navy">{b.fullName}</p>
                        <a
                          href={`tel:+91${b.mobile}`}
                          className="text-xs text-orange hover:underline"
                        >
                          +91 {b.mobile}
                        </a>
                        {b.email ? (
                          <p className="text-xs text-slate-500 truncate max-w-[180px]">
                            {b.email}
                          </p>
                        ) : null}
                      </td>
                      <td className="px-4 py-4">
                        <p className="font-medium text-navy capitalize">
                          {b.service}
                        </p>
                        <p className="text-xs text-slate-500">
                          {b.propertyType} • {formatINR(b.monthlyBill)}/mo
                        </p>
                      </td>
                      <td className="px-4 py-4">
                        <p className="font-medium text-navy">{b.preferredDate}</p>
                        <p className="text-xs text-slate-500">
                          {getSlotLabel(b.timeSlot)}
                        </p>
                      </td>
                      <td className="px-4 py-4 max-w-[220px]">
                        <p className="text-xs text-slate-700">
                          {b.address}, {b.cityArea} - {b.pincode}
                        </p>
                        {b.notes ? (
                          <p className="mt-1 text-[11px] italic text-slate-500">
                            Note: {b.notes}
                          </p>
                        ) : null}
                      </td>
                      <td className="px-4 py-4">
                        <select
                          aria-label={`Change status for ${b.id}`}
                          value={b.status}
                          onChange={(e) =>
                            handleStatusChange(b.id, e.target.value as BookingStatus)
                          }
                          className={cn(
                            "rounded-full border px-3 py-1.5 text-xs font-bold capitalize cursor-pointer focus:outline-none focus:ring-2 focus:ring-amber",
                            STATUS_STYLES[b.status]
                          )}
                        >
                          {STATUS_OPTIONS.map((opt) => (
                            <option key={opt} value={opt} className="bg-white text-slate-900">
                              {opt}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="px-4 py-4 text-right">
                        <a
                          href={`https://wa.me/91${b.mobile}?text=${encodeURIComponent(
                            `Hello ${b.fullName}, this is Razorblink Technology confirming your free solar site visit (${b.id}) on ${b.preferredDate} (${getSlotLabel(b.timeSlot)}).`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          title={`Message ${b.fullName} on WhatsApp`}
                          aria-label={`Message ${b.fullName} on WhatsApp`}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-whatsapp/12 border border-whatsapp/30 px-3 py-1.5 text-xs font-semibold text-[#075E54] hover:bg-whatsapp hover:text-white transition-colors"
                        >
                          <WhatsAppIcon className="h-3.5 w-3.5" />
                          WhatsApp
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

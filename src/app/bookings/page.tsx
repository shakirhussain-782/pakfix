import Link from "next/link";
import { Calendar, Clock, MapPin } from "lucide-react";
import { INITIAL_BOOKINGS } from "@/data/providers";
import type { BookingStatus } from "@/types";
import { cn, formatDate, formatPKR } from "@/lib/utils";

const STATUS_STYLES: Record<BookingStatus, string> = {
  pending: "bg-amber-50 text-amber-700 ring-amber-200",
  confirmed: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  "in-progress": "bg-sky-50 text-sky-700 ring-sky-200",
  completed: "bg-slate-100 text-slate-700 ring-slate-200",
  cancelled: "bg-red-50 text-red-700 ring-red-200",
};

export default function BookingsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            My Bookings
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Track upcoming appointments and review past home services.
          </p>
        </div>

        <Link
          href="/services"
          className="inline-flex items-center justify-center rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
        >
          Book a Service
        </Link>
      </div>

      <div className="mt-8 space-y-4">
        {INITIAL_BOOKINGS.map((booking) => (
          <article
            key={booking.id}
            className="rounded-2xl border border-slate-200 bg-white p-5"
          >
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-base font-bold text-slate-900">
                    {booking.serviceTitle}
                  </h2>
                  <span
                    className={cn(
                      "rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ring-1 ring-inset",
                      STATUS_STYLES[booking.status]
                    )}
                  >
                    {booking.status}
                  </span>
                </div>
                <p className="mt-1 text-sm text-slate-600">
                  {booking.businessName} · {booking.providerName}
                </p>
              </div>

              <div className="text-left sm:text-right">
                <p className="text-xs text-slate-500">Booking #{booking.id}</p>
                <p className="text-base font-bold text-slate-900">
                  {formatPKR(booking.estimatedTotal)}
                </p>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 border-t border-slate-100 pt-3 text-xs text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-slate-400" />
                {formatDate(booking.scheduledDate)}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-slate-400" />
                {booking.scheduledSlot}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-slate-400" />
                {booking.address}
              </span>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

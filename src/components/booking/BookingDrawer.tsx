"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, ChevronLeft, ChevronRight, X } from "lucide-react";
import { KARACHI_AREA_GROUPS } from "@/data/areas";
import type { KarachiArea, Provider } from "@/types";
import { formatPKR } from "@/lib/utils";

const TIME_SLOTS = [
  "9:00 AM - 11:00 AM",
  "11:00 AM - 1:00 PM",
  "1:00 PM - 3:00 PM",
  "3:00 PM - 5:00 PM",
  "5:00 PM - 7:00 PM",
] as const;

interface BookingDrawerProps {
  provider: Provider | null;
  isOpen: boolean;
  onClose: () => void;
  initialServiceTitle?: string;
}

export default function BookingDrawer({
  provider,
  isOpen,
  onClose,
  initialServiceTitle,
}: BookingDrawerProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [serviceTitle, setServiceTitle] = useState(initialServiceTitle ?? "");
  const [area, setArea] = useState<KarachiArea>("Clifton");
  const [address, setAddress] = useState("");
  const [scheduledDate, setScheduledDate] = useState("2026-12-30");
  const [scheduledSlot, setScheduledSlot] = useState<string>(TIME_SLOTS[1]);
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [confirmedId, setConfirmedId] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const selectedService =
    provider?.pricing.find((item) => item.title === serviceTitle) ??
    provider?.pricing[0];

  const estimatedTotal =
    (selectedService?.price ?? provider?.hourlyRate ?? 0) +
    (provider?.visitFee ?? 0);

  function resetAndClose() {
    setStep(1);
    setConfirmedId(null);
    setErrorMessage(null);
    onClose();
  }

  async function handleConfirmBooking() {
    if (!provider) return;
    setSubmitting(true);
    setErrorMessage(null);

    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          providerId: provider.id,
          serviceTitle: selectedService?.title ?? provider.categoryName,
          area,
          address: address || `${area}, Karachi`,
          scheduledDate,
          scheduledSlot,
          customerName: customerName || "Guest Customer",
          customerPhone: customerPhone || "0300-0000000",
          notes,
          estimatedTotal,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        setErrorMessage(data?.error ?? "Could not submit booking.");
      } else {
        setConfirmedId(data?.booking?.id ?? "bk-new");
      }
    } catch {
      setErrorMessage("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AnimatePresence>
      {isOpen && provider && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label={`Book ${provider.businessName}`}
        >
          <motion.button
            type="button"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={resetAndClose}
            aria-label="Close booking drawer"
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-[2px]"
          />

          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            className="relative flex h-[100dvh] w-full max-w-md flex-col bg-white pb-[env(safe-area-inset-bottom)] shadow-xl"
          >
            <div className="flex items-start justify-between border-b border-slate-200 px-5 py-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-emerald-600">
                  Instant Booking
                </p>
                <h2 className="text-base font-bold text-slate-900">
                  {provider.businessName}
                </h2>
              </div>
              <button
                type="button"
                onClick={resetAndClose}
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {!confirmedId && (
              <div className="border-b border-slate-100 px-5 py-3">
                <div className="grid grid-cols-3 gap-2 text-xs font-medium">
                  {[
                    { num: 1, label: "Service" },
                    { num: 2, label: "Schedule" },
                    { num: 3, label: "Confirm" },
                  ].map(({ num, label }) => (
                    <div
                      key={num}
                      className={
                        step >= num
                          ? "border-b-2 border-emerald-600 pb-1.5 text-emerald-700"
                          : "border-b-2 border-slate-200 pb-1.5 text-slate-400"
                      }
                    >
                      {num}. {label}
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="flex-1 overflow-y-auto px-5 py-5">
              {confirmedId ? (
                <div className="flex flex-col items-center justify-center py-10 text-center">
                  <CheckCircle2 className="h-12 w-12 text-emerald-600" />
                  <h3 className="mt-4 text-lg font-bold text-slate-900">
                    Booking Request Sent!
                  </h3>
                  <p className="mt-2 text-sm text-slate-600">
                    Reference ID:{" "}
                    <span className="font-mono font-semibold text-slate-900">
                      {confirmedId}
                    </span>
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {provider.name} will confirm your {scheduledSlot} slot in{" "}
                    {area}.
                  </p>
                  <button
                    type="button"
                    onClick={resetAndClose}
                    className="mt-6 rounded-xl bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
                  >
                    Done
                  </button>
                </div>
              ) : step === 1 ? (
                <div className="space-y-4">
                  <h3 className="text-sm font-semibold text-slate-900">
                    Choose a service
                  </h3>
                  <div className="space-y-2.5">
                    {provider.pricing.map((item) => {
                      const active = selectedService?.id === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setServiceTitle(item.title)}
                          className={`w-full rounded-xl border p-3.5 text-left transition ${
                            active
                              ? "border-emerald-600 bg-emerald-50/60"
                              : "border-slate-200 hover:border-slate-300"
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <span className="text-sm font-semibold text-slate-900">
                              {item.title}
                            </span>
                            <span className="text-sm font-bold text-emerald-700">
                              {formatPKR(item.price)}
                            </span>
                          </div>
                          <p className="mt-1 text-xs text-slate-600">
                            {item.description}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : step === 2 ? (
                <div className="space-y-4">
                  <h3 className="text-sm font-semibold text-slate-900">
                    Pick date, time &amp; address
                  </h3>

                  <div>
                    <label
                      htmlFor="booking-date"
                      className="block text-xs font-medium text-slate-600"
                    >
                      Preferred Date
                    </label>
                    <input
                      id="booking-date"
                      type="date"
                      value={scheduledDate}
                      onChange={(e) => setScheduledDate(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="booking-slot"
                      className="block text-xs font-medium text-slate-600"
                    >
                      Time Slot
                    </label>
                    <select
                      id="booking-slot"
                      value={scheduledSlot}
                      onChange={(e) => setScheduledSlot(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
                    >
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-area"
                      className="block text-xs font-medium text-slate-600"
                    >
                      Karachi Area
                    </label>
                    <select
                      id="booking-area"
                      value={area}
                      onChange={(e) => setArea(e.target.value as KarachiArea)}
                      className="mt-1.5 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
                    >
                      {KARACHI_AREA_GROUPS.map((group) => (
                        <optgroup key={group.zone} label={group.zone}>
                          {group.areas.map((karachiArea) => (
                            <option key={karachiArea} value={karachiArea}>
                              {karachiArea}
                            </option>
                          ))}
                        </optgroup>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-address"
                      className="block text-xs font-medium text-slate-600"
                    >
                      Street Address / Block
                    </label>
                    <input
                      id="booking-address"
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="House / Flat #, Block, Landmark"
                      className="mt-1.5 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
                    />
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <h3 className="text-sm font-semibold text-slate-900">
                    Your details &amp; summary
                  </h3>

                  <div className="grid gap-3">
                    <div>
                      <label
                        htmlFor="booking-name"
                        className="block text-xs font-medium text-slate-600"
                      >
                        Full Name
                      </label>
                      <input
                        id="booking-name"
                        type="text"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="e.g. Ayesha Khan"
                        className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="booking-phone"
                        className="block text-xs font-medium text-slate-600"
                      >
                        Mobile Number
                      </label>
                      <input
                        id="booking-phone"
                        type="tel"
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        placeholder="0300-1234567"
                        className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="booking-notes"
                        className="block text-xs font-medium text-slate-600"
                      >
                        Notes (optional)
                      </label>
                      <textarea
                        id="booking-notes"
                        rows={2}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Any issue details or parking instructions"
                        className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  <dl className="space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs">
                    <div className="flex justify-between">
                      <dt className="text-slate-500">Service</dt>
                      <dd className="font-medium text-slate-900">
                        {selectedService?.title ?? provider.categoryName}
                      </dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-slate-500">When</dt>
                      <dd className="font-medium text-slate-900">
                        {scheduledDate} · {scheduledSlot}
                      </dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-slate-500">Area</dt>
                      <dd className="font-medium text-slate-900">{area}</dd>
                    </div>
                    <div className="flex justify-between border-t border-slate-200 pt-2 text-sm font-bold text-slate-900">
                      <dt>Estimated Total</dt>
                      <dd>{formatPKR(estimatedTotal)}</dd>
                    </div>
                  </dl>

                  {errorMessage && (
                    <p className="rounded-lg bg-red-50 px-3 py-2 text-xs text-red-700">
                      {errorMessage}
                    </p>
                  )}
                </div>
              )}
            </div>

            {!confirmedId && (
              <div className="flex items-center justify-between border-t border-slate-200 px-5 py-4">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={() => setStep((prev) => (prev - 1) as 1 | 2 | 3)}
                    className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    Back
                  </button>
                ) : (
                  <div className="text-xs text-slate-500">
                    Est.{" "}
                    <span className="font-bold text-slate-900">
                      {formatPKR(estimatedTotal)}
                    </span>
                  </div>
                )}

                {step < 3 ? (
                  <button
                    type="button"
                    onClick={() => setStep((prev) => (prev + 1) as 1 | 2 | 3)}
                    className="inline-flex items-center gap-1 rounded-xl bg-emerald-600 px-5 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
                  >
                    Next
                    <ChevronRight className="h-4 w-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    disabled={submitting}
                    onClick={handleConfirmBooking}
                    className="rounded-xl bg-emerald-600 px-5 py-2 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:opacity-60"
                  >
                    {submitting ? "Booking..." : "Confirm Booking"}
                  </button>
                )}
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

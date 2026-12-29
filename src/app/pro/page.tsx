"use client";

import { useMemo, useState } from "react";
import {
  BadgeCheck,
  Bell,
  Briefcase,
  CheckCircle2,
  Clock,
  MapPin,
  Navigation,
  Phone,
  Power,
  RotateCcw,
  Star,
  Wallet,
  X,
} from "lucide-react";
import { INITIAL_PRO_JOBS, INITIAL_PRO_PROFILE } from "@/data/proJobs";
import type { ProJobRequest, ProJobStatus } from "@/types";
import { cn, getInitials } from "@/lib/utils";

function formatRs(amount: number): string {
  return `Rs. ${new Intl.NumberFormat("en-PK", {
    maximumFractionDigits: 0,
  }).format(amount)}`;
}

const ACTIVE_STEPS: { key: ProJobStatus; label: string }[] = [
  { key: "accepted", label: "Accepted" },
  { key: "on-the-way", label: "On the Way" },
  { key: "arrived", label: "Arrived" },
  { key: "completed", label: "Completed" },
];

const STATUS_BADGE_MAP: Record<ProJobStatus, { label: string; className: string }> = {
  pending: {
    label: "New Request",
    className: "bg-amber-50 text-amber-700 ring-amber-200",
  },
  accepted: {
    label: "Accepted",
    className: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  },
  "on-the-way": {
    label: "On the Way",
    className: "bg-sky-50 text-sky-700 ring-sky-200",
  },
  arrived: {
    label: "Arrived",
    className: "bg-indigo-50 text-indigo-700 ring-indigo-200",
  },
  completed: {
    label: "Completed",
    className: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  },
  declined: {
    label: "Declined",
    className: "bg-slate-100 text-slate-600 ring-slate-200",
  },
};

export default function ProDashboardPage() {
  const [isOnline, setIsOnline] = useState(true);
  const [jobs, setJobs] = useState<ProJobRequest[]>(INITIAL_PRO_JOBS);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const pendingJobs = useMemo(
    () => jobs.filter((job) => job.status === "pending"),
    [jobs]
  );

  const activeJob = useMemo(
    () =>
      jobs.find(
        (job) =>
          job.status === "accepted" ||
          job.status === "on-the-way" ||
          job.status === "arrived"
      ) ?? null,
    [jobs]
  );

  const completedJobs = useMemo(
    () => jobs.filter((job) => job.status === "completed"),
    [jobs]
  );

  const sessionEarnings = useMemo(
    () => completedJobs.reduce((sum, job) => sum + job.farePKR, 0),
    [completedJobs]
  );

  const todayEarnings = INITIAL_PRO_PROFILE.baseTodayEarnings + sessionEarnings;
  const totalCompletedCount =
    INITIAL_PRO_PROFILE.baseCompletedJobs + completedJobs.length;

  function showNotice(message: string) {
    setToastMessage(message);
  }

  function handleAcceptJob(jobId: string) {
    if (activeJob) {
      showNotice("Complete your active job before accepting another request.");
      return;
    }
    const target = jobs.find((job) => job.id === jobId);
    setJobs((prev) =>
      prev.map((job) =>
        job.id === jobId ? { ...job, status: "accepted" } : job
      )
    );
    if (target) {
      showNotice(`Accepted "${target.serviceTitle}" in ${target.area}.`);
    }
  }

  function handleDeclineJob(jobId: string) {
    const target = jobs.find((job) => job.id === jobId);
    setJobs((prev) =>
      prev.map((job) =>
        job.id === jobId ? { ...job, status: "declined" } : job
      )
    );
    if (target) {
      showNotice(`Declined request for ${target.serviceTitle}.`);
    }
  }

  function handleAdvanceStatus(jobId: string, nextStatus: ProJobStatus) {
    const target = jobs.find((job) => job.id === jobId);
    setJobs((prev) =>
      prev.map((job) =>
        job.id === jobId ? { ...job, status: nextStatus } : job
      )
    );
    if (!target) return;

    if (nextStatus === "on-the-way") {
      showNotice(`Customer notified: You're on the way to ${target.address}.`);
    } else if (nextStatus === "arrived") {
      showNotice(`Marked as arrived at ${target.address}.`);
    } else if (nextStatus === "completed") {
      showNotice(
        `Job completed! ${formatRs(target.farePKR)} added to today's earnings.`
      );
    }
  }

  function handleResetJobs() {
    setJobs(INITIAL_PRO_JOBS);
    setToastMessage("Sample Karachi job requests restored.");
  }

  const activeStepIndex = activeJob
    ? ACTIVE_STEPS.findIndex((step) => step.key === activeJob.status)
    : -1;

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-8 sm:px-6 sm:py-10">
      {/* Top Availability Status Bar */}
      <section
        className={cn(
          "flex flex-col justify-between gap-4 rounded-2xl border p-5 transition sm:flex-row sm:items-center sm:p-6",
          isOnline
            ? "border-emerald-200 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white shadow-sm"
            : "border-slate-300 bg-slate-800 text-white shadow-sm"
        )}
      >
        <div className="flex items-start gap-3.5 sm:items-center">
          <div
            className={cn(
              "flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl",
              isOnline ? "bg-white/15" : "bg-white/10"
            )}
          >
            <Power className="h-6 w-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span
                className={cn(
                  "h-2.5 w-2.5 rounded-full",
                  isOnline
                    ? "animate-pulse bg-emerald-200 ring-4 ring-emerald-400/40"
                    : "bg-slate-400"
                )}
              />
              <h1 className="text-lg font-bold tracking-tight sm:text-xl">
                {isOnline
                  ? "You're Online — Receiving Karachi job requests"
                  : "You're Offline"}
              </h1>
            </div>
            <p className="mt-1 text-sm text-white/85">
              {isOnline
                ? `Active in ${INITIAL_PRO_PROFILE.area} & nearby areas · ${pendingJobs.length} open ${pendingJobs.length === 1 ? "request" : "requests"} waiting`
                : "Turn availability back on to receive new customer bookings in Karachi."}
            </p>
          </div>
        </div>

        <button
          type="button"
          role="switch"
          aria-checked={isOnline}
          onClick={() => {
            setIsOnline((prev) => !prev);
            setToastMessage(null);
          }}
          className={cn(
            "inline-flex shrink-0 items-center justify-center gap-3 rounded-full px-5 py-2.5 text-sm font-semibold transition",
            isOnline
              ? "bg-white text-emerald-700 hover:bg-emerald-50"
              : "bg-emerald-500 text-white hover:bg-emerald-400"
          )}
        >
          <span
            className={cn(
              "relative inline-flex h-6 w-11 items-center rounded-full transition",
              isOnline ? "bg-emerald-600" : "bg-slate-600"
            )}
          >
            <span
              className={cn(
                "inline-block h-4 w-4 transform rounded-full bg-white transition",
                isOnline ? "translate-x-6" : "translate-x-1"
              )}
            />
          </span>
          <span>{isOnline ? "Go Offline" : "Go Online"}</span>
        </button>
      </section>

      {/* Inline Status Notice */}
      {toastMessage && (
        <div
          role="status"
          className="flex items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800"
        >
          <span className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
            {toastMessage}
          </span>
          <button
            type="button"
            onClick={() => setToastMessage(null)}
            className="rounded-lg p-1 text-emerald-700 hover:bg-emerald-100"
            aria-label="Dismiss notification"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Quick KPI Cards (4-grid) */}
      <section id="earnings" className="scroll-mt-24">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Today&apos;s Earnings
              </span>
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <Wallet className="h-4 w-4" />
              </span>
            </div>
            <p className="mt-3 text-2xl font-bold text-slate-900">
              {formatRs(todayEarnings)}
            </p>
            <p className="mt-1 text-xs text-emerald-600">
              {sessionEarnings > 0
                ? `+${formatRs(sessionEarnings)} earned this session`
                : "Updated live on job completion"}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Pending Requests
              </span>
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                <Bell className="h-4 w-4" />
              </span>
            </div>
            <p className="mt-3 text-2xl font-bold text-slate-900">
              {isOnline ? pendingJobs.length : 0}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              {isOnline
                ? "Nearby Karachi inquiries"
                : "Paused while offline"}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Completed Jobs
              </span>
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <Briefcase className="h-4 w-4" />
              </span>
            </div>
            <p className="mt-3 text-2xl font-bold text-slate-900">
              {totalCompletedCount}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              {INITIAL_PRO_PROFILE.acceptanceRate}% acceptance rate
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Partner Rating
              </span>
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-50 text-amber-500">
                <Star className="h-4 w-4 fill-amber-400" />
              </span>
            </div>
            <p className="mt-3 text-2xl font-bold text-slate-900">
              {INITIAL_PRO_PROFILE.rating.toFixed(1)}{" "}
              <span className="text-lg text-amber-400">★</span>
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Based on {INITIAL_PRO_PROFILE.reviewCount} verified reviews
            </p>
          </div>
        </div>
      </section>

      {/* Active Job Panel */}
      {activeJob && (
        <section className="rounded-2xl border-2 border-emerald-500 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wide text-emerald-600">
                  Active Job
                </span>
                <span
                  className={cn(
                    "rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset",
                    STATUS_BADGE_MAP[activeJob.status].className
                  )}
                >
                  {STATUS_BADGE_MAP[activeJob.status].label}
                </span>
              </div>
              <h2 className="mt-1 text-xl font-bold text-slate-900">
                {activeJob.serviceTitle}
              </h2>
              <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-600">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-4 w-4 text-emerald-600" />
                  {activeJob.address}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Navigation className="h-3.5 w-3.5 text-slate-400" />
                  {activeJob.distanceKm} km · {activeJob.etaMins} mins
                </span>
              </p>
            </div>

            <div className="text-left sm:text-right">
              <p className="text-xs text-slate-500">Agreed Fare</p>
              <p className="text-2xl font-bold text-emerald-700">
                {formatRs(activeJob.farePKR)}
              </p>
            </div>
          </div>

          {/* Step Progression Indicator */}
          <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {ACTIVE_STEPS.map((step, index) => {
              const isReached = index <= activeStepIndex;
              return (
                <div
                  key={step.key}
                  className={cn(
                    "rounded-xl border px-3 py-2 text-center text-xs font-semibold transition",
                    isReached
                      ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                      : "border-slate-200 bg-slate-50 text-slate-400"
                  )}
                >
                  {index + 1}. {step.label}
                </div>
              );
            })}
          </div>

          <div className="mt-5 flex flex-col justify-between gap-4 border-t border-slate-100 pt-4 sm:flex-row sm:items-center">
            <div className="space-y-1 text-sm">
              <p className="font-semibold text-slate-900">
                {activeJob.customerName}{" "}
                <a
                  href={`tel:${activeJob.customerPhone}`}
                  className="ml-2 inline-flex items-center gap-1 text-xs font-medium text-emerald-600 hover:underline"
                >
                  <Phone className="h-3.5 w-3.5" />
                  {activeJob.customerPhone}
                </a>
              </p>
              <p className="text-xs text-slate-600">
                &ldquo;{activeJob.customerNote}&rdquo;
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {activeJob.status === "accepted" && (
                <button
                  type="button"
                  onClick={() => handleAdvanceStatus(activeJob.id, "on-the-way")}
                  className="w-full rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700 sm:w-auto"
                >
                  On the Way
                </button>
              )}
              {activeJob.status === "on-the-way" && (
                <button
                  type="button"
                  onClick={() => handleAdvanceStatus(activeJob.id, "arrived")}
                  className="w-full rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700 sm:w-auto"
                >
                  Arrived
                </button>
              )}
              {activeJob.status === "arrived" && (
                <button
                  type="button"
                  onClick={() => handleAdvanceStatus(activeJob.id, "completed")}
                  className="w-full rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700 sm:w-auto"
                >
                  Complete Job
                </button>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Incoming Job Requests Feed */}
      <section id="requests" className="scroll-mt-24 space-y-4">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-xl font-bold tracking-tight text-slate-900">
              Incoming Job Requests
            </h2>
            <p className="mt-0.5 text-sm text-slate-600">
              Review nearby Karachi bookings and accept jobs matching your route.
            </p>
          </div>

          {pendingJobs.length < INITIAL_PRO_JOBS.length && (
            <button
              type="button"
              onClick={handleResetJobs}
              className="inline-flex items-center gap-1.5 self-start rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 sm:self-auto"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Sample Requests
            </button>
          )}
        </div>

        {!isOnline ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-6 py-14 text-center">
            <Power className="h-9 w-9 text-slate-400" />
            <h3 className="mt-3 text-base font-semibold text-slate-900">
              You&apos;re currently offline
            </h3>
            <p className="mt-1 max-w-md text-sm text-slate-600">
              New Karachi job requests are paused. Toggle back online to view and
              accept incoming bookings.
            </p>
            <button
              type="button"
              onClick={() => setIsOnline(true)}
              className="mt-4 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
            >
              Go Online Now
            </button>
          </div>
        ) : pendingJobs.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-6 py-14 text-center">
            <CheckCircle2 className="h-9 w-9 text-emerald-500" />
            <h3 className="mt-3 text-base font-semibold text-slate-900">
              All caught up!
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              No pending job requests right now. New requests in Karachi will
              appear here automatically.
            </p>
            <button
              type="button"
              onClick={handleResetJobs}
              className="mt-4 inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              <RotateCcw className="h-4 w-4" />
              Load Sample Requests
            </button>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {pendingJobs.map((job) => (
              <article
                key={job.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-emerald-300 hover:shadow-sm"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="inline-flex items-center rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                        {job.categoryName}
                      </span>
                      <h3 className="mt-2 text-base font-bold text-slate-900">
                        {job.serviceTitle}
                      </h3>
                    </div>

                    <div className="text-right">
                      <p className="text-[11px] font-medium uppercase tracking-wide text-slate-400">
                        Est. Fare
                      </p>
                      <p className="text-lg font-bold text-emerald-700">
                        {formatRs(job.farePKR)}
                      </p>
                    </div>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-slate-600">
                    <span className="inline-flex items-center gap-1 font-medium text-slate-800">
                      <MapPin className="h-3.5 w-3.5 text-emerald-600" />
                      {job.address}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Navigation className="h-3.5 w-3.5 text-slate-400" />
                      {job.distanceKm} km · {job.etaMins} mins
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5 text-slate-400" />
                      {job.scheduledSlot}
                    </span>
                  </div>

                  <p className="mt-3 rounded-xl bg-slate-50 px-3.5 py-2.5 text-xs leading-relaxed text-slate-600">
                    <span className="font-semibold text-slate-800">
                      {job.customerName}:
                    </span>{" "}
                    {job.customerNote}
                  </p>
                </div>

                <div className="mt-4 flex flex-col gap-2 border-t border-slate-100 pt-4 sm:flex-row sm:items-center sm:justify-between">
                  <span className="text-[11px] text-slate-400">
                    Requested {job.requestedAgo}
                  </span>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleDeclineJob(job.id)}
                      className="flex-1 rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600 transition hover:border-red-300 hover:bg-red-50 hover:text-red-600 sm:flex-none"
                    >
                      Decline
                    </button>
                    <button
                      type="button"
                      onClick={() => handleAcceptJob(job.id)}
                      disabled={Boolean(activeJob)}
                      title={
                        activeJob
                          ? "Finish your active job first"
                          : "Accept this job"
                      }
                      className="flex-1 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50 sm:flex-none"
                    >
                      Accept Job
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Recently Completed Jobs (this session) */}
      {completedJobs.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-base font-bold text-slate-900">
            Completed This Session ({completedJobs.length})
          </h2>
          <div className="divide-y divide-slate-100 rounded-2xl border border-slate-200 bg-white">
            {completedJobs.map((job) => (
              <div
                key={job.id}
                className="flex flex-col justify-between gap-2 px-5 py-4 sm:flex-row sm:items-center"
              >
                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    {job.serviceTitle}
                  </p>
                  <p className="text-xs text-slate-500">
                    {job.customerName} · {job.address}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-sm font-bold text-emerald-700">
                  <CheckCircle2 className="h-4 w-4" />
                  +{formatRs(job.farePKR)}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Partner Profile Card */}
      <section
        id="profile"
        className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6"
      >
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-emerald-50 text-base font-bold text-emerald-700">
              {getInitials(INITIAL_PRO_PROFILE.name)}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-lg font-bold text-slate-900">
                  {INITIAL_PRO_PROFILE.name}
                </h2>
                {INITIAL_PRO_PROFILE.verified && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700">
                    <BadgeCheck className="h-3.5 w-3.5" />
                    CNIC Verified Pro
                  </span>
                )}
              </div>
              <p className="mt-0.5 text-sm text-slate-600">
                {INITIAL_PRO_PROFILE.businessName} ·{" "}
                {INITIAL_PRO_PROFILE.categoryName}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 text-xs text-slate-600">
            <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1.5 font-medium">
              <MapPin className="h-3.5 w-3.5 text-emerald-600" />
              Base Area: {INITIAL_PRO_PROFILE.area}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1.5 font-medium">
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
              {INITIAL_PRO_PROFILE.rating.toFixed(1)} ({INITIAL_PRO_PROFILE.reviewCount})
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}

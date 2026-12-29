"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { MapPin, Wrench } from "lucide-react";
import { useAppMode } from "@/components/layout/ModeContext";
import { cn } from "@/lib/utils";

const CUSTOMER_LINKS = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/bookings", label: "My Bookings" },
] as const;

const PRO_LINKS = [
  { href: "/pro", label: "Dashboard" },
  { href: "/pro#requests", label: "Job Requests" },
  { href: "/pro#earnings", label: "Earnings" },
  { href: "/pro#profile", label: "Profile" },
] as const;

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { mode, setMode } = useAppMode();

  const isProMode = pathname.startsWith("/pro") || mode === "pro";

  function switchToCustomer() {
    setMode("customer");
    router.push("/");
  }

  function switchToPro() {
    setMode("pro");
    router.push("/pro");
  }

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-2 px-3 sm:h-16 sm:px-6">
        <Link
          href={isProMode ? "/pro" : "/"}
          className="flex shrink-0 items-center gap-2 text-lg font-bold tracking-tight text-slate-900"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-600 text-white">
            <Wrench className="h-4 w-4" />
          </span>
          <span>
            Pak<span className="text-emerald-600">Fix</span>
          </span>
        </Link>

        {/* Navigation Links */}
        <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex">
          {isProMode
            ? PRO_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "transition hover:text-emerald-600",
                    link.href === "/pro" && pathname === "/pro"
                      ? "text-emerald-600"
                      : ""
                  )}
                >
                  {link.label}
                </Link>
              ))
            : CUSTOMER_LINKS.map((link) => {
                const isActive =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "transition hover:text-emerald-600",
                      isActive ? "text-emerald-600" : ""
                    )}
                  >
                    {link.label}
                  </Link>
                );
              })}
        </nav>

        {/* Right Controls: Mode Switcher + Context Action */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <div
            role="group"
            aria-label="Switch between Customer and Pro mode"
            className="inline-flex items-center rounded-full border border-slate-200 bg-slate-100 p-0.5"
          >
            <button
              type="button"
              aria-pressed={!isProMode}
              onClick={switchToCustomer}
              className={cn(
                "rounded-full px-2 py-1.5 text-[11px] font-semibold transition sm:px-3 sm:text-xs",
                !isProMode
                  ? "bg-emerald-600 text-white shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              )}
            >
              Customer
            </button>
            <button
              type="button"
              aria-pressed={isProMode}
              onClick={switchToPro}
              className={cn(
                "rounded-full px-2 py-1.5 text-[11px] font-semibold transition sm:px-3 sm:text-xs",
                isProMode
                  ? "bg-emerald-600 text-white shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              )}
            >
              Pro Mode
            </button>
          </div>

          {!isProMode ? (
            <>
              <span className="hidden items-center gap-1 rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700 lg:inline-flex">
                <MapPin className="h-3.5 w-3.5 text-emerald-600" />
                Karachi
              </span>
              <Link
                href="/services"
                className="hidden rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-emerald-700 sm:inline-flex"
              >
                Book Now
              </Link>
            </>
          ) : (
            <span className="hidden items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-inset ring-emerald-200 sm:inline-flex">
              <MapPin className="h-3.5 w-3.5" />
              Partner · Karachi
            </span>
          )}
        </div>
      </div>
    </header>
  );
}

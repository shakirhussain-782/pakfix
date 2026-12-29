import Link from "next/link";
import { Wrench } from "lucide-react";
import { KARACHI_FOOTER_HUBS } from "@/data/areas";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-slate-200 bg-slate-50 pb-20 md:pb-0">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-[1.1fr_0.9fr_1.5fr]">
          <div>
            <Link
              href="/"
              className="flex items-center gap-2 text-base font-bold text-slate-900"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-md bg-emerald-600 text-white">
                <Wrench className="h-3.5 w-3.5" />
              </span>
              PakFix
            </Link>
            <p className="mt-3 text-sm text-slate-600">
              Trusted home services and instant booking across Karachi — from AC
              repair to electrical and plumbing fixes.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-900">
              Popular Services
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li>
                <Link
                  href="/services?category=ac-repair"
                  className="transition hover:text-emerald-600"
                >
                  AC Repair
                </Link>
              </li>
              <li>
                <Link
                  href="/services?category=electrician"
                  className="transition hover:text-emerald-600"
                >
                  Electrician
                </Link>
              </li>
              <li>
                <Link
                  href="/services?category=plumber"
                  className="transition hover:text-emerald-600"
                >
                  Plumber
                </Link>
              </li>
              <li>
                <Link
                  href="/services?category=cleaning"
                  className="transition hover:text-emerald-600"
                >
                  Home Cleaning
                </Link>
              </li>
            </ul>
          </div>

          <div className="sm:col-span-2 lg:col-span-1">
            <h3 className="text-sm font-semibold text-slate-900">
              Karachi Coverage
            </h3>
            <ul className="mt-3 grid grid-cols-1 gap-x-6 gap-y-2 text-sm text-slate-600 sm:grid-cols-2">
              {KARACHI_FOOTER_HUBS.map((hub) => (
                <li key={hub.label}>
                  <Link
                    href={`/services?area=${encodeURIComponent(hub.areaParam)}`}
                    className="transition hover:text-emerald-600"
                  >
                    {hub.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/services"
              className="mt-3 inline-flex items-center text-xs font-semibold text-emerald-600 transition hover:text-emerald-700"
            >
              View all areas →
            </Link>
          </div>
        </div>

        <div className="mt-8 border-t border-slate-200 pt-6 text-center text-xs text-slate-500">
          © 2026 PakFix. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

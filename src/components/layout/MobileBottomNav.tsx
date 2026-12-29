"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Briefcase,
  CalendarCheck,
  Home,
  LayoutDashboard,
  Search,
  Wallet,
} from "lucide-react";
import { useAppMode } from "@/components/layout/ModeContext";
import { cn } from "@/lib/utils";

const CUSTOMER_ITEMS = [
  { href: "/", label: "Home", icon: Home },
  { href: "/services", label: "Services", icon: Search },
  { href: "/bookings", label: "Bookings", icon: CalendarCheck },
] as const;

const PRO_ITEMS = [
  { href: "/pro", label: "Dashboard", icon: LayoutDashboard },
  { href: "/pro#requests", label: "Requests", icon: Briefcase },
  { href: "/pro#earnings", label: "Earnings", icon: Wallet },
] as const;

export default function MobileBottomNav() {
  const pathname = usePathname();
  const { mode } = useAppMode();
  const isProMode = pathname.startsWith("/pro") || mode === "pro";

  const items = isProMode ? PRO_ITEMS : CUSTOMER_ITEMS;

  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 backdrop-blur md:hidden"
    >
      <div className="mx-auto grid h-16 max-w-md grid-cols-3">
        {items.map(({ href, label, icon: Icon }) => {
          const isActive =
            href === "/" || href === "/pro"
              ? pathname === href
              : pathname.startsWith(href.split("#")[0]) && !href.includes("#");

          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex flex-col items-center justify-center gap-1 text-xs font-medium transition",
                isActive
                  ? "text-emerald-600"
                  : "text-slate-500 hover:text-slate-900"
              )}
            >
              <Icon className="h-5 w-5" />
              <span>{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

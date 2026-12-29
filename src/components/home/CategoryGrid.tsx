import Link from "next/link";
import {
  AppWindow,
  BatteryCharging,
  Blinds,
  BrickWall,
  Bug,
  Car,
  CarFront,
  Cctv,
  Droplets,
  Fence,
  Flame,
  GlassWater,
  GraduationCap,
  Grid3x3,
  Hammer,
  Layers,
  Paintbrush,
  Scissors,
  Settings,
  Snowflake,
  Sofa,
  Sparkles,
  Sprout,
  Stethoscope,
  Sun,
  Truck,
  Umbrella,
  UserRound,
  Waves,
  Wifi,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { SERVICE_CATEGORIES } from "@/data/categories";
import { formatPKR } from "@/lib/utils";

export const CATEGORY_ICON_MAP: Record<string, LucideIcon> = {
  Snowflake,
  Zap,
  Droplets,
  Sparkles,
  Wrench,
  Paintbrush,
  Hammer,
  Settings,
  Sun,
  Bug,
  Cctv,
  Car,
  Waves,
  GlassWater,
  Blinds,
  AppWindow,
  Flame,
  BatteryCharging,
  CarFront,
  Sofa,
  Layers,
  Grid3x3,
  Fence,
  Wifi,
  Umbrella,
  Sprout,
  BrickWall,
  Truck,
  Scissors,
  UserRound,
  Stethoscope,
  GraduationCap,
};

export default function CategoryGrid() {
  const topCategories = SERVICE_CATEGORIES.slice(0, 12);

  return (
    <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">
            Browse by Service
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Pick a category to compare verified technicians near you.
          </p>
        </div>
        <Link
          href="/services"
          className="text-sm font-semibold text-emerald-600 hover:text-emerald-700"
        >
          View all services →
        </Link>
      </div>

      <div className="mt-8 grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {topCategories.map((category) => {
          const Icon = CATEGORY_ICON_MAP[category.icon] ?? Wrench;

          return (
            <Link
              key={category.id}
              href={`/services?category=${category.slug}`}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-emerald-300 hover:shadow-sm"
            >
              <div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 transition group-hover:bg-emerald-600 group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </div>

                <h3 className="mt-4 text-base font-semibold text-slate-900">
                  {category.name}
                </h3>
                <p className="mt-1 line-clamp-2 text-sm text-slate-600">
                  {category.description}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-500">
                <span>From {formatPKR(category.startingPrice)}</span>
                <span>{category.providerCount} pros</span>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

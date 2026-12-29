"use client";

import { SlidersHorizontal } from "lucide-react";
import { KARACHI_AREA_GROUPS } from "@/data/areas";
import { SERVICE_CATEGORIES } from "@/data/categories";

export interface FilterValues {
  category: string;
  area: string;
  availableOnly: boolean;
  minRating: number;
}

interface FilterSidebarProps {
  filters: FilterValues;
  onChange: (next: FilterValues) => void;
  onReset: () => void;
}

export default function FilterSidebar({
  filters,
  onChange,
  onReset,
}: FilterSidebarProps) {
  return (
    <aside className="w-full min-w-0 rounded-2xl border border-slate-200 bg-white p-5">
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <h2 className="flex items-center gap-2 text-sm font-semibold text-slate-900">
          <SlidersHorizontal className="h-4 w-4 text-emerald-600" />
          Filters
        </h2>
        <button
          type="button"
          onClick={onReset}
          className="text-xs font-medium text-emerald-600 hover:text-emerald-700"
        >
          Reset
        </button>
      </div>

      <div className="mt-4 space-y-5">
        <div>
          <label
            htmlFor="filter-category"
            className="block text-xs font-semibold uppercase tracking-wide text-slate-500"
          >
            Category
          </label>
          <select
            id="filter-category"
            value={filters.category}
            onChange={(e) => onChange({ ...filters, category: e.target.value })}
            className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-800 focus:border-emerald-500 focus:outline-none"
          >
            <option value="">All Categories</option>
            {SERVICE_CATEGORIES.map((category) => (
              <option key={category.id} value={category.slug}>
                {category.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="filter-area"
            className="block text-xs font-semibold uppercase tracking-wide text-slate-500"
          >
            Karachi Area
          </label>
          <select
            id="filter-area"
            value={filters.area}
            onChange={(e) => onChange({ ...filters, area: e.target.value })}
            className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-800 focus:border-emerald-500 focus:outline-none"
          >
            <option value="">All Karachi Areas</option>
            {KARACHI_AREA_GROUPS.map((group) => (
              <optgroup key={group.zone} label={group.zone}>
                {group.areas.map((area) => (
                  <option key={area} value={area}>
                    {area}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="filter-rating"
            className="block text-xs font-semibold uppercase tracking-wide text-slate-500"
          >
            Minimum Rating
          </label>
          <select
            id="filter-rating"
            value={String(filters.minRating)}
            onChange={(e) =>
              onChange({ ...filters, minRating: Number(e.target.value) })
            }
            className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-800 focus:border-emerald-500 focus:outline-none"
          >
            <option value="0">Any rating</option>
            <option value="4">4.0 &amp; up</option>
            <option value="4.5">4.5 &amp; up</option>
            <option value="4.8">4.8 &amp; up</option>
          </select>
        </div>

        <label className="flex cursor-pointer items-center gap-2.5 text-sm text-slate-700">
          <input
            type="checkbox"
            checked={filters.availableOnly}
            onChange={(e) =>
              onChange({ ...filters, availableOnly: e.target.checked })
            }
            className="h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
          />
          Available today
        </label>
      </div>
    </aside>
  );
}

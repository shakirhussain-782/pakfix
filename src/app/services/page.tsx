"use client";

import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, Wrench, X } from "lucide-react";
import { CATEGORY_ICON_MAP } from "@/components/home/CategoryGrid";
import FilterSidebar, {
  type FilterValues,
} from "@/components/services/FilterSidebar";
import ProviderCard from "@/components/services/ProviderCard";
import BookingDrawer from "@/components/booking/BookingDrawer";
import { matchesKarachiArea } from "@/data/areas";
import { SERVICE_CATEGORIES, SERVICE_GROUPS } from "@/data/categories";
import { PROVIDERS } from "@/data/providers";
import type { Provider, ServiceGroup } from "@/types";
import { cn, formatPKR } from "@/lib/utils";

type GroupTab = "All" | ServiceGroup;
const GROUP_TABS: readonly GroupTab[] = ["All", ...SERVICE_GROUPS];

function ServicesListingContent() {
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("q") ?? "");
  const [serviceSearch, setServiceSearch] = useState("");
  const [activeGroup, setActiveGroup] = useState<GroupTab>("All");
  const [filters, setFilters] = useState<FilterValues>({
    category: searchParams.get("category") ?? "",
    area: searchParams.get("area") ?? "",
    availableOnly: false,
    minRating: 0,
  });
  const [selectedProvider, setSelectedProvider] = useState<Provider | null>(
    null
  );

  const visibleCategories = useMemo(() => {
    const normalized = serviceSearch.trim().toLowerCase();

    return SERVICE_CATEGORIES.filter((cat) => {
      if (activeGroup !== "All" && cat.group !== activeGroup) {
        return false;
      }
      if (normalized) {
        const haystack = `${cat.name} ${cat.description} ${cat.group}`.toLowerCase();
        if (!haystack.includes(normalized)) {
          return false;
        }
      }
      return true;
    });
  }, [activeGroup, serviceSearch]);

  const activeGroupSlugs = useMemo(() => {
    if (activeGroup === "All") {
      return null;
    }
    return new Set(
      SERVICE_CATEGORIES.filter((cat) => cat.group === activeGroup).map(
        (cat) => cat.slug
      )
    );
  }, [activeGroup]);

  const filteredProviders = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return PROVIDERS.filter((provider) => {
      if (filters.category && provider.categorySlug !== filters.category) {
        return false;
      }
      if (
        !filters.category &&
        activeGroupSlugs &&
        !activeGroupSlugs.has(provider.categorySlug)
      ) {
        return false;
      }
      if (
        filters.area &&
        !matchesKarachiArea(provider.area, provider.areasCovered, filters.area)
      ) {
        return false;
      }
      if (filters.availableOnly && !provider.availableToday) {
        return false;
      }
      if (filters.minRating > 0 && provider.rating < filters.minRating) {
        return false;
      }
      if (normalizedQuery) {
        const haystack = [
          provider.name,
          provider.businessName,
          provider.categoryName,
          provider.area,
          ...provider.skills,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(normalizedQuery)) {
          return false;
        }
      }
      return true;
    });
  }, [activeGroupSlugs, filters, query]);

  function handleGroupChange(tab: GroupTab) {
    setActiveGroup(tab);
    if (tab !== "All" && filters.category) {
      const stillInGroup = SERVICE_CATEGORIES.some(
        (cat) => cat.slug === filters.category && cat.group === tab
      );
      if (!stillInGroup) {
        setFilters((prev) => ({ ...prev, category: "" }));
      }
    }
  }

  function handleCategoryToggle(slug: string) {
    setFilters((prev) => ({
      ...prev,
      category: prev.category === slug ? "" : slug,
    }));
  }

  function handleSidebarChange(next: FilterValues) {
    setFilters(next);
    if (next.category) {
      const match = SERVICE_CATEGORIES.find((cat) => cat.slug === next.category);
      if (match && activeGroup !== "All" && match.group !== activeGroup) {
        setActiveGroup("All");
      }
    }
  }

  function handleReset() {
    setQuery("");
    setServiceSearch("");
    setActiveGroup("All");
    setFilters({
      category: "",
      area: "",
      availableOnly: false,
      minRating: 0,
    });
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            All Home Services
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Explore all {SERVICE_CATEGORIES.length} doorstep service categories
            across Karachi or filter providers below.
          </p>
        </div>

        <label className="flex w-full items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 sm:w-72">
          <Search className="h-4 w-4 shrink-0 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search providers or skills..."
            className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
          />
        </label>
      </div>

      {/* Category Group Filter Pills + Instant Search Services Input */}
      <div className="mt-6 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div
          className="flex flex-wrap items-center gap-2"
          role="tablist"
          aria-label="Filter service categories by group"
        >
          {GROUP_TABS.map((tab) => {
            const isActive = activeGroup === tab;
            const count =
              tab === "All"
                ? SERVICE_CATEGORIES.length
                : SERVICE_CATEGORIES.filter((cat) => cat.group === tab).length;

            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleGroupChange(tab)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition",
                  isActive
                    ? "bg-emerald-600 text-white shadow-xs"
                    : "border border-slate-200 bg-white text-slate-700 hover:border-emerald-300 hover:text-emerald-700"
                )}
              >
                <span>{tab}</span>
                <span
                  className={cn(
                    "rounded-full px-1.5 py-0.5 text-xs",
                    isActive
                      ? "bg-emerald-500 text-white"
                      : "bg-slate-100 text-slate-500"
                  )}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <label className="flex w-full items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 shadow-xs focus-within:border-emerald-500 focus-within:ring-2 focus-within:ring-emerald-500/15 lg:w-64">
          <Search className="h-4 w-4 shrink-0 text-emerald-600" />
          <input
            type="text"
            value={serviceSearch}
            onChange={(e) => setServiceSearch(e.target.value)}
            placeholder="Search services..."
            aria-label="Search services"
            className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
          />
          {serviceSearch && (
            <button
              type="button"
              onClick={() => setServiceSearch("")}
              aria-label="Clear service search"
              className="text-slate-400 hover:text-slate-600"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </label>
      </div>

      {/* All 32 Service Categories Grid */}
      {visibleCategories.length === 0 ? (
        <div className="mt-6 flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-6 py-12 text-center">
          <p className="text-sm font-semibold text-slate-900">
            No services match &ldquo;{serviceSearch}&rdquo;
          </p>
          <p className="mt-1 text-xs text-slate-600">
            Try searching another keyword like geyser, tutor, sofa, or Wi-Fi.
          </p>
          <button
            type="button"
            onClick={() => {
              setServiceSearch("");
              setActiveGroup("All");
            }}
            className="mt-3 rounded-lg bg-emerald-600 px-4 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700"
          >
            Show all {SERVICE_CATEGORIES.length} services
          </button>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {visibleCategories.map((category) => {
            const Icon = CATEGORY_ICON_MAP[category.icon] ?? Wrench;
            const isSelected = filters.category === category.slug;

            return (
              <button
                key={category.id}
                type="button"
                onClick={() => handleCategoryToggle(category.slug)}
                className={cn(
                  "group flex flex-col justify-between rounded-2xl border bg-white p-5 text-left transition hover:shadow-sm",
                  isSelected
                    ? "border-emerald-500 ring-2 ring-emerald-500/20"
                    : "border-slate-200 hover:border-emerald-300"
                )}
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div
                      className={cn(
                        "flex h-10 w-10 items-center justify-center rounded-xl transition",
                        isSelected
                          ? "bg-emerald-600 text-white"
                          : "bg-emerald-50 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white"
                      )}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-600">
                      {category.group}
                    </span>
                  </div>

                  <h2 className="mt-4 text-base font-semibold text-slate-900">
                    {category.name}
                  </h2>
                  <p className="mt-1 line-clamp-2 text-sm text-slate-600">
                    {category.description}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-500">
                  <span>From {formatPKR(category.startingPrice)}</span>
                  <span>{category.providerCount} pros</span>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Providers Section */}
      <div className="mt-12 border-t border-slate-200 pt-8">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-xl font-bold tracking-tight text-slate-900">
              {filters.category
                ? `${
                    SERVICE_CATEGORIES.find(
                      (cat) => cat.slug === filters.category
                    )?.name ?? "Filtered"
                  } Providers`
                : activeGroup === "All"
                  ? "Verified Service Providers"
                  : `${activeGroup} Providers`}
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Showing {filteredProviders.length} verified{" "}
              {filteredProviders.length === 1 ? "provider" : "providers"} in
              Karachi.
            </p>
          </div>

          {filters.category && (
            <button
              type="button"
              onClick={() => setFilters((prev) => ({ ...prev, category: "" }))}
              className="text-sm font-medium text-emerald-600 hover:text-emerald-700"
            >
              Show all categories
            </button>
          )}
        </div>

        <div className="mt-6 grid min-w-0 gap-6 lg:grid-cols-[260px_1fr]">
          <FilterSidebar
            filters={filters}
            onChange={handleSidebarChange}
            onReset={handleReset}
          />

          {filteredProviders.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-6 py-16 text-center">
              <p className="text-base font-semibold text-slate-900">
                No matching providers found
              </p>
              <p className="mt-1 text-sm text-slate-600">
                Try clearing your filters or searching another Karachi area.
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="mt-4 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid w-full max-w-full min-w-0 gap-4 md:grid-cols-2">
              {filteredProviders.map((provider) => (
                <ProviderCard
                  key={provider.id}
                  provider={provider}
                  onBook={setSelectedProvider}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      <BookingDrawer
        provider={selectedProvider}
        isOpen={Boolean(selectedProvider)}
        onClose={() => setSelectedProvider(null)}
      />
    </div>
  );
}

export default function ServicesPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl px-4 py-12 text-sm text-slate-500 sm:px-6">
          Loading services...
        </div>
      }
    >
      <ServicesListingContent />
    </Suspense>
  );
}

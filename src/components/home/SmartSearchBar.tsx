"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { MapPin, Search } from "lucide-react";
import { KARACHI_AREA_GROUPS } from "@/data/areas";

export default function SmartSearchBar() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [area, setArea] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query.trim());
    if (area) params.set("area", area);

    const qs = params.toString();
    router.push(qs ? `/services?${qs}` : "/services");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto flex w-full max-w-3xl flex-col gap-2 rounded-2xl border border-slate-200 bg-white p-2 shadow-sm sm:flex-row sm:items-center"
    >
      <label className="flex flex-1 items-center gap-2 rounded-xl px-3 py-2">
        <Search className="h-4 w-4 shrink-0 text-slate-400" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search AC repair, electrician, plumber..."
          className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
        />
      </label>

      <div className="hidden h-7 w-px bg-slate-200 sm:block" />

      <label className="flex items-center gap-2 rounded-xl px-3 py-2 sm:w-56">
        <MapPin className="h-4 w-4 shrink-0 text-emerald-600" />
        <select
          value={area}
          onChange={(e) => setArea(e.target.value)}
          className="w-full bg-transparent text-sm text-slate-700 focus:outline-none"
        >
          <option value="">All Karachi Areas</option>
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
      </label>

      <button
        type="submit"
        className="rounded-xl bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
      >
        Find Pros
      </button>
    </form>
  );
}

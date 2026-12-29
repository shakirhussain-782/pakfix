import Link from "next/link";
import { BadgeCheck, Clock, MapPin, Star } from "lucide-react";
import type { Provider } from "@/types";
import { formatPKR, getInitials } from "@/lib/utils";

interface ProviderCardProps {
  provider: Provider;
  onBook?: (provider: Provider) => void;
}

export default function ProviderCard({ provider, onBook }: ProviderCardProps) {
  return (
    <article className="flex w-full max-w-full min-w-0 flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-emerald-300 hover:shadow-sm">
      <div>
        <div className="flex items-start gap-3.5">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-sm font-bold text-emerald-700">
            {getInitials(provider.name)}
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5">
              <h3 className="truncate text-base font-semibold text-slate-900">
                {provider.businessName}
              </h3>
              {provider.verified && (
                <BadgeCheck
                  className="h-4 w-4 shrink-0 text-emerald-600"
                  aria-label="Verified provider"
                />
              )}
            </div>
            <p className="text-sm text-slate-600">
              {provider.name} · {provider.categoryName}
            </p>
          </div>
        </div>

        <p className="mt-3 line-clamp-2 text-sm text-slate-600">
          {provider.bio}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-600">
          <span className="inline-flex items-center gap-1 font-medium text-slate-900">
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            {provider.rating.toFixed(1)} ({provider.reviewCount})
          </span>
          <span className="inline-flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5 text-slate-400" />
            {provider.area}
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5 text-slate-400" />
            ETA {provider.responseTime}
          </span>
        </div>
      </div>

      <div className="mt-5 flex flex-col items-stretch justify-between gap-3 border-t border-slate-100 pt-4 min-[390px]:flex-row min-[390px]:items-center">
        <div>
          <p className="text-xs text-slate-500">Starts at</p>
          <p className="text-sm font-bold text-slate-900">
            {formatPKR(provider.hourlyRate)}
            <span className="text-xs font-normal text-slate-500">/hr</span>
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2 min-[390px]:flex min-[390px]:items-center">
          <Link
            href={`/providers/${provider.id}`}
            className="rounded-lg border border-slate-200 px-3 py-2 text-center text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            View Profile
          </Link>
          {onBook ? (
            <button
              type="button"
              onClick={() => onBook(provider)}
              className="rounded-lg bg-emerald-600 px-3.5 py-2 text-center text-xs font-semibold text-white transition hover:bg-emerald-700"
            >
              Book Now
            </button>
          ) : (
            <Link
              href={`/providers/${provider.id}`}
              className="rounded-lg bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-emerald-700"
            >
              Book Now
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}

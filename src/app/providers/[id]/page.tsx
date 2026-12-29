import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  BadgeCheck,
  Briefcase,
  Clock,
  MapPin,
  Star,
} from "lucide-react";
import PriceEstimator from "@/components/booking/PriceEstimator";
import { getProviderById, PROVIDERS } from "@/data/providers";
import { formatDate, formatPKR, getInitials } from "@/lib/utils";

export function generateStaticParams() {
  return PROVIDERS.map((provider) => ({ id: provider.id }));
}

export default async function ProviderProfilePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const provider = getProviderById(id);

  if (!provider) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <Link
        href="/services"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-emerald-600"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to providers
      </Link>

      <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_340px]">
        <div className="space-y-8">
          <section className="rounded-2xl border border-slate-200 bg-white p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-emerald-50 text-lg font-bold text-emerald-700">
                {getInitials(provider.name)}
              </div>
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-2xl font-bold text-slate-900">
                    {provider.businessName}
                  </h1>
                  {provider.verified && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700">
                      <BadgeCheck className="h-3.5 w-3.5" />
                      Verified
                    </span>
                  )}
                </div>
                <p className="mt-1 text-sm text-slate-600">
                  {provider.name} · {provider.categoryName}
                </p>

                <div className="mt-4 flex flex-wrap gap-4 text-xs text-slate-600">
                  <span className="inline-flex items-center gap-1 font-medium text-slate-900">
                    <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                    {provider.rating.toFixed(1)} ({provider.reviewCount} reviews)
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Briefcase className="h-4 w-4 text-slate-400" />
                    {provider.completedJobs} jobs done
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-4 w-4 text-slate-400" />
                    Avg ETA {provider.responseTime}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-4 w-4 text-slate-400" />
                    {provider.areasCovered.join(", ")}
                  </span>
                </div>
              </div>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-slate-600">
              {provider.bio}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {provider.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700"
                >
                  {skill}
                </span>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="text-lg font-bold text-slate-900">Service Pricing</h2>
            <div className="mt-4 divide-y divide-slate-100">
              {provider.pricing.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col justify-between gap-2 py-4 sm:flex-row sm:items-center"
                >
                  <div>
                    <h3 className="text-sm font-semibold text-slate-900">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-slate-600">
                      {item.description}
                    </p>
                  </div>
                  <div className="text-left sm:text-right">
                    <p className="text-sm font-bold text-slate-900">
                      {formatPKR(item.price)}
                    </p>
                    <p className="text-xs text-slate-500">{item.unit}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="text-lg font-bold text-slate-900">
              Customer Reviews ({provider.reviews.length})
            </h2>
            <div className="mt-4 space-y-4">
              {provider.reviews.map((review) => (
                <article
                  key={review.id}
                  className="rounded-xl border border-slate-100 bg-slate-50 p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        {review.authorName}
                      </p>
                      <p className="text-xs text-slate-500">
                        {review.area} · {review.serviceName}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-800">
                      <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                      {review.rating.toFixed(1)}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-slate-600">{review.comment}</p>
                  <p className="mt-2 text-[11px] text-slate-400">
                    {formatDate(review.createdAt)}
                  </p>
                </article>
              ))}
            </div>
          </section>
        </div>

        <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
          <PriceEstimator
            visitFee={provider.visitFee}
            items={provider.pricing}
          />

          <Link
            href={`/services?category=${provider.categorySlug}&area=${encodeURIComponent(provider.area)}`}
            className="block w-full rounded-xl bg-emerald-600 px-4 py-3 text-center text-sm font-semibold text-white transition hover:bg-emerald-700"
          >
            Book Instant Visit
          </Link>
        </aside>
      </div>
    </div>
  );
}

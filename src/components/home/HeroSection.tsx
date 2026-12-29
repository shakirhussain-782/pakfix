import SmartSearchBar from "@/components/home/SmartSearchBar";

export default function HeroSection() {
  return (
    <section className="border-b border-slate-200 bg-gradient-to-b from-emerald-50/70 to-white">
      <div className="mx-auto max-w-6xl px-4 py-10 text-center sm:px-6 sm:py-16 lg:py-24">
        <span className="inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
          Now live across Karachi
        </span>

        <h1 className="mx-auto mt-5 max-w-3xl text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl">
          Book trusted home service pros in Karachi — in minutes.
        </h1>

        <p className="mx-auto mt-4 max-w-2xl text-base text-slate-600 sm:text-lg">
          Find verified electricians, plumbers, AC technicians, and deep cleaners
          in Clifton, DHA, Gulshan, and PECHS with upfront PKR pricing.
        </p>

        <div className="mt-8">
          <SmartSearchBar />
        </div>
      </div>
    </section>
  );
}

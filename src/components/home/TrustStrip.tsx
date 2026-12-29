import { BadgeCheck, Clock, ShieldCheck, Wallet } from "lucide-react";

const TRUST_ITEMS = [
  {
    icon: ShieldCheck,
    title: "CNIC Verified Pros",
    description: "Every technician is background-checked before listing.",
  },
  {
    icon: Wallet,
    title: "Upfront PKR Pricing",
    description: "Clear visit fees and service estimates before booking.",
  },
  {
    icon: Clock,
    title: "Same-Day Arrival",
    description: "Quick dispatch across major Karachi neighborhoods.",
  },
  {
    icon: BadgeCheck,
    title: "7-Day Service Guarantee",
    description: "Peace of mind on repairs completed through PakFix.",
  },
] as const;

export default function TrustStrip() {
  return (
    <section className="border-t border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TRUST_ITEMS.map(({ icon: Icon, title, description }) => (
            <div key={title} className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-emerald-600 shadow-xs ring-1 ring-slate-200">
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-slate-900">
                  {title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

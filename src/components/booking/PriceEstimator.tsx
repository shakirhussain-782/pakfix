"use client";

import { useState } from "react";
import { Calculator } from "lucide-react";
import type { ServicePricingItem } from "@/types";
import { formatPKR } from "@/lib/utils";

interface PriceEstimatorProps {
  visitFee: number;
  items: ServicePricingItem[];
  onEstimateSelect?: (serviceTitle: string, total: number) => void;
}

export default function PriceEstimator({
  visitFee,
  items,
  onEstimateSelect,
}: PriceEstimatorProps) {
  const [selectedId, setSelectedId] = useState(items[0]?.id ?? "");
  const [quantity, setQuantity] = useState(1);

  const selectedItem = items.find((item) => item.id === selectedId) ?? items[0];
  const serviceSubtotal = (selectedItem?.price ?? 0) * quantity;
  const total = serviceSubtotal + visitFee;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      <h3 className="flex items-center gap-2 text-sm font-semibold text-slate-900">
        <Calculator className="h-4 w-4 text-emerald-600" />
        Instant Price Estimator
      </h3>

      {items.length === 0 ? (
        <p className="mt-3 text-sm text-slate-600">
          Standard inspection fee is {formatPKR(visitFee)}. Final estimate is
          confirmed after on-site inspection.
        </p>
      ) : (
        <div className="mt-4 space-y-4">
          <div>
            <label
              htmlFor="estimator-service"
              className="block text-xs font-medium text-slate-600"
            >
              Select Service
            </label>
            <select
              id="estimator-service"
              value={selectedItem?.id ?? ""}
              onChange={(e) => setSelectedId(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-emerald-500 focus:outline-none"
            >
              {items.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.title} ({formatPKR(item.price)} {item.unit})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="estimator-qty"
              className="block text-xs font-medium text-slate-600"
            >
              Quantity / Units
            </label>
            <div className="mt-1.5 flex items-center gap-3">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-base font-medium text-slate-700 hover:bg-slate-50"
              >
                -
              </button>
              <span
                id="estimator-qty"
                className="w-8 text-center text-sm font-semibold text-slate-900"
              >
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-base font-medium text-slate-700 hover:bg-slate-50"
              >
                +
              </button>
            </div>
          </div>

          <dl className="space-y-2 border-t border-slate-100 pt-3 text-sm">
            <div className="flex justify-between text-slate-600">
              <dt>Service ({quantity}x)</dt>
              <dd>{formatPKR(serviceSubtotal)}</dd>
            </div>
            <div className="flex justify-between text-slate-600">
              <dt>Inspection / Visit Fee</dt>
              <dd>{formatPKR(visitFee)}</dd>
            </div>
            <div className="flex justify-between border-t border-slate-100 pt-2 font-bold text-slate-900">
              <dt>Estimated Total</dt>
              <dd>{formatPKR(total)}</dd>
            </div>
          </dl>

          {onEstimateSelect && selectedItem && (
            <button
              type="button"
              onClick={() => onEstimateSelect(selectedItem.title, total)}
              className="w-full rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
            >
              Continue with Estimate
            </button>
          )}
        </div>
      )}
    </div>
  );
}

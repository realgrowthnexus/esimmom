"use client";

import Link from "next/link";
import { useState } from "react";
import { formatData, formatDays, formatGbp } from "@/lib/money";

export type PickerPlan = {
  id: string;
  dataMb: number;
  validityDays: number;
  pricePence: number;
  pricePerGbPence: number | null;
  networks: string[];
  speed: string;
  hotspot: boolean;
};

/** Choose a plan from a list, then buy it from one summary box (yesim/saily pattern). */
export function PlanPicker({ plans, destination }: { plans: PickerPlan[]; destination: string }) {
  const best = [...plans].filter((p) => p.dataMb >= 5120).sort((a, b) => (a.pricePerGbPence ?? 1e9) - (b.pricePerGbPence ?? 1e9))[0];
  const [selectedId, setSelectedId] = useState(best?.id ?? plans[0]?.id);

  if (plans.length === 0) {
    return (
      <div className="panel text-center">
        <p className="font-semibold text-plum-900">Plans for {destination} are being updated.</p>
        <p className="mt-1 text-muted">
          Check back shortly or <Link href="/contact" className="font-semibold text-plum-700 underline">contact us</Link>.
        </p>
      </div>
    );
  }
  const selected = plans.find((p) => p.id === selectedId) ?? plans[0];

  return (
    <div className="panel p-4! sm:p-6!">
      <h2 className="px-1 text-xl font-bold text-plum-900">Choose your data plan</h2>
      <fieldset className="mt-4">
        <legend className="sr-only">Data plans for {destination}</legend>
        <div className="space-y-2">
          {plans.map((p) => {
            const on = p.id === selected.id;
            return (
              <label
                key={p.id}
                className={`relative flex cursor-pointer items-center gap-3 rounded-2xl px-4 py-3 transition-[background-color,box-shadow] duration-200 ${
                  on ? "bg-mint-50 ring-2 ring-mint-500" : "bg-canvas hover:bg-plum-50"
                }`}
              >
                <input type="radio" name="plan" value={p.id} checked={on} onChange={() => setSelectedId(p.id)} className="peer sr-only" />
                <span
                  aria-hidden
                  className={`grid h-5 w-5 shrink-0 place-items-center rounded-full border-2 transition-colors peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-mint-500 ${
                    on ? "border-mint-600 bg-mint-600" : "border-plum-600/40 bg-white"
                  }`}
                >
                  {on && <span className="h-1.5 w-1.5 rounded-full bg-white" />}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-bold text-plum-900">{formatData(p.dataMb)}</span>
                  <span className="block text-sm text-muted">{formatDays(p.validityDays)}</span>
                </span>
                {p.id === best?.id && <span className="rounded-full bg-mint-500 px-2.5 py-0.5 text-xs font-bold text-plum-950">Best value</span>}
                <span className="text-right font-display text-lg font-extrabold text-plum-900">{formatGbp(p.pricePence)}</span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="mt-5 rounded-2xl bg-plum-950 p-5 text-white">
        <dl className="grid grid-cols-3 gap-3 text-sm">
          <div>
            <dt className="text-plum-100/80">Network</dt>
            <dd className="font-semibold">{selected.networks[0] ?? "Local"}</dd>
          </div>
          <div>
            <dt className="text-plum-100/80">Speed</dt>
            <dd className="font-semibold">{selected.speed}</dd>
          </div>
          <div>
            <dt className="text-plum-100/80">Hotspot</dt>
            <dd className="font-semibold">{selected.hotspot ? "Allowed" : "No"}</dd>
          </div>
        </dl>
        <div className="mt-4 flex items-end justify-between gap-3 border-t border-white/15 pt-4">
          <div>
            <p className="text-sm text-plum-100/80">
              {formatData(selected.dataMb)}, {formatDays(selected.validityDays)}
            </p>
            <p className="font-display text-3xl font-extrabold">{formatGbp(selected.pricePence)}</p>
          </div>
          <Link href={`/checkout/${encodeURIComponent(selected.id)}`} className="btn-primary">
            Buy now
          </Link>
        </div>
      </div>
      <p className="mt-3 px-1 text-xs leading-5 text-muted">
        Prices in GBP including VAT. Data only: calls and texts stay on your UK SIM. Validity starts when the eSIM first connects in {destination}.
      </p>
    </div>
  );
}

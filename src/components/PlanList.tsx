import Link from "next/link";
import { formatData, formatDays, formatGbp } from "@/lib/money";
import type { RetailPlan } from "@/lib/pricing";

export function PlanList({ plans }: { plans: RetailPlan[] }) {
  if (plans.length === 0) {
    return (
      <div className="card p-6 text-center">
        <p className="font-semibold text-plum-900">Plans for this destination are being updated.</p>
        <p className="mt-1 text-muted">Please check back shortly or <Link href="/contact" className="font-semibold text-plum-700 underline">contact us</Link>.</p>
      </div>
    );
  }
  const best = [...plans].filter((p) => p.dataMb >= 5120).sort((a, b) => (a.pricePerGbPence ?? 1e9) - (b.pricePerGbPence ?? 1e9))[0];
  return (
    <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {plans.map((p) => (
        <li key={p.id} className={`card group relative flex flex-col p-5 transition-[border-color,box-shadow,translate] duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_24px_40px_-24px_rgb(29_21_48/0.5)] ${p.id === best?.id ? "border-2 border-mint-500" : "hover:border-plum-600/40"}`}>
          {p.id === best?.id && (
            <span className="absolute -top-3 left-4 rounded-full bg-mint-500 px-3 py-0.5 text-xs font-bold text-plum-950">Best value</span>
          )}
          <div className="flex items-baseline justify-between gap-2">
            <span className="font-display text-3xl font-extrabold text-plum-900">{formatData(p.dataMb)}</span>
            <span className="font-semibold text-muted">{formatDays(p.validityDays)}</span>
          </div>
          <dl className="mt-3 space-y-1 text-sm text-muted">
            <div className="flex justify-between gap-2"><dt>Network</dt><dd className="text-right text-ink">{p.networks.join(", ") || "Local network"}</dd></div>
            <div className="flex justify-between gap-2"><dt>Speed</dt><dd className="text-ink">{p.speed}</dd></div>
            <div className="flex justify-between gap-2"><dt>Hotspot</dt><dd className="text-ink">{p.hotspot ? "Allowed" : "No"}</dd></div>
          </dl>
          <div className="mt-4 flex items-end justify-between gap-3 border-t border-line pt-4">
            <div>
              <span className="block font-display text-3xl font-extrabold text-plum-700">{formatGbp(p.pricePence)}</span>
              {p.pricePerGbPence ? <span className="text-xs text-muted">{formatGbp(p.pricePerGbPence)} per GB</span> : null}
            </div>
            <Link href={`/checkout/${encodeURIComponent(p.id)}`} className="btn-primary px-4 py-2.5" aria-label={`Buy ${formatData(p.dataMb)} for ${formatDays(p.validityDays)}, ${formatGbp(p.pricePence)}`}>
              Buy now
            </Link>
          </div>
        </li>
      ))}
    </ul>
  );
}

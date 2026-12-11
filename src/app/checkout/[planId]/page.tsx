import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { FormSkeleton } from "@/components/Skeletons";
import { getCurrentCustomer } from "@/lib/auth/session";
import { getDestination } from "@/lib/catalog/destinations";
import { isStripeEnabled } from "@/lib/config";
import { formatData, formatDays, formatGbp } from "@/lib/money";
import { getRetailPlan } from "@/lib/pricing";
import { CheckoutForm } from "@/components/CheckoutForm";
import { Flag } from "@/components/Flag";

export const metadata: Metadata = { title: "Checkout", robots: { index: false } };

async function Checkout({ params }: { params: PageProps<"/checkout/[planId]">["params"] }) {
  const planId = decodeURIComponent((await params).planId);
  const plan = await getRetailPlan(planId);
  if (!plan) notFound();
  const d = getDestination(plan.destination);
  const me = await getCurrentCustomer();
  const testMode = !isStripeEnabled();

  return (
    <div className="grid gap-8 md:grid-cols-[1fr_1.1fr]">
      <section className="card h-fit p-6">
        <h2 className="mb-4 text-sm font-bold uppercase tracking-wide text-muted">Your plan</h2>
        <div className="flex items-center gap-3">
          {d && <Flag code={d.iso2} size={48} />}
          <div>
            <p className="text-xl font-extrabold text-plum-900">{d?.name ?? plan.destination}</p>
            <p className="text-muted">{formatData(plan.dataMb)} · {formatDays(plan.validityDays)}</p>
          </div>
        </div>
        <dl className="mt-5 space-y-2 border-t border-line pt-4 text-sm">
          <div className="flex justify-between"><dt className="text-muted">Network</dt><dd>{plan.networks.join(", ")}</dd></div>
          <div className="flex justify-between"><dt className="text-muted">Speed</dt><dd>{plan.speed}</dd></div>
          <div className="flex justify-between"><dt className="text-muted">Delivery</dt><dd>Instant QR code</dd></div>
          <div className="flex justify-between border-t border-line pt-3 text-lg font-extrabold text-plum-900"><dt>Total</dt><dd>{formatGbp(plan.pricePence)}</dd></div>
        </dl>
        <p className="mt-3 text-xs text-muted">Including VAT. No subscription, no hidden fees.</p>
        <Link href={`/esim/${plan.destination}`} className="mt-4 inline-block text-sm font-semibold text-plum-700 underline">Change plan</Link>
      </section>
      <section className="card p-6">
        <h2 className="mb-4 text-xl font-extrabold text-plum-900">Where should we send it?</h2>
        {!me && (
          <p className="mb-4 rounded-lg bg-plum-50 p-3 text-sm">
            Have an account? <Link href={`/account/login?next=${encodeURIComponent(`/checkout/${encodeURIComponent(plan.id)}`)}`} className="font-semibold text-plum-700 underline">Log in</Link> to save this eSIM to it. Or just continue as a guest.
          </p>
        )}
        <CheckoutForm planId={plan.id} priceLabel={formatGbp(plan.pricePence)} defaultEmail={me?.email} testMode={testMode} />
      </section>
    </div>
  );
}

export default function CheckoutPage({ params }: PageProps<"/checkout/[planId]">) {
  return (
    <div className="container-page max-w-5xl py-10">
      <h1 className="mb-6 text-3xl font-extrabold text-plum-900">Checkout</h1>
      <Suspense fallback={<FormSkeleton label="Loading checkout" />}>
        <Checkout params={params} />
      </Suspense>
    </div>
  );
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CardSkeleton } from "@/components/Skeletons";
import { mockPayAction } from "@/app/actions/checkout";
import { store } from "@/lib/db";
import { formatGbp } from "@/lib/money";

export const metadata: Metadata = { title: "Test payment", robots: { index: false } };

async function MockPay({ params, searchParams }: PageProps<"/checkout/mock/[orderId]">) {
  const { orderId } = await params;
  const t = (await searchParams).t;
  const order = await store().getOrder(orderId);
  if (!order || order.accessToken !== t || order.paymentMethod !== "mock") notFound();
  return (
    <div className="card p-6 text-center">
      <p className="mb-2 inline-block rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-900">TEST MODE · Stripe not configured</p>
      <h1 className="mt-2 text-2xl font-extrabold text-plum-900">Pay {formatGbp(order.amountPence)}</h1>
      <p className="mt-1 text-muted">{order.planName} · sent to {order.email}</p>
      <form action={mockPayAction} className="mt-6">
        <input type="hidden" name="orderId" value={order.id} />
        <input type="hidden" name="t" value={order.accessToken} />
        <button className="btn-primary w-full text-lg" type="submit">Simulate successful payment</button>
      </form>
      <p className="mt-3 text-xs text-muted">This page only exists in test mode. With Stripe keys set, customers go to Stripe Checkout instead.</p>
    </div>
  );
}

export default function Page(props: PageProps<"/checkout/mock/[orderId]">) {
  return (
    <div className="container-page max-w-md py-12">
      <Suspense fallback={<CardSkeleton label="Loading payment" />}>
        <MockPay {...props} />
      </Suspense>
    </div>
  );
}

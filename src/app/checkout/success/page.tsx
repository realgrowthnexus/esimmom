import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { store } from "@/lib/db";
import { markPaidAndFulfil, orderPath } from "@/lib/orders";
import { stripe } from "@/lib/payments/stripe";

export const metadata: Metadata = { title: "Payment received", robots: { index: false } };

// Stripe returns here after payment. We confirm the session server-side (never trust the URL alone),
// then fulfil if the webhook hasn't already, and show the order page.
async function Confirm({ searchParams }: { searchParams: PageProps<"/checkout/success">["searchParams"] }) {
  const sid = (await searchParams).session_id;
  if (typeof sid !== "string") redirect("/");
  const session = await stripe().checkout.sessions.retrieve(sid);
  const order = (await store().getOrderByStripeSession(sid)) ?? (session.metadata?.orderId ? await store().getOrder(session.metadata.orderId) : undefined);
  if (!order) {
    return <p className="card p-6">We couldn&apos;t find this order. If you were charged, please <Link href="/contact" className="font-semibold underline">contact us</Link>.</p>;
  }
  if (session.payment_status === "paid") await markPaidAndFulfil(order.id);
  redirect(orderPath(order));
}

export default function Page({ searchParams }: PageProps<"/checkout/success">) {
  return (
    <div className="container-page max-w-md py-12 text-center">
      <Suspense fallback={<p className="card p-6 font-semibold text-plum-900">Payment received. Preparing your eSIM…</p>}>
        <Confirm searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

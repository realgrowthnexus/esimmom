import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getCurrentCustomer, isAdmin } from "@/lib/auth/session";
import { getDestination } from "@/lib/catalog/destinations";
import { store } from "@/lib/db";
import { formatData, formatDays, formatGbp } from "@/lib/money";
import { qrSvg } from "@/lib/qr";
import { CopyField } from "@/components/CopyField";
import { Flag } from "@/components/Flag";
import { InstallTabs } from "@/components/InstallTabs";
import { OrderStatusBadge } from "@/components/OrderStatusBadge";

export const metadata: Metadata = { title: "Your eSIM", robots: { index: false, follow: false } };

async function OrderView({ params, searchParams }: PageProps<"/order/[id]">) {
  const { id } = await params;
  const t = (await searchParams).t;
  const order = await store().getOrder(id);
  if (!order) notFound();
  const me = await getCurrentCustomer();
  const allowed = order.accessToken === t || (me && (me.id === order.customerId || me.email === order.email)) || isAdmin(me);
  if (!allowed) notFound();

  const d = getDestination(order.destination);
  const svg = order.lpa ? await qrSvg(order.lpa) : null;

  return (
    <>
      <div className="flex flex-wrap items-center gap-4">
        {d && <Flag code={d.iso2} size={48} />}
        <div className="flex-1">
          <h1 className="text-3xl font-extrabold text-plum-900">
            {order.status === "fulfilled" ? "Your eSIM is ready" : "Your order"}
          </h1>
          <p className="text-muted">
            {d?.name ?? order.destination} · {formatData(order.dataMb)} · {formatDays(order.validityDays)} · {formatGbp(order.amountPence)}
          </p>
        </div>
        <OrderStatusBadge status={order.status} />
      </div>

      {order.status === "fulfilled" && svg ? (
        <div className="mt-8 grid gap-8 md:grid-cols-[auto_1fr]">
          <div className="card mx-auto w-fit p-5 text-center">
            <div className="h-64 w-64 [&>svg]:h-full [&>svg]:w-full" role="img" aria-label="eSIM QR code" dangerouslySetInnerHTML={{ __html: svg }} />
            <p className="mt-3 max-w-64 text-sm text-muted">Scan from another screen with your phone camera, or use the button below on your phone.</p>
            <a
              href={`https://esimsetup.apple.com/esim_qrcode_provisioning?carddata=${encodeURIComponent(order.lpa!)}`}
              className="btn-plum mt-4 w-full text-sm"
            >
              Install on this iPhone
            </a>
            <p className="mt-1 text-xs text-muted">iOS 17.4 or later</p>
          </div>
          <div className="space-y-6">
            <div className="card p-5">
              <h2 className="mb-3 text-lg font-bold text-plum-900">Install in 2 minutes</h2>
              <InstallTabs />
            </div>
            <div className="card space-y-3 p-5">
              <h2 className="text-lg font-bold text-plum-900">Can&apos;t scan? Install manually</h2>
              <CopyField label="SM-DP+ address" value={order.smdpAddress ?? ""} />
              <CopyField label="Activation code" value={order.activationCode ?? ""} />
              <p className="text-xs text-muted">ICCID {order.iccid} · Order {order.id.slice(0, 8).toUpperCase()}</p>
            </div>
            <p className="rounded-lg bg-mint-50 p-4 text-sm leading-6">
              <b>Tip:</b> install now on Wi-Fi. Your {formatDays(order.validityDays)} only start when the eSIM first connects in {d?.name ?? "your destination"}.
              {order.emailSentAt ? ` We've also emailed this to ${order.email}.` : ""}
            </p>
          </div>
        </div>
      ) : order.status === "pending_payment" ? (
        <div className="card mt-8 p-6">
          <p className="font-semibold">We haven&apos;t received payment for this order yet.</p>
          <Link href={`/esim/${order.destination}`} className="btn-primary mt-4">Back to plans</Link>
        </div>
      ) : (
        <div className="card mt-8 p-6">
          <meta httpEquiv="refresh" content="5" />
          <p className="font-semibold text-plum-900">Payment received. We&apos;re preparing your eSIM.</p>
          <p className="mt-1 text-muted">
            This page refreshes automatically, and we&apos;ll email {order.email} as soon as it&apos;s ready. If it takes more than 10 minutes,{" "}
            <Link href="/contact" className="font-semibold text-plum-700 underline">contact us</Link> with order {order.id.slice(0, 8).toUpperCase()}.
          </p>
        </div>
      )}

      <p className="mt-10 text-center text-sm text-muted">
        Save this page, or find it any time in <Link href="/account" className="font-semibold text-plum-700 underline">My eSIMs</Link> (log in with {order.email}).
      </p>
    </>
  );
}

export default function OrderPage(props: PageProps<"/order/[id]">) {
  return (
    <div className="container-page max-w-5xl py-10">
      <Suspense fallback={<div className="card h-96 animate-pulse" aria-label="Loading your eSIM" />}>
        <OrderView {...props} />
      </Suspense>
    </div>
  );
}

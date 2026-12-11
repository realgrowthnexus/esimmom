import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { Suspense } from "react";
import { CardSkeleton } from "@/components/Skeletons";
import { resendEmailAction, retryOrderAction } from "@/app/actions/admin";
import { getCurrentCustomer, isAdmin } from "@/lib/auth/session";
import { config, isResendEnabled, isStripeEnabled, isSupabaseEnabled } from "@/lib/config";
import { store } from "@/lib/db";
import { formatGbp } from "@/lib/money";
import { orderPath } from "@/lib/orders";
import { PROVIDERS } from "@/lib/providers";
import { OrderStatusBadge } from "@/components/OrderStatusBadge";

export const metadata: Metadata = { title: "Admin", robots: { index: false, follow: false } };

const dt = new Intl.DateTimeFormat("en-GB", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" });
const usd = (cents: number) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(cents / 100);

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="card p-4">
      <p className="text-sm text-muted">{label}</p>
      <p className="mt-1 text-2xl font-extrabold text-plum-900">{value}</p>
    </div>
  );
}

async function Admin() {
  const me = await getCurrentCustomer();
  if (!me) redirect("/account/login?next=/admin");
  if (!isAdmin(me)) notFound();

  const [orders, customers, statuses] = await Promise.all([
    store().listOrders(200),
    store().listCustomers(),
    Promise.all(Object.values(PROVIDERS).map((p) => p.status())),
  ]);
  const paid = orders.filter((o) => o.status === "fulfilled" || o.status === "paid" || o.status === "fulfilment_failed");
  const revenue = paid.reduce((s, o) => s + o.amountPence, 0);
  const cost = paid.reduce((s, o) => s + o.wholesaleUsdCents, 0);
  const failed = orders.filter((o) => o.status === "fulfilment_failed").length;

  const setup: [string, boolean, string][] = [
    ["Catalogue provider", true, config.provider],
    ["Payments", isStripeEnabled(), isStripeEnabled() ? (config.stripe.secretKey!.startsWith("sk_live") ? "Stripe LIVE" : "Stripe test mode") : "Mock payments"],
    ["Database", isSupabaseEnabled(), isSupabaseEnabled() ? "Supabase" : "Local JSON file (dev only)"],
    ["Email", isResendEnabled(), isResendEnabled() ? "Resend" : "Outbox folder (dev only)"],
  ];

  return (
    <>
      <h1 className="text-3xl font-extrabold text-plum-900">Admin</h1>

      <section className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="Paid orders (last 200)" value={String(paid.length)} />
        <Stat label="Revenue" value={formatGbp(revenue)} />
        <Stat label="Wholesale cost" value={usd(cost)} />
        <Stat label="Customers" value={String(customers.length)} />
      </section>

      <section className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="card p-5">
          <h2 className="mb-3 text-lg font-bold text-plum-900">eSIM providers</h2>
          <ul className="space-y-3">
            {statuses.map((s) => (
              <li key={s.provider} className="flex items-start justify-between gap-3 border-b border-line pb-3 last:border-0">
                <div>
                  <p className="font-semibold">{s.name} {s.provider === config.provider && <span className="ml-1 rounded bg-plum-50 px-2 py-0.5 text-xs text-plum-700">active</span>}</p>
                  <p className="text-sm text-muted">{s.message ?? s.mode}</p>
                </div>
                <div className="text-right">
                  <span className={`text-sm font-bold ${s.ok ? "text-mint-700" : "text-red-700"}`}>{s.ok ? "OK" : s.mode === "not-configured" ? "Not set up" : "Error"}</span>
                  {s.balanceUsdCents !== undefined && <p className="text-sm">Balance {usd(s.balanceUsdCents)}</p>}
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className="card p-5">
          <h2 className="mb-3 text-lg font-bold text-plum-900">Setup</h2>
          <ul className="space-y-2 text-sm">
            {setup.map(([k, ok, v]) => (
              <li key={k} className="flex justify-between gap-3">
                <span className="text-muted">{k}</span>
                <span className={ok ? "font-semibold text-mint-700" : "font-semibold text-amber-700"}>{v}</span>
              </li>
            ))}
          </ul>
          {failed > 0 && <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm font-semibold text-red-800">{failed} order(s) need attention below.</p>}
        </div>
      </section>

      <section className="mt-8">
        <h2 className="mb-3 text-lg font-bold text-plum-900">Orders</h2>
        <div className="card overflow-x-auto">
          <table className="w-full min-w-[820px] text-left text-sm">
            <thead className="border-b border-line bg-plum-50 text-xs uppercase tracking-wide text-muted">
              <tr>
                <th className="p-3">Date</th><th className="p-3">Order</th><th className="p-3">Customer</th><th className="p-3">Plan</th>
                <th className="p-3 text-right">Price</th><th className="p-3 text-right">Cost</th><th className="p-3">Status</th><th className="p-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {orders.length === 0 && (
                <tr><td colSpan={8} className="p-6 text-center text-muted">No orders yet. Buy a plan in test mode to see one here.</td></tr>
              )}
              {orders.map((o) => (
                <tr key={o.id} className="border-b border-line last:border-0 align-top">
                  <td className="p-3 whitespace-nowrap">{dt.format(new Date(o.createdAt))}</td>
                  <td className="p-3"><Link href={orderPath(o)} className="font-mono text-plum-700 underline">{o.id.slice(0, 8).toUpperCase()}</Link></td>
                  <td className="p-3">{o.email}{o.customerId ? "" : <span className="ml-1 text-xs text-muted">(guest)</span>}</td>
                  <td className="p-3">{o.planName}<br /><span className="text-xs text-muted">{o.provider} · {o.paymentMethod}</span></td>
                  <td className="p-3 text-right">{formatGbp(o.amountPence)}</td>
                  <td className="p-3 text-right">{usd(o.wholesaleUsdCents)}</td>
                  <td className="p-3"><OrderStatusBadge status={o.status} />{o.error && <p className="mt-1 max-w-56 text-xs text-red-700">{o.error}</p>}</td>
                  <td className="p-3">
                    <div className="flex flex-col gap-1">
                      {o.status === "fulfilment_failed" && (
                        <form action={retryOrderAction}><input type="hidden" name="orderId" value={o.id} /><button className="text-xs font-bold text-plum-700 underline">Retry eSIM</button></form>
                      )}
                      {o.status === "fulfilled" && (
                        <form action={resendEmailAction}><input type="hidden" name="orderId" value={o.id} /><button className="text-xs font-bold text-plum-700 underline">Resend email</button></form>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-8">
        <h2 className="mb-3 text-lg font-bold text-plum-900">Customers</h2>
        <div className="card overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead className="border-b border-line bg-plum-50 text-xs uppercase tracking-wide text-muted">
              <tr><th className="p-3">Email</th><th className="p-3">Name</th><th className="p-3">Joined</th><th className="p-3 text-right">Orders</th></tr>
            </thead>
            <tbody>
              {customers.length === 0 && <tr><td colSpan={4} className="p-6 text-center text-muted">No customer accounts yet.</td></tr>}
              {customers.map((c) => (
                <tr key={c.id} className="border-b border-line last:border-0">
                  <td className="p-3">{c.email}</td>
                  <td className="p-3">{c.name ?? "—"}</td>
                  <td className="p-3">{dt.format(new Date(c.createdAt))}</td>
                  <td className="p-3 text-right">{orders.filter((o) => o.customerId === c.id || o.email === c.email).filter((o) => o.status !== "pending_payment").length}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}

export default function AdminPage() {
  return (
    <div className="container-page py-10">
      <Suspense fallback={<CardSkeleton lines={8} label="Loading admin" />}>
        <Admin />
      </Suspense>
    </div>
  );
}

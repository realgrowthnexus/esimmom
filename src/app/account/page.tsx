import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { ListSkeleton } from "@/components/Skeletons";
import { logOut } from "@/app/actions/auth";
import { getCurrentCustomer, isAdmin } from "@/lib/auth/session";
import { getDestination } from "@/lib/catalog/destinations";
import { store } from "@/lib/db";
import { formatData, formatDays, formatGbp } from "@/lib/money";
import { orderPath } from "@/lib/orders";
import { Flag } from "@/components/Flag";
import { OrderStatusBadge } from "@/components/OrderStatusBadge";

export const metadata: Metadata = { title: "My eSIMs", robots: { index: false } };

const dateFmt = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric" });

async function AccountContent() {
  const me = await getCurrentCustomer();
  if (!me) redirect("/account/login");
  const orders = (await store().listOrdersForCustomer(me.id, me.email)).filter((o) => o.status !== "pending_payment");

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-plum-900">My eSIMs</h1>
          <p className="text-muted">Logged in as {me.email}</p>
        </div>
        <div className="flex gap-2">
          {isAdmin(me) && <Link href="/admin" className="btn-ghost px-4 py-2 text-sm">Admin</Link>}
          <form action={logOut}>
            <button className="btn-ghost px-4 py-2 text-sm" type="submit">Log out</button>
          </form>
        </div>
      </div>

      {orders.length === 0 ? (
        <div className="card mt-8 p-8 text-center">
          <p className="text-lg font-bold text-plum-900">No eSIMs yet</p>
          <p className="mt-1 text-muted">When you buy an eSIM with {me.email}, its QR code and install steps appear here.</p>
          <Link href="/esim" className="btn-primary mt-5">Find an eSIM</Link>
        </div>
      ) : (
        <ul className="mt-8 space-y-3">
          {orders.map((o) => {
            const d = getDestination(o.destination);
            return (
              <li key={o.id} className="card flex flex-wrap items-center gap-4 p-4 sm:p-5">
                {d && <Flag code={d.iso2} size={40} />}
                <div className="min-w-0 flex-1">
                  <p className="font-bold text-plum-900">{d?.name ?? o.destination} · {formatData(o.dataMb)} · {formatDays(o.validityDays)}</p>
                  <p className="text-sm text-muted">
                    {dateFmt.format(new Date(o.createdAt))} · {formatGbp(o.amountPence)} · Order {o.id.slice(0, 8).toUpperCase()}
                  </p>
                </div>
                <OrderStatusBadge status={o.status} />
                <Link href={orderPath(o)} className="btn-plum px-4 py-2 text-sm">
                  {o.status === "fulfilled" ? "View QR code" : "View order"}
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}

export default function AccountPage() {
  return (
    <div className="container-page max-w-4xl py-10">
      <Suspense fallback={<ListSkeleton label="Loading your eSIMs" />}>
        <AccountContent />
      </Suspense>
    </div>
  );
}

"use server";

import { redirect } from "next/navigation";
import { getCurrentCustomer } from "@/lib/auth/session";
import { store } from "@/lib/db";
import { markPaidAndFulfil, orderPath, startCheckout } from "@/lib/orders";

export type CheckoutState = { error?: string; email?: string };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function checkoutAction(_: CheckoutState, form: FormData): Promise<CheckoutState> {
  const planId = String(form.get("planId") ?? "");
  const email = String(form.get("email") ?? "").trim().toLowerCase();
  if (!EMAIL_RE.test(email)) return { error: "Enter the email address where we should send your eSIM.", email };
  if (form.get("compatible") !== "on") return { error: "Please confirm your phone is unlocked and supports eSIM.", email };
  const me = await getCurrentCustomer();
  let url: string;
  try {
    url = await startCheckout({ planId, email, customerId: me?.id ?? null });
  } catch (e) {
    console.error("[checkout]", e);
    return { error: "We couldn't start the payment just now. Please try again in a minute, or contact us if it keeps happening.", email };
  }
  redirect(url);
}

/** Test-mode payment (used only when Stripe is not configured). */
export async function mockPayAction(form: FormData) {
  const id = String(form.get("orderId") ?? "");
  const token = String(form.get("t") ?? "");
  const order = await store().getOrder(id);
  if (!order || order.accessToken !== token || order.paymentMethod !== "mock") redirect("/");
  const done = await markPaidAndFulfil(order.id);
  redirect(orderPath(done ?? order));
}

import "server-only";
import { randomBytes } from "node:crypto";
import { config, isStripeEnabled } from "@/lib/config";
import { store } from "@/lib/db";
import type { Order } from "@/lib/db/types";
import { getDestination } from "@/lib/catalog/destinations";
import { getRetailPlan } from "@/lib/pricing";
import { providerForPlan } from "@/lib/providers";
import { stripe } from "@/lib/payments/stripe";
import { sendEmail } from "@/lib/email/send";
import { orderReadyEmail } from "@/lib/email/templates";
import { qrPng } from "@/lib/qr";

export const orderPath = (o: Pick<Order, "id" | "accessToken">) => `/order/${o.id}?t=${o.accessToken}`;
export const orderUrl = (o: Pick<Order, "id" | "accessToken">) => config.siteUrl + orderPath(o);

/** Create a pending order and return where to send the customer to pay. */
export async function startCheckout(input: { planId: string; email: string; customerId: string | null }): Promise<string> {
  const plan = await getRetailPlan(input.planId);
  if (!plan) throw new Error("PLAN_NOT_FOUND");
  const destination = getDestination(plan.destination);
  const useStripe = isStripeEnabled();

  const order = await store().createOrder({
    accessToken: randomBytes(18).toString("base64url"),
    customerId: input.customerId,
    email: input.email,
    planId: plan.id,
    planName: plan.name,
    destination: plan.destination,
    dataMb: plan.dataMb,
    validityDays: plan.validityDays,
    provider: plan.provider,
    amountPence: plan.pricePence,
    currency: "GBP",
    wholesaleUsdCents: plan.wholesaleUsdCents,
    status: "pending_payment",
    paymentMethod: useStripe ? "stripe" : "mock",
    stripeSessionId: null,
    providerOrderRef: null,
    iccid: null,
    lpa: null,
    smdpAddress: null,
    activationCode: null,
    error: null,
    emailSentAt: null,
    paidAt: null,
    fulfilledAt: null,
  });

  if (!useStripe) return `/checkout/mock/${order.id}?t=${order.accessToken}`;

  const session = await stripe().checkout.sessions.create({
    mode: "payment",
    customer_email: input.email,
    client_reference_id: order.id,
    metadata: { orderId: order.id },
    line_items: [
      {
        quantity: 1,
        price_data: {
          currency: "gbp",
          unit_amount: plan.pricePence,
          product_data: {
            name: `eSIM ${destination?.name ?? plan.destination}: ${plan.name}`,
            description: "Instant digital delivery: QR code on screen and by email.",
          },
        },
      },
    ],
    success_url: `${config.siteUrl}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${config.siteUrl}/esim/${plan.destination}?cancelled=1`,
  });
  await store().updateOrder(order.id, { stripeSessionId: session.id });
  return session.url!;
}

/**
 * Mark an order paid and deliver the eSIM. Idempotent: only the caller that moves the order out of
 * `pending_payment` fulfils it, so the Stripe webhook and the success page can both call this safely.
 */
export async function markPaidAndFulfil(orderId: string): Promise<Order | undefined> {
  const paid = await store().transitionOrder(orderId, ["pending_payment"], { status: "paid", paidAt: new Date().toISOString() });
  if (!paid) return store().getOrder(orderId);
  return fulfil(paid);
}

/** Retry a failed fulfilment (admin action). */
export async function retryFulfilment(orderId: string): Promise<Order | undefined> {
  const o = await store().transitionOrder(orderId, ["fulfilment_failed"], { status: "paid", error: null });
  return o ? fulfil(o) : store().getOrder(orderId);
}

async function fulfil(order: Order): Promise<Order> {
  try {
    const provider = providerForPlan(order.planId);
    const plan = await provider?.getPlan(order.planId);
    if (!provider || !plan) throw new Error(`Plan ${order.planId} not available from provider`);
    const esim = await provider.createOrder({ plan, reference: order.id });
    if (esim.status !== "ready") {
      // Provider is still allocating the profile; keep the reference so a webhook/admin retry can finish it.
      return store().updateOrder(order.id, { providerOrderRef: esim.providerOrderRef, status: "fulfilment_failed", error: "Provider is still preparing the eSIM. Retry shortly." });
    }
    const done = await store().updateOrder(order.id, {
      status: "fulfilled",
      providerOrderRef: esim.providerOrderRef,
      iccid: esim.iccid,
      lpa: esim.lpa,
      smdpAddress: esim.smdpAddress,
      activationCode: esim.activationCode,
      fulfilledAt: new Date().toISOString(),
      error: null,
    });
    return await sendOrderEmail(done);
  } catch (e) {
    console.error("[orders] fulfilment failed", order.id, e);
    return store().updateOrder(order.id, { status: "fulfilment_failed", error: (e as Error).message.slice(0, 500) });
  }
}

export async function sendOrderEmail(order: Order): Promise<Order> {
  if (!order.lpa) return order;
  try {
    const png = await qrPng(order.lpa);
    const mail = orderReadyEmail(order, orderUrl(order), "cid:esim-qr");
    await sendEmail({ to: order.email, ...mail, attachments: [{ filename: "esim-qr.png", content: png, contentId: "esim-qr" }] });
    return store().updateOrder(order.id, { emailSentAt: new Date().toISOString() });
  } catch (e) {
    console.error("[orders] email failed", order.id, e);
    return order;
  }
}

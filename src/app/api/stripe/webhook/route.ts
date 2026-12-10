import type Stripe from "stripe";
import { config } from "@/lib/config";
import { store } from "@/lib/db";
import { markPaidAndFulfil } from "@/lib/orders";
import { stripe } from "@/lib/payments/stripe";

// Stripe → us. Set the endpoint in the Stripe dashboard to <site>/api/stripe/webhook,
// event: checkout.session.completed. Signature is verified with STRIPE_WEBHOOK_SECRET.
export async function POST(req: Request) {
  if (!config.stripe.secretKey || !config.stripe.webhookSecret) return new Response("Stripe not configured", { status: 503 });
  const sig = req.headers.get("stripe-signature");
  if (!sig) return new Response("Missing signature", { status: 400 });

  let event: Stripe.Event;
  try {
    event = stripe().webhooks.constructEvent(await req.text(), sig, config.stripe.webhookSecret);
  } catch {
    return new Response("Bad signature", { status: 400 });
  }

  if (event.type === "checkout.session.completed" || event.type === "checkout.session.async_payment_succeeded") {
    const session = event.data.object;
    if (session.payment_status === "paid") {
      const order = (await store().getOrderByStripeSession(session.id)) ?? (session.metadata?.orderId ? await store().getOrder(session.metadata.orderId) : undefined);
      if (order) await markPaidAndFulfil(order.id);
      else console.error("[stripe webhook] no order for session", session.id);
    }
  }
  return Response.json({ received: true });
}

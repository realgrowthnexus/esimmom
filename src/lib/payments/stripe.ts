import "server-only";
import Stripe from "stripe";
import { config } from "@/lib/config";

let client: Stripe | undefined;
export function stripe(): Stripe {
  if (!config.stripe.secretKey) throw new Error("STRIPE_SECRET_KEY is not set");
  return (client ??= new Stripe(config.stripe.secretKey));
}

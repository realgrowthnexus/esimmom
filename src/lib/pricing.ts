import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { config } from "@/lib/config";
import { activeProvider, providerForPlan } from "@/lib/providers";
import type { ProviderPlan } from "@/lib/providers/types";

export type RetailPlan = ProviderPlan & { pricePence: number; pricePerGbPence: number | null };

/** Wholesale USD cents → retail GBP pence, rounded up to the next .49 / .99. */
export function retailPence(wholesaleUsdCents: number): number {
  const { usdToGbp, markupPercent, minimumGbp } = config.pricing;
  const raw = (wholesaleUsdCents / 100) * usdToGbp * (1 + markupPercent / 100);
  const pounds = Math.max(raw, minimumGbp);
  const whole = Math.floor(pounds);
  const frac = pounds - whole;
  const rounded = frac <= 0.49 ? whole + 0.49 : whole + 0.99;
  return Math.round(rounded * 100);
}

function toRetail(p: ProviderPlan): RetailPlan {
  const pricePence = retailPence(p.wholesaleUsdCents);
  return { ...p, pricePence, pricePerGbPence: p.dataMb > 0 ? Math.round(pricePence / (p.dataMb / 1024)) : null };
}

/** Plans for a destination with retail prices, cached for an hour (catalogue rarely changes). */
export async function getRetailPlans(destination: string): Promise<RetailPlan[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("plans", `plans:${destination}`);
  try {
    const plans = await activeProvider().listPlans(destination);
    return plans.map(toRetail).sort((a, b) => a.pricePence - b.pricePence);
  } catch (e) {
    console.error("[pricing] listPlans failed", destination, e);
    return [];
  }
}

export async function getRetailPlan(planId: string): Promise<RetailPlan | undefined> {
  const provider = providerForPlan(planId);
  if (!provider) return undefined;
  const p = await provider.getPlan(planId);
  return p ? toRetail(p) : undefined;
}

import "server-only";
import { getRetailPlans } from "@/lib/pricing";

/** Cheapest retail price per destination (pence), for "from £x" labels. */
export async function fromPrices(slugs: string[]): Promise<Record<string, number | undefined>> {
  const entries = await Promise.all(slugs.map(async (s) => [s, (await getRetailPlans(s))[0]?.pricePence] as const));
  return Object.fromEntries(entries);
}

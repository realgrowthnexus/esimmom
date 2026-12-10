import { randomBytes } from "node:crypto";
import { DESTINATIONS, COUNTRIES, getDestination } from "@/lib/catalog/destinations";
import type { EsimProvider, ProviderEsim, ProviderPlan } from "./types";

// Deterministic fake catalogue used until real provider keys exist. Never sold for real.

const TIERS: { dataMb: number; days: number; usdPerGb: number }[] = [
  { dataMb: 1024, days: 7, usdPerGb: 1.6 },
  { dataMb: 3072, days: 15, usdPerGb: 1.3 },
  { dataMb: 5120, days: 7, usdPerGb: 1.1 },
  { dataMb: 5120, days: 30, usdPerGb: 1.2 },
  { dataMb: 10240, days: 15, usdPerGb: 0.95 },
  { dataMb: 10240, days: 30, usdPerGb: 1.0 },
  { dataMb: 20480, days: 30, usdPerGb: 0.85 },
];

function buildPlans(slug: string): ProviderPlan[] {
  const d = getDestination(slug);
  if (!d) return [];
  const coverage =
    d.kind === "country"
      ? [d.iso2.toUpperCase()]
      : d.countries.map((s) => COUNTRIES.find((c) => c.slug === s)?.iso2.toUpperCase()).filter((x): x is string => !!x);
  const networks = d.kind === "country" ? d.networks.slice(0, 2) : ["Best local network in each country"];

  return TIERS.map((t) => {
    const gb = t.dataMb / 1024;
    const code = `${d.iso2.toUpperCase()}-${slug.toUpperCase().slice(0, 6)}-${gb}GB-${t.days}D`;
    return {
      id: `mock:${code}`,
      provider: "mock" as const,
      providerCode: code,
      destination: slug,
      name: `${d.name} ${gb}GB ${t.days} days`,
      dataMb: t.dataMb,
      validityDays: t.days,
      networks,
      speed: d.kind === "country" && d.priceLevel <= 2 ? "4G/5G" : "4G",
      wholesaleUsdCents: Math.round(t.usdPerGb * 0.7 * gb * d.priceLevel * 100 + 40),
      coverage,
      hotspot: true,
    };
  });
}

const ALL_PLANS = new Map<string, ProviderPlan>();
for (const d of DESTINATIONS) for (const p of buildPlans(d.slug)) ALL_PLANS.set(p.id, p);

const issued = new Map<string, ProviderEsim>();

export const mockProvider: EsimProvider = {
  id: "mock",
  name: "Mock provider (test data)",
  async listPlans(destination) {
    return [...ALL_PLANS.values()].filter((p) => p.destination === destination);
  },
  async getPlan(planId) {
    return ALL_PLANS.get(planId);
  },
  async createOrder({ reference }) {
    const activationCode = randomBytes(10).toString("hex").toUpperCase();
    const smdpAddress = "smdp.mock.esimmom.test";
    const esim: ProviderEsim = {
      providerOrderRef: `MOCK-${reference}`,
      iccid: "8944" + Array.from(randomBytes(8)).map((b) => (b % 10).toString()).join("").padEnd(15, "0"),
      lpa: `LPA:1$${smdpAddress}$${activationCode}`,
      smdpAddress,
      activationCode,
      status: "ready",
    };
    issued.set(esim.providerOrderRef, esim);
    return esim;
  },
  async getOrder(ref) {
    return issued.get(ref);
  },
  async status() {
    return { provider: "mock", name: this.name, ok: true, mode: "mock", balanceUsdCents: 100_000, message: "Test data only. No real eSIMs are issued." };
  },
};

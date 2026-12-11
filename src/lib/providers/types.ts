// The provider layer. Every eSIM wholesaler (mock, eSIM Access, eSIMHub, ...) implements this.
// Prices from providers are wholesale; retail prices are worked out in lib/pricing.ts.

export type ProviderId = "mock" | "esimaccess" | "esimhub";

export type ProviderPlan = {
  /** Stable id across the site: `${provider}:${providerCode}`. */
  id: string;
  provider: ProviderId;
  providerCode: string;
  /** Destination slug from the catalogue (country or region). */
  destination: string;
  name: string;
  dataMb: number; // -1 = unlimited
  validityDays: number;
  networks: string[];
  speed: string; // e.g. "4G/5G"
  /** Wholesale cost in US cents. */
  wholesaleUsdCents: number;
  /** Country ISO codes covered (for regional plans). */
  coverage: string[];
  hotspot: boolean;
};

export type ProviderOrderInput = {
  plan: ProviderPlan;
  /** Our own order id, sent as the provider's transaction / reference id (idempotency key). */
  reference: string;
};

export type ProviderEsim = {
  providerOrderRef: string;
  iccid: string;
  /** Full LPA activation string, e.g. "LPA:1$smdp.example.com$ACTIVATION-CODE". The QR code encodes this. */
  lpa: string;
  smdpAddress: string;
  activationCode: string;
  /** Optional provider-hosted QR image URL. */
  qrImageUrl?: string;
  status: "pending" | "ready" | "failed";
};

export type ProviderStatus = {
  provider: ProviderId;
  name: string;
  ok: boolean;
  mode: "mock" | "sandbox" | "live" | "not-configured";
  balanceUsdCents?: number;
  message?: string;
};

export interface EsimProvider {
  id: ProviderId;
  name: string;
  listPlans(destination: string): Promise<ProviderPlan[]>;
  getPlan(planId: string): Promise<ProviderPlan | undefined>;
  createOrder(input: ProviderOrderInput): Promise<ProviderEsim>;
  getOrder(providerOrderRef: string): Promise<ProviderEsim | undefined>;
  status(): Promise<ProviderStatus>;
}

export class ProviderNotConfiguredError extends Error {}

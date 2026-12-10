import "server-only";
import { config } from "@/lib/config";
import { mockProvider } from "./mock";
import { esimAccessProvider } from "./esimaccess";
import { esimHubProvider } from "./esimhub";
import type { EsimProvider, ProviderId } from "./types";

export const PROVIDERS: Record<ProviderId, EsimProvider> = {
  mock: mockProvider,
  esimaccess: esimAccessProvider,
  esimhub: esimHubProvider,
};

/** The provider that supplies the catalogue shown on the site (ESIM_PROVIDER). */
export function activeProvider(): EsimProvider {
  return PROVIDERS[config.provider] ?? mockProvider;
}

/** The provider that owns a given plan id ("mock:..." / "esimaccess:..."). */
export function providerForPlan(planId: string): EsimProvider | undefined {
  const id = planId.split(":")[0] as ProviderId;
  return PROVIDERS[id];
}

export type * from "./types";

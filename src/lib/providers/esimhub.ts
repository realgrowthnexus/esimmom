import { config } from "@/lib/config";
import { ProviderNotConfiguredError, type EsimProvider } from "./types";

// eSIMHub (IntlRoam) adapter — NOT IMPLEMENTED YET.
// docs.esimhub.link is client-rendered and could not be read automatically on 2026-12-11.
// Known from the public site: REST API, Bearer key, separate test keys, HMAC-signed webhooks, free sandbox.
// Implement listPlans/getPlan/createOrder/getOrder/status here once a sandbox key exists (see HANDOFF.md).

const notReady = () => {
  throw new ProviderNotConfiguredError("eSIMHub adapter is not implemented yet");
};

export const esimHubProvider: EsimProvider = {
  id: "esimhub",
  name: "eSIMHub",
  listPlans: async () => notReady(),
  getPlan: async () => notReady(),
  createOrder: async () => notReady(),
  getOrder: async () => notReady(),
  async status() {
    return {
      provider: "esimhub",
      name: this.name,
      ok: false,
      mode: "not-configured",
      message: config.esimHub.apiKey ? "Key present, adapter still to be written" : "Add ESIMHUB_API_KEY to .env",
    };
  },
};

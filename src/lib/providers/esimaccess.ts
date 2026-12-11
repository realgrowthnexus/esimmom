import { createHmac, randomUUID } from "node:crypto";
import { config } from "@/lib/config";
import { getDestination } from "@/lib/catalog/destinations";
import { ProviderNotConfiguredError, type EsimProvider, type ProviderEsim, type ProviderPlan } from "./types";

// eSIM Access (Redtea Mobile) adapter.
// UNVERIFIED: docs.esimaccess.com is client-rendered and could not be read automatically on 2026-12-11.
// Endpoints, headers and units below follow the commonly documented v1 "open" API and MUST be checked
// against the console docs once the client's access code is in .env (see CLAUDE.md > Gotchas).
//   POST /api/v1/open/package/list  { locationCode, type: "BASE" }
//   POST /api/v1/open/esim/order    { transactionId, amount, packageInfoList: [{ packageCode, count, price }] }
//   POST /api/v1/open/esim/query    { orderNo, pager: { pageNum, pageSize } }
//   POST /api/v1/open/balance/query {}
// Prices are in 1/10000 USD; volume in bytes.

type Envelope<T> = { success: boolean; errorCode?: string; errorMsg?: string; obj?: T };

async function call<T>(path: string, body: unknown): Promise<T> {
  const { accessCode, secretKey, baseUrl } = config.esimAccess;
  if (!accessCode) throw new ProviderNotConfiguredError("ESIMACCESS_ACCESS_CODE is not set");
  const json = JSON.stringify(body ?? {});
  const timestamp = Date.now().toString();
  const requestId = randomUUID();
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    "RT-AccessCode": accessCode,
    "RT-RequestID": requestId,
    "RT-Timestamp": timestamp,
  };
  if (secretKey) {
    headers["RT-Signature"] = createHmac("sha256", secretKey).update(timestamp + requestId + accessCode + json).digest("hex");
  }
  const res = await fetch(baseUrl + path, { method: "POST", headers, body: json, cache: "no-store" });
  if (!res.ok) throw new Error(`eSIM Access ${path} HTTP ${res.status}`);
  const data = (await res.json()) as Envelope<T>;
  if (!data.success || !data.obj) throw new Error(`eSIM Access ${path} error ${data.errorCode}: ${data.errorMsg}`);
  return data.obj;
}

type EaPackage = {
  packageCode: string;
  name: string;
  price: number;
  volume: number;
  duration: number;
  durationUnit?: string;
  location?: string;
  speed?: string;
  locationNetworkList?: { locationName: string; operatorList?: { operatorName: string; networkType?: string }[] }[];
};

const toPlan = (destination: string, p: EaPackage): ProviderPlan => ({
  id: `esimaccess:${p.packageCode}`,
  provider: "esimaccess",
  providerCode: p.packageCode,
  destination,
  name: p.name,
  dataMb: Math.round(p.volume / 1024 / 1024),
  validityDays: p.duration,
  networks: [...new Set(p.locationNetworkList?.flatMap((l) => l.operatorList?.map((o) => o.operatorName) ?? []) ?? [])],
  speed: p.speed ?? "4G",
  wholesaleUsdCents: Math.round(p.price / 100),
  coverage: (p.location ?? "").split(",").filter(Boolean),
  hotspot: true,
});

const planCache = new Map<string, ProviderPlan>();

export const esimAccessProvider: EsimProvider = {
  id: "esimaccess",
  name: "eSIM Access",
  async listPlans(destination) {
    const d = getDestination(destination);
    if (!d || d.kind !== "country") return []; // TODO: map regional plans (location codes such as "EU-xx") once docs are confirmed.
    const obj = await call<{ packageList: EaPackage[] }>("/api/v1/open/package/list", { locationCode: d.iso2.toUpperCase(), type: "BASE" });
    const plans = obj.packageList.map((p) => toPlan(destination, p));
    plans.forEach((p) => planCache.set(p.id, p));
    return plans;
  },
  async getPlan(planId) {
    if (planCache.has(planId)) return planCache.get(planId);
    const code = planId.replace(/^esimaccess:/, "");
    const obj = await call<{ packageList: EaPackage[] }>("/api/v1/open/package/list", { packageCode: code });
    const p = obj.packageList[0];
    if (!p) return undefined;
    const iso = (p.location ?? "").split(",")[0]?.toLowerCase();
    const { COUNTRIES } = await import("@/lib/catalog/destinations");
    const dest = COUNTRIES.find((c) => c.iso2 === iso)?.slug ?? "global";
    return toPlan(dest, p);
  },
  async createOrder({ plan, reference }) {
    const price = plan.wholesaleUsdCents * 100;
    const obj = await call<{ orderNo: string }>("/api/v1/open/esim/order", {
      transactionId: reference,
      amount: price,
      packageInfoList: [{ packageCode: plan.providerCode, count: 1, price }],
    });
    // Profiles are allocated asynchronously; poll the query endpoint (webhook ORDER_STATUS also fires).
    for (let i = 0; i < 10; i++) {
      const esim = await this.getOrder(obj.orderNo);
      if (esim?.status === "ready") return esim;
      await new Promise((r) => setTimeout(r, 1500));
    }
    return { providerOrderRef: obj.orderNo, iccid: "", lpa: "", smdpAddress: "", activationCode: "", status: "pending" };
  },
  async getOrder(orderNo) {
    const obj = await call<{ esimList: { iccid: string; ac: string; qrCodeUrl?: string }[] }>("/api/v1/open/esim/query", {
      orderNo,
      pager: { pageNum: 1, pageSize: 10 },
    });
    const e = obj.esimList?.[0];
    if (!e || !e.ac) return { providerOrderRef: orderNo, iccid: "", lpa: "", smdpAddress: "", activationCode: "", status: "pending" };
    const [, smdpAddress = "", activationCode = ""] = e.ac.replace(/^LPA:/, "").split("$");
    return { providerOrderRef: orderNo, iccid: e.iccid, lpa: e.ac, smdpAddress, activationCode, qrImageUrl: e.qrCodeUrl, status: "ready" } satisfies ProviderEsim;
  },
  async status() {
    if (!config.esimAccess.accessCode) return { provider: "esimaccess", name: this.name, ok: false, mode: "not-configured", message: "Add ESIMACCESS_ACCESS_CODE to .env" };
    try {
      const obj = await call<{ balance: number }>("/api/v1/open/balance/query", {});
      return { provider: "esimaccess", name: this.name, ok: true, mode: "live", balanceUsdCents: Math.round(obj.balance / 100) };
    } catch (e) {
      return { provider: "esimaccess", name: this.name, ok: false, mode: "live", message: (e as Error).message };
    }
  },
};

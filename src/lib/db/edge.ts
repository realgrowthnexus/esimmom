import "server-only";
import { config } from "@/lib/config";
import type { Store } from "./types";

// Store backed by the Supabase Edge Function `store` (supabase/functions/store). Used when the
// service-role key is not available to this server: the function holds it, and we authenticate
// with a shared secret (`SUPABASE_STORE_SECRET`) whose SHA-256 is kept in the `app_config` table.

async function call<T>(op: string, args: Record<string, unknown> = {}): Promise<T> {
  const res = await fetch(`${config.supabase.url}/functions/v1/store`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-store-secret": config.supabase.storeSecret! },
    body: JSON.stringify({ op, args }),
    cache: "no-store",
  });
  const body = (await res.json().catch(() => ({}))) as { data?: T; error?: string };
  if (!res.ok) throw new Error(body.error ?? `Store request failed (${res.status})`);
  return body.data as T;
}

const orUndefined = <T>(v: T | null) => v ?? undefined;

export const edgeStore: Store = {
  createCustomer: (customer) => call("createCustomer", { customer }),
  getCustomerByEmail: async (email) => orUndefined(await call("getCustomerByEmail", { email })),
  getCustomer: async (id) => orUndefined(await call("getCustomer", { id })),
  listCustomers: () => call("listCustomers"),
  createOrder: (order) => call("createOrder", { order }),
  getOrder: async (id) => orUndefined(await call("getOrder", { id })),
  getOrderByStripeSession: async (sessionId) => orUndefined(await call("getOrderByStripeSession", { sessionId })),
  updateOrder: (id, patch) => call("updateOrder", { id, patch }),
  transitionOrder: async (id, from, patch) => orUndefined(await call("transitionOrder", { id, from, patch })),
  listOrdersForCustomer: (customerId, email) => call("listOrdersForCustomer", { customerId, email }),
  listOrders: (limit) => call("listOrders", { limit }),
};

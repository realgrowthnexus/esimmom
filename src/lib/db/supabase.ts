import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { config } from "@/lib/config";
import type { Customer, Order, Store } from "./types";

// Supabase (Postgres) store. Server-side only, uses the service-role key. Schema: supabase/migrations.

let client: SupabaseClient | undefined;
const db = () => (client ??= createClient(config.supabase.url!, config.supabase.serviceRoleKey!, { auth: { persistSession: false } }));

const toSnake = (s: string) => s.replace(/[A-Z]/g, (m) => "_" + m.toLowerCase());
const toCamel = (s: string) => s.replace(/_([a-z])/g, (_, m: string) => m.toUpperCase());
function mapKeys<T>(obj: Record<string, unknown>, fn: (k: string) => string): T {
  return Object.fromEntries(Object.entries(obj).map(([k, v]) => [fn(k), v])) as T;
}
const row = <T>(r: unknown) => (r ? mapKeys<T>(r as Record<string, unknown>, toCamel) : undefined);
const cols = (o: object) => mapKeys<Record<string, unknown>>(o as Record<string, unknown>, toSnake);

function check<T>(res: { data: T | null; error: { message: string; code?: string } | null }): T | null {
  if (res.error) throw new Error(res.error.code === "23505" ? "EMAIL_TAKEN" : res.error.message);
  return res.data;
}

export const supabaseStore: Store = {
  async createCustomer(c) {
    return row<Customer>(check(await db().from("customers").insert(cols(c)).select().single()))!;
  },
  async getCustomerByEmail(email) {
    return row<Customer>(check(await db().from("customers").select().eq("email", email).maybeSingle()));
  },
  async getCustomer(id) {
    return row<Customer>(check(await db().from("customers").select().eq("id", id).maybeSingle()));
  },
  async listCustomers() {
    return (check(await db().from("customers").select().order("created_at", { ascending: false }).limit(500)) ?? []).map((r) => row<Customer>(r)!);
  },
  async createOrder(o) {
    return row<Order>(check(await db().from("orders").insert(cols(o)).select().single()))!;
  },
  async getOrder(id) {
    return row<Order>(check(await db().from("orders").select().eq("id", id).maybeSingle()));
  },
  async getOrderByStripeSession(sid) {
    return row<Order>(check(await db().from("orders").select().eq("stripe_session_id", sid).maybeSingle()));
  },
  async updateOrder(id, patch) {
    return row<Order>(check(await db().from("orders").update(cols(patch)).eq("id", id).select().single()))!;
  },
  async transitionOrder(id, from, patch) {
    const data = check(await db().from("orders").update(cols(patch)).eq("id", id).in("status", from).select().maybeSingle());
    return row<Order>(data);
  },
  async listOrdersForCustomer(customerId, email) {
    const [a, b] = await Promise.all([
      db().from("orders").select().eq("customer_id", customerId),
      db().from("orders").select().eq("email", email),
    ]);
    const seen = new Map<string, Order>();
    for (const r of [...(check(a) ?? []), ...(check(b) ?? [])]) {
      const o = row<Order>(r)!;
      seen.set(o.id, o);
    }
    return [...seen.values()].sort((x, y) => y.createdAt.localeCompare(x.createdAt));
  },
  async listOrders(limit = 200) {
    return (check(await db().from("orders").select().order("created_at", { ascending: false }).limit(limit)) ?? []).map((r) => row<Order>(r)!);
  },
};

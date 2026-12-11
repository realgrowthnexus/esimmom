// eSIM Mom store API (Supabase Edge Function "store", deployed with verify_jwt off).
// The Next.js server calls it over HTTPS with `x-store-secret`; the function checks the
// secret's SHA-256 against `app_config.store_secret_sha256` and runs one Store operation
// with the service-role client (injected by Supabase). Mirrors src/lib/db/supabase.ts.
import { createClient } from "jsr:@supabase/supabase-js@2";

const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, {
  auth: { persistSession: false },
});

const toSnake = (s: string) => s.replace(/[A-Z]/g, (m) => "_" + m.toLowerCase());
const toCamel = (s: string) => s.replace(/_([a-z])/g, (_, m: string) => m.toUpperCase());
const mapKeys = (o: Record<string, unknown>, fn: (k: string) => string) =>
  Object.fromEntries(Object.entries(o).map(([k, v]) => [fn(k), v]));
const row = (r: unknown) => (r ? mapKeys(r as Record<string, unknown>, toCamel) : null);
const rows = (rs: unknown[] | null) => (rs ?? []).map(row);
const cols = (o: unknown) => mapKeys((o ?? {}) as Record<string, unknown>, toSnake);

class StoreError extends Error {}
function check<T>(res: { data: T | null; error: { message: string; code?: string } | null }): T | null {
  if (res.error) throw new StoreError(res.error.code === "23505" ? "EMAIL_TAKEN" : res.error.message);
  return res.data;
}

let secretHash: string | undefined;
async function authorised(req: Request) {
  const given = req.headers.get("x-store-secret");
  if (!given) return false;
  secretHash ??= (check(await db.from("app_config").select("value").eq("key", "store_secret_sha256").maybeSingle()) as
    | { value: string }
    | null)?.value;
  if (!secretHash) return false;
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(given));
  const hex = [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("");
  let diff = hex.length ^ secretHash.length;
  for (let i = 0; i < Math.min(hex.length, secretHash.length); i++) diff |= hex.charCodeAt(i) ^ secretHash.charCodeAt(i);
  return diff === 0;
}

type Args = Record<string, unknown>;
const ops: Record<string, (a: Args) => Promise<unknown>> = {
  createCustomer: async (a) => row(check(await db.from("customers").insert(cols(a.customer)).select().single())),
  getCustomerByEmail: async (a) => row(check(await db.from("customers").select().eq("email", a.email).maybeSingle())),
  getCustomer: async (a) => row(check(await db.from("customers").select().eq("id", a.id).maybeSingle())),
  listCustomers: async () =>
    rows(check(await db.from("customers").select().order("created_at", { ascending: false }).limit(500))),
  createOrder: async (a) => row(check(await db.from("orders").insert(cols(a.order)).select().single())),
  getOrder: async (a) => row(check(await db.from("orders").select().eq("id", a.id).maybeSingle())),
  getOrderByStripeSession: async (a) =>
    row(check(await db.from("orders").select().eq("stripe_session_id", a.sessionId).maybeSingle())),
  updateOrder: async (a) => row(check(await db.from("orders").update(cols(a.patch)).eq("id", a.id).select().single())),
  transitionOrder: async (a) =>
    row(
      check(
        await db
          .from("orders")
          .update(cols(a.patch))
          .eq("id", a.id)
          .in("status", a.from as string[])
          .select()
          .maybeSingle(),
      ),
    ),
  listOrdersForCustomer: async (a) => {
    const [x, y] = await Promise.all([
      db.from("orders").select().eq("customer_id", a.customerId),
      db.from("orders").select().eq("email", a.email),
    ]);
    const seen = new Map<string, Record<string, unknown>>();
    for (const r of [...(check(x) ?? []), ...(check(y) ?? [])]) {
      const o = row(r)!;
      seen.set(o.id as string, o);
    }
    return [...seen.values()].sort((p, q) => String(q.createdAt).localeCompare(String(p.createdAt)));
  },
  listOrders: async (a) =>
    rows(
      check(
        await db
          .from("orders")
          .select()
          .order("created_at", { ascending: false })
          .limit(Number(a.limit ?? 200)),
      ),
    ),
};

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });

Deno.serve(async (req) => {
  if (req.method !== "POST") return json({ error: "Use POST" }, 405);
  if (!(await authorised(req))) return json({ error: "Unauthorised" }, 401);
  let body: { op?: string; args?: Args };
  try {
    body = await req.json();
  } catch {
    return json({ error: "Invalid JSON" }, 400);
  }
  const fn = body.op ? ops[body.op] : undefined;
  if (!fn) return json({ error: "Unknown op" }, 400);
  try {
    return json({ data: (await fn(body.args ?? {})) ?? null });
  } catch (e) {
    return json({ error: e instanceof StoreError ? e.message : "Store failed" }, e instanceof StoreError ? 422 : 500);
  }
});

import "server-only";
import { randomUUID } from "node:crypto";
import { promises as fs } from "node:fs";
import path from "node:path";
import type { Customer, Order, Store } from "./types";

// Local development store: one JSON file in .data/ (gitignored). Used when Supabase is not configured.
// Not for production (no concurrency across processes).

type Db = { customers: Customer[]; orders: Order[] };
const FILE = path.join(process.cwd(), ".data", "dev-db.json");

let queue: Promise<unknown> = Promise.resolve();

async function read(): Promise<Db> {
  try {
    return JSON.parse(await fs.readFile(FILE, "utf8")) as Db;
  } catch {
    return { customers: [], orders: [] };
  }
}

async function write(db: Db) {
  await fs.mkdir(path.dirname(FILE), { recursive: true });
  const tmp = FILE + ".tmp";
  await fs.writeFile(tmp, JSON.stringify(db, null, 2));
  await fs.rename(tmp, FILE);
}

/** Serialise read-modify-write cycles inside this process. */
function mutate<T>(fn: (db: Db) => T): Promise<T> {
  const next = queue.then(async () => {
    const db = await read();
    const result = fn(db);
    await write(db);
    return result;
  });
  queue = next.catch(() => undefined);
  return next;
}

const byNewest = (a: { createdAt: string }, b: { createdAt: string }) => b.createdAt.localeCompare(a.createdAt);

export const localStore: Store = {
  createCustomer: (c) =>
    mutate((db) => {
      if (db.customers.some((x) => x.email === c.email)) throw new Error("EMAIL_TAKEN");
      const row: Customer = { ...c, id: randomUUID(), createdAt: new Date().toISOString() };
      db.customers.push(row);
      return row;
    }),
  getCustomerByEmail: async (email) => (await read()).customers.find((x) => x.email === email),
  getCustomer: async (id) => (await read()).customers.find((x) => x.id === id),
  listCustomers: async () => (await read()).customers.sort(byNewest),

  createOrder: (o) =>
    mutate((db) => {
      const row: Order = { ...o, id: randomUUID(), createdAt: new Date().toISOString() };
      db.orders.push(row);
      return row;
    }),
  getOrder: async (id) => (await read()).orders.find((x) => x.id === id),
  getOrderByStripeSession: async (sid) => (await read()).orders.find((x) => x.stripeSessionId === sid),
  updateOrder: (id, patch) =>
    mutate((db) => {
      const row = db.orders.find((x) => x.id === id);
      if (!row) throw new Error("ORDER_NOT_FOUND");
      Object.assign(row, patch);
      return row;
    }),
  transitionOrder: (id, from, patch) =>
    mutate((db) => {
      const row = db.orders.find((x) => x.id === id);
      if (!row || !from.includes(row.status)) return undefined;
      Object.assign(row, patch);
      return row;
    }),
  listOrdersForCustomer: async (customerId, email) =>
    (await read()).orders.filter((o) => o.customerId === customerId || o.email === email).sort(byNewest),
  listOrders: async (limit = 200) => (await read()).orders.sort(byNewest).slice(0, limit),
};

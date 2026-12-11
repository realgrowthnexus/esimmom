import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { config } from "@/lib/config";
import { store } from "@/lib/db";
import type { Customer } from "@/lib/db/types";

// Stateless signed session cookie: "<customerId>.<expiresMs>.<hmac>".

const COOKIE = "esm_session";
const MAX_AGE_S = 60 * 60 * 24 * 30;

const sign = (payload: string) => createHmac("sha256", config.sessionSecret).update(payload).digest("base64url");

export async function startSession(customerId: string) {
  const payload = `${customerId}.${Date.now() + MAX_AGE_S * 1000}`;
  (await cookies()).set(COOKIE, `${payload}.${sign(payload)}`, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: MAX_AGE_S,
  });
}

export async function endSession() {
  (await cookies()).delete(COOKIE);
}

async function sessionCustomerId(): Promise<string | undefined> {
  const raw = (await cookies()).get(COOKIE)?.value;
  if (!raw) return undefined;
  const [id, exp, sig] = raw.split(".");
  if (!id || !exp || !sig) return undefined;
  const expected = Buffer.from(sign(`${id}.${exp}`));
  const given = Buffer.from(sig);
  if (expected.length !== given.length || !timingSafeEqual(expected, given)) return undefined;
  if (Number(exp) < Date.now()) return undefined;
  return id;
}

export async function getCurrentCustomer(): Promise<Customer | undefined> {
  const id = await sessionCustomerId();
  return id ? store().getCustomer(id) : undefined;
}

export const isAdmin = (c: Customer | undefined) => !!c && config.adminEmails.includes(c.email.toLowerCase());

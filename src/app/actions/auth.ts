"use server";

import { redirect } from "next/navigation";
import { store } from "@/lib/db";
import { hashPassword, verifyPassword } from "@/lib/auth/password";
import { endSession, startSession } from "@/lib/auth/session";

export type FormState = { error?: string; values?: Record<string, string> };

const clean = (v: FormDataEntryValue | null) => (typeof v === "string" ? v.trim() : "");
const safeNext = (v: string) => (v.startsWith("/") && !v.startsWith("//") ? v : "/account");
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function signUp(_: FormState, form: FormData): Promise<FormState> {
  const name = clean(form.get("name"));
  const email = clean(form.get("email")).toLowerCase();
  const password = clean(form.get("password"));
  const values = { name, email };
  if (!EMAIL_RE.test(email)) return { error: "Enter a valid email address, like name@example.com.", values };
  if (password.length < 8) return { error: "Use at least 8 characters for your password.", values };
  try {
    const c = await store().createCustomer({ name: name || null, email, passwordHash: await hashPassword(password) });
    await startSession(c.id);
  } catch (e) {
    if ((e as Error).message === "EMAIL_TAKEN") return { error: "An account with this email already exists. Log in instead.", values };
    throw e;
  }
  redirect(safeNext(clean(form.get("next"))));
}

export async function logIn(_: FormState, form: FormData): Promise<FormState> {
  const email = clean(form.get("email")).toLowerCase();
  const password = clean(form.get("password"));
  const c = await store().getCustomerByEmail(email);
  if (!c || !(await verifyPassword(password, c.passwordHash))) {
    return { error: "That email and password don't match. Check them and try again.", values: { email } };
  }
  await startSession(c.id);
  redirect(safeNext(clean(form.get("next"))));
}

export async function logOut() {
  await endSession();
  redirect("/");
}

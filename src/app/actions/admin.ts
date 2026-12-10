"use server";

import { revalidatePath } from "next/cache";
import { getCurrentCustomer, isAdmin } from "@/lib/auth/session";
import { store } from "@/lib/db";
import { retryFulfilment, sendOrderEmail } from "@/lib/orders";

async function requireAdmin() {
  if (!isAdmin(await getCurrentCustomer())) throw new Error("Not allowed");
}

export async function retryOrderAction(form: FormData) {
  await requireAdmin();
  await retryFulfilment(String(form.get("orderId")));
  revalidatePath("/admin");
}

export async function resendEmailAction(form: FormData) {
  await requireAdmin();
  const o = await store().getOrder(String(form.get("orderId")));
  if (o) await sendOrderEmail(o);
  revalidatePath("/admin");
}

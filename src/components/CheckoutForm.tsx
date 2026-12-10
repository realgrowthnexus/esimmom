"use client";

import Link from "next/link";
import { useActionState } from "react";
import { checkoutAction, type CheckoutState } from "@/app/actions/checkout";

export function CheckoutForm({ planId, priceLabel, defaultEmail, testMode }: { planId: string; priceLabel: string; defaultEmail?: string; testMode: boolean }) {
  const [state, action, pending] = useActionState<CheckoutState, FormData>(checkoutAction, { email: defaultEmail });
  return (
    <form action={action} className="space-y-5" noValidate>
      <input type="hidden" name="planId" value={planId} />
      <div>
        <label className="label" htmlFor="email">Email for your eSIM</label>
        <input className="input" id="email" name="email" type="email" autoComplete="email" required defaultValue={state.email} />
        <p className="mt-1 text-sm text-muted">We send your QR code and receipt here.</p>
      </div>
      <label className="flex items-start gap-3 text-sm leading-6">
        <input type="checkbox" name="compatible" className="mt-1 h-5 w-5 accent-plum-700" required />
        <span>
          My phone is unlocked and <Link href="/compatibility" target="_blank" className="font-semibold text-plum-700 underline">supports eSIM</Link>. I agree to the{" "}
          <Link href="/terms" target="_blank" className="font-semibold text-plum-700 underline">terms</Link> and{" "}
          <Link href="/refund-policy" target="_blank" className="font-semibold text-plum-700 underline">refund policy</Link>.
        </span>
      </label>
      {state.error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm font-semibold text-red-800">{state.error}</p>}
      <button type="submit" className="btn-primary w-full text-lg" disabled={pending}>
        {pending ? "Opening secure payment…" : `Pay ${priceLabel} securely`}
      </button>
      <p className="text-center text-xs text-muted">
        {testMode ? "TEST MODE: no real payment is taken." : "Card, Apple Pay and Google Pay, processed by Stripe. We never see your card details."}
      </p>
    </form>
  );
}

"use client";

import Link from "next/link";
import { useActionState } from "react";
import type { FormState } from "@/app/actions/auth";

type Props = {
  mode: "login" | "signup";
  action: (s: FormState, f: FormData) => Promise<FormState>;
  next?: string;
};

export function AuthForm({ mode, action, next }: Props) {
  const [state, formAction, pending] = useActionState(action, {});
  const q = next ? `?next=${encodeURIComponent(next)}` : "";
  return (
    <form action={formAction} className="card space-y-4 p-6" noValidate>
      <input type="hidden" name="next" value={next ?? "/account"} />
      {mode === "signup" && (
        <div>
          <label className="label" htmlFor="name">Name <span className="font-normal text-muted">(optional)</span></label>
          <input className="input" id="name" name="name" autoComplete="name" defaultValue={state.values?.name} />
        </div>
      )}
      <div>
        <label className="label" htmlFor="email">Email</label>
        <input className="input" id="email" name="email" type="email" autoComplete="email" required defaultValue={state.values?.email} />
      </div>
      <div>
        <label className="label" htmlFor="password">Password</label>
        <input className="input" id="password" name="password" type="password" required minLength={8} autoComplete={mode === "signup" ? "new-password" : "current-password"} />
        {mode === "signup" && <p className="mt-1 text-sm text-muted">At least 8 characters.</p>}
      </div>
      {state.error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm font-semibold text-red-800">{state.error}</p>}
      <button type="submit" className="btn-plum w-full" disabled={pending}>
        {pending ? "Please wait…" : mode === "signup" ? "Create account" : "Log in"}
      </button>
      <p className="text-center text-sm text-muted">
        {mode === "signup" ? (
          <>Already have an account? <Link href={`/account/login${q}`} className="font-semibold text-plum-700 underline">Log in</Link></>
        ) : (
          <>New here? <Link href={`/account/signup${q}`} className="font-semibold text-plum-700 underline">Create an account</Link></>
        )}
      </p>
    </form>
  );
}

"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

// Only strictly necessary cookies are used today (login session). The banner records consent
// so analytics/marketing tags can be added later and loaded only after "Accept all".
const KEY = "esm_cookie_consent";

export function CookieBanner() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reading localStorage after mount
    setOpen(!localStorage.getItem(KEY));
  }, []);
  if (!open) return null;
  const choose = (v: "all" | "necessary") => {
    localStorage.setItem(KEY, JSON.stringify({ v, at: new Date().toISOString() }));
    setOpen(false);
  };
  return (
    <div role="dialog" aria-label="Cookie preferences" className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-2xl rounded-xl border border-line bg-white p-3 shadow-xl sm:p-5">
      <p className="text-sm leading-6 text-ink">
        We use essential cookies to run this site. Analytics cookies only with your OK.{" "}
        <Link href="/cookies" className="font-semibold text-plum-700 underline">Cookie policy</Link>
      </p>
      <div className="mt-2 flex flex-wrap gap-2">
        <button type="button" className="btn-plum px-4 py-2 text-sm" onClick={() => choose("all")}>Accept all</button>
        <button type="button" className="btn-ghost px-4 py-2 text-sm" onClick={() => choose("necessary")}>Essential only</button>
      </div>
    </div>
  );
}

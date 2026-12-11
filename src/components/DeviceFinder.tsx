"use client";

import { useState } from "react";
import type { DEVICES } from "@/lib/catalog/devices";

export function DeviceFinder({ devices }: { devices: typeof DEVICES }) {
  const [q, setQ] = useState("");
  const s = q.trim().toLowerCase();
  const filtered = devices
    .map((g) => ({ ...g, models: g.models.filter((m) => !s || `${g.brand} ${m}`.toLowerCase().includes(s)) }))
    .filter((g) => g.models.length > 0);
  return (
    <div>
      <label htmlFor="device-q" className="label">Find your phone</label>
      <input id="device-q" type="search" className="input" placeholder="e.g. iPhone 13, Galaxy S23, Pixel 7" value={q} onChange={(e) => setQ(e.target.value)} />
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {filtered.map((g) => (
          <div key={g.brand} className="card p-5">
            <h3 className="mb-2 font-bold text-plum-900">{g.brand}</h3>
            <ul className="space-y-1 text-sm">
              {g.models.map((m) => <li key={m} className="flex gap-2"><span aria-hidden className="text-mint-700">✓</span>{m}</li>)}
            </ul>
          </div>
        ))}
        {filtered.length === 0 && (
          <p className="card p-5 sm:col-span-2">
            We couldn&apos;t find &ldquo;{q}&rdquo;. Dial <b>*#06#</b>: if you see an <b>EID</b> number, your phone supports eSIM. Or contact us and we&apos;ll check.
          </p>
        )}
      </div>
    </div>
  );
}

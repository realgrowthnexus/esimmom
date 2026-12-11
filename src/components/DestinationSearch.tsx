"use client";

import { useRouter } from "next/navigation";
import { useId, useMemo, useState } from "react";
import { Flag } from "./Flag";

export type SearchItem = { slug: string; name: string; iso2: string; kind: "country" | "region" };

export function DestinationSearch({ items, size = "lg" }: { items: SearchItem[]; size?: "lg" | "md" }) {
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const router = useRouter();
  const listId = useId();

  const results = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return [];
    return items
      .filter((i) => i.name.toLowerCase().includes(s))
      .sort((a, b) => Number(!b.name.toLowerCase().startsWith(s)) - Number(!a.name.toLowerCase().startsWith(s)))
      .slice(0, 8);
  }, [q, items]);

  const go = (slug: string) => router.push(`/esim/${slug}`);

  return (
    <form
      role="search"
      className="relative"
      onSubmit={(e) => {
        e.preventDefault();
        if (results[active]) go(results[active].slug);
        else router.push(`/esim?q=${encodeURIComponent(q)}`);
      }}
    >
      <label htmlFor={`${listId}-input`} className="sr-only">Where are you travelling?</label>
      <div className="flex gap-2 rounded-full bg-white p-2 pl-4 shadow-[0_20px_50px_-20px_rgb(0_0_0/0.6)] ring-1 ring-black/5 transition-shadow focus-within:ring-4 focus-within:ring-mint-500/40">
        <input
          id={`${listId}-input`}
          type="search"
          autoComplete="off"
          placeholder="Where are you travelling? e.g. Egypt"
          className={`min-w-0 flex-1 rounded-lg px-3 text-ink placeholder:text-muted focus:outline-none ${size === "lg" ? "py-3 text-lg" : "py-2 text-base"}`}
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setActive(0);
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") { e.preventDefault(); setActive((a) => Math.min(a + 1, results.length - 1)); }
            if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
            if (e.key === "Escape") setQ("");
          }}
          role="combobox"
          aria-expanded={results.length > 0}
          aria-controls={listId}
          aria-activedescendant={results[active] ? `${listId}-${results[active].slug}` : undefined}
        />
        <button type="submit" className="btn-primary">Find eSIM</button>
      </div>
      {results.length > 0 && (
        <ul id={listId} role="listbox" className="pop-in absolute inset-x-0 top-full z-30 mt-2 overflow-hidden rounded-2xl border border-line bg-white text-left shadow-xl">
          {results.map((r, i) => (
            <li
              key={r.slug}
              id={`${listId}-${r.slug}`}
              role="option"
              aria-selected={i === active}
              className={`flex cursor-pointer items-center gap-3 px-4 py-3 text-ink transition-colors duration-150 ${i === active ? "bg-plum-50" : ""}`}
              onMouseEnter={() => setActive(i)}
              onMouseDown={(e) => { e.preventDefault(); go(r.slug); }}
            >
              <Flag code={r.iso2} size={28} />
              <span className="font-semibold">{r.name}</span>
              {r.kind === "region" && <span className="ml-auto rounded bg-mint-50 px-2 py-0.5 text-xs font-bold text-mint-700">Regional</span>}
            </li>
          ))}
        </ul>
      )}
    </form>
  );
}

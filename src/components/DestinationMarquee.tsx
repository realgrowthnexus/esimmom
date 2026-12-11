import Link from "next/link";
import { Flag } from "./Flag";
import { formatGbp } from "@/lib/money";

type Item = { slug: string; name: string; iso2: string; fromPence?: number };

/** A slowly moving strip of destination chips. The list is drawn twice for a seamless loop; the copy is hidden from assistive tech. */
export function DestinationMarquee({ items }: { items: Item[] }) {
  const chip = (d: Item, copy: boolean) => (
    <Link
      key={`${copy ? "c-" : ""}${d.slug}`}
      href={`/esim/${d.slug}`}
      tabIndex={copy ? -1 : undefined}
      className="mr-3 inline-flex shrink-0 items-center gap-2.5 rounded-full bg-white/10 py-1.5 pr-4 pl-1.5 text-sm font-semibold text-white ring-1 ring-white/15 backdrop-blur-sm transition-[background-color,translate,color] duration-200 hover:-translate-y-0.5 hover:bg-white hover:text-plum-900"
    >
      <span className="relative h-7 w-7 overflow-hidden rounded-full ring-1 ring-black/10">
        <Flag code={d.iso2} size={40} className="absolute inset-0 h-full w-full rounded-none! ring-0!" />
      </span>
      {d.name}
      {d.fromPence !== undefined && <span className="font-normal opacity-70">from {formatGbp(d.fromPence)}</span>}
    </Link>
  );
  return (
    <div className="marquee py-2">
      <div className="marquee-track">
        <div className="flex">{items.map((d) => chip(d, false))}</div>
        <div className="flex" aria-hidden>
          {items.map((d) => chip(d, true))}
        </div>
      </div>
    </div>
  );
}

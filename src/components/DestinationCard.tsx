import Link from "next/link";
import { Flag } from "./Flag";
import { formatGbp } from "@/lib/money";

/** One destination as a compact row: round flag, name, "from" price, chevron. */
export function DestinationCard({ slug, name, iso2, fromPence, sub }: { slug: string; name: string; iso2: string; fromPence?: number; sub?: string }) {
  const detail = fromPence !== undefined ? `from ${formatGbp(fromPence)}` : sub;
  return (
    <Link
      href={`/esim/${slug}`}
      className="soft-tile group flex items-center gap-3.5 px-4 py-3.5 transition-colors duration-200 hover:bg-plum-50 focus-visible:bg-plum-50"
    >
      <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full ring-1 ring-black/10">
        <Flag code={iso2} size={56} className="absolute inset-0 h-full w-full rounded-none! ring-0!" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[1.0625rem] font-semibold text-plum-900">{name}</span>
        {detail ? <span className="block truncate text-sm text-muted">{detail}</span> : null}
      </span>
      <svg aria-hidden width="20" height="20" viewBox="0 0 20 20" className="shrink-0 text-plum-600 transition-transform duration-200 ease-out group-hover:translate-x-0.5">
        <path d="M8 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </Link>
  );
}

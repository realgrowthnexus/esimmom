import Link from "next/link";
import { Flag } from "./Flag";
import { formatGbp } from "@/lib/money";

export function DestinationCard({ slug, name, iso2, fromPence, sub }: { slug: string; name: string; iso2: string; fromPence?: number; sub?: string }) {
  return (
    <Link href={`/esim/${slug}`} className="card group flex items-center gap-3 p-4 transition-colors hover:border-plum-600">
      <Flag code={iso2} size={40} />
      <span className="min-w-0 flex-1">
        <span className="block truncate font-bold text-plum-900">{name}</span>
        {sub ? <span className="block truncate text-sm text-muted">{sub}</span> : null}
      </span>
      {fromPence !== undefined && (
        <span className="text-right">
          <span className="block text-xs text-muted">from</span>
          <span className="block font-extrabold text-plum-700">{formatGbp(fromPence)}</span>
        </span>
      )}
    </Link>
  );
}

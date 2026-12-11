import Link from "next/link";
import { Flag } from "./Flag";
import { formatGbp } from "@/lib/money";

export function DestinationCard({ slug, name, iso2, fromPence, sub }: { slug: string; name: string; iso2: string; fromPence?: number; sub?: string }) {
  return (
    <Link href={`/esim/${slug}`} className="card group flex items-center gap-3 p-4 transition-[border-color,box-shadow,translate] duration-300 ease-out hover:-translate-y-0.5 hover:border-plum-600/40 hover:shadow-[0_16px_32px_-20px_rgb(29_21_48/0.45)]">
      <Flag code={iso2} size={40} className="transition-transform duration-300 ease-out group-hover:scale-110" />
      <span className="min-w-0 flex-1">
        <span className="block truncate font-bold text-plum-900">{name}</span>
        {sub ? <span className="block truncate text-sm text-muted">{sub}</span> : null}
      </span>
      {fromPence !== undefined && (
        <span className="text-right">
          <span className="block text-xs text-muted">from</span>
          <span className="block font-display font-extrabold text-plum-700">{formatGbp(fromPence)}</span>
        </span>
      )}
    </Link>
  );
}

import Link from "next/link";
import { ViewTransition } from "react";
import { destinationPhoto } from "@/lib/catalog/photos";
import { formatGbp } from "@/lib/money";
import { Flag } from "./Flag";
import { Photo } from "./Photo";

/**
 * Photo card for a destination. The photo morphs into the destination page banner
 * on navigation (shared view transition name). Without a photo, the flag fills the tile.
 */
export function DestinationTile({
  slug,
  name,
  iso2,
  fromPence,
  sub,
  size = "md",
}: {
  slug: string;
  name: string;
  iso2: string;
  fromPence?: number;
  sub?: string;
  size?: "md" | "lg";
}) {
  const photo = destinationPhoto(slug);
  return (
    <Link
      href={`/esim/${slug}`}
      className={`group relative isolate flex overflow-hidden rounded-3xl bg-plum-900 text-white shadow-[0_1px_0_rgb(29_21_48/0.04)] ring-1 ring-plum-950/5 transition-[box-shadow,translate] duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_24px_48px_-24px_rgb(29_21_48/0.55)] ${
        size === "lg" ? "aspect-[4/5] sm:aspect-auto sm:h-full sm:min-h-[26rem]" : "aspect-[4/5]"
      }`}
    >
      <ViewTransition name={`dest-${slug}`} share="morph" default="none">
        <span className="absolute inset-0 -z-10 block transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06]">
          {photo ? (
            <Photo photo={photo} sizes={size === "lg" ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"} />
          ) : (
            <span className="absolute inset-0 block bg-plum-800">
              <Flag code={iso2} size={480} className="absolute inset-0 h-full w-full scale-125 opacity-70 blur-2xl" />
            </span>
          )}
        </span>
      </ViewTransition>
      <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-plum-950/90 via-plum-950/25 to-transparent" />

      <span className="mt-auto flex w-full items-end justify-between gap-3 p-5">
        <span className="min-w-0">
          <Flag code={iso2} size={28} className="mb-3 shadow-sm" />
          <span className={`block font-display font-bold leading-tight ${size === "lg" ? "text-3xl" : "text-xl"}`}>{name}</span>
          {sub ? <span className="mt-1 block truncate text-sm text-white/75">{sub}</span> : null}
        </span>
        {fromPence !== undefined && (
          <span className="shrink-0 rounded-2xl bg-white/95 px-3 py-2 text-right text-plum-950 backdrop-blur transition-colors duration-300 group-hover:bg-mint-300">
            <span className="block text-[11px] font-semibold text-muted group-hover:text-plum-900">from</span>
            <span className="block font-display text-lg font-bold leading-none">{formatGbp(fromPence)}</span>
          </span>
        )}
      </span>
    </Link>
  );
}

import type { Metadata } from "next";
import { COUNTRIES, REGIONS, REGION_LABELS, type RegionKey } from "@/lib/catalog/destinations";
import { fromPrices } from "@/lib/catalog/prices";
import { SEARCH_ITEMS } from "@/lib/catalog/search";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { DestinationCard } from "@/components/DestinationCard";
import { DestinationSearch } from "@/components/DestinationSearch";
import { DestinationTile } from "@/components/DestinationTile";
import { Photo } from "@/components/Photo";
import { PhotoCredit } from "@/components/PhotoCredit";
import { SECTION_PHOTOS } from "@/lib/catalog/photos";

export const metadata: Metadata = {
  title: "eSIM destinations: 60+ countries and regional plans",
  description: "Travel eSIMs for 60+ countries and regional plans for Europe, Asia, the Middle East and more. Instant QR code, prices in GBP.",
  alternates: { canonical: "/esim" },
};

export default async function DestinationsPage() {
  const prices = await fromPrices([...COUNTRIES.map((c) => c.slug), ...REGIONS.map((r) => r.slug)]);
  const groups = (Object.keys(REGION_LABELS) as RegionKey[]).map((k) => ({
    key: k,
    label: REGION_LABELS[k],
    countries: COUNTRIES.filter((c) => c.region === k).sort((a, b) => a.name.localeCompare(b.name)),
  }));

  const photo = SECTION_PHOTOS.airport;
  return (
    <>
      <section className="relative isolate overflow-hidden bg-plum-950 text-white">
        <div className="absolute inset-0 -z-10">
          <Photo photo={photo} sizes="100vw" priority className="opacity-60" />
          <div className="absolute inset-0 bg-gradient-to-r from-plum-950 via-plum-950/85 to-plum-900/40" />
        </div>
        <div className="container-page py-14 sm:py-20">
          <Breadcrumbs light items={[{ name: "Home", path: "/" }, { name: "Destinations", path: "/esim" }]} />
          <h1 className="hero-in mt-6 font-display text-4xl font-extrabold tracking-tight sm:text-6xl">Where are you going?</h1>
          <p className="hero-in mt-4 text-lg text-plum-100" style={{ ["--i" as string]: 1 }}>
            eSIMs for {COUNTRIES.length} countries and {REGIONS.length} regional plans, priced in pounds.
          </p>
          <div className="hero-in mt-8 max-w-xl" style={{ ["--i" as string]: 2 }}>
            <DestinationSearch items={SEARCH_ITEMS} size="md" />
          </div>
          <nav aria-label="Jump to region" className="hero-in mt-6 flex flex-wrap gap-2 text-sm" style={{ ["--i" as string]: 3 }}>
            {[{ key: "regional", label: "Regional plans" }, ...groups.filter((g) => g.countries.length).map((g) => ({ key: g.key, label: g.label }))].map((g) => (
              <a key={g.key} href={`#${g.key}`} className="rounded-full bg-white/10 px-3 py-1.5 font-semibold ring-1 ring-white/15 transition-colors hover:bg-white/20">
                {g.label}
              </a>
            ))}
          </nav>
          <PhotoCredit photo={photo} className="mt-10 block text-white/50" />
        </div>
      </section>

      <div className="container-page pb-10">
        <section id="regional" className="mt-14 scroll-mt-24">
          <h2 className="reveal mb-6 font-display text-3xl font-extrabold text-plum-900">Regional plans</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {REGIONS.map((r) => (
              <div key={r.slug} className="reveal">
                <DestinationTile slug={r.slug} name={r.name} iso2={r.iso2} fromPence={prices[r.slug]} sub={`${r.countries.length} countries`} />
              </div>
            ))}
          </div>
        </section>

        {groups.map((g) => (
          <section key={g.key} id={g.key} className="mt-14 scroll-mt-24">
            <h2 className="reveal mb-5 font-display text-2xl font-extrabold text-plum-900 sm:text-3xl">{g.label}</h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {g.countries.map((c) => (
                <div key={c.slug} className="reveal">
                  <DestinationCard slug={c.slug} name={c.name} iso2={c.iso2} fromPence={prices[c.slug]} />
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}

import type { Metadata } from "next";
import { COUNTRIES, REGIONS, REGION_LABELS, type RegionKey } from "@/lib/catalog/destinations";
import { fromPrices } from "@/lib/catalog/prices";
import { SEARCH_ITEMS } from "@/lib/catalog/search";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { DestinationCard } from "@/components/DestinationCard";
import { DestinationSearch } from "@/components/DestinationSearch";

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

  return (
    <div className="container-page py-10">
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Destinations", path: "/esim" }]} />
      <h1 className="mt-4 text-3xl font-extrabold text-plum-900 sm:text-4xl">Where are you going?</h1>
      <p className="mt-2 text-lg text-muted">eSIMs for {COUNTRIES.length} countries and {REGIONS.length} regional plans.</p>
      <div className="mt-6 max-w-xl">
        <DestinationSearch items={SEARCH_ITEMS} size="md" />
      </div>

      <section id="regional" className="mt-12 scroll-mt-20">
        <h2 className="mb-4 text-2xl font-extrabold text-plum-900">Regional plans</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {REGIONS.map((r) => (
            <DestinationCard key={r.slug} slug={r.slug} name={r.name} iso2={r.iso2} fromPence={prices[r.slug]} sub={`${r.countries.length} countries`} />
          ))}
        </div>
      </section>

      {groups.map((g) => (
        <section key={g.key} id={g.key} className="mt-12 scroll-mt-20">
          <h2 className="mb-4 text-2xl font-extrabold text-plum-900">{g.label}</h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {g.countries.map((c) => (
              <DestinationCard key={c.slug} slug={c.slug} name={c.name} iso2={c.iso2} fromPence={prices[c.slug]} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

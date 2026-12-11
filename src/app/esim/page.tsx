import type { Metadata } from "next";
import { COUNTRIES, REGIONS, REGION_LABELS, type RegionKey } from "@/lib/catalog/destinations";
import { fromPrices } from "@/lib/catalog/prices";
import { SEARCH_ITEMS } from "@/lib/catalog/search";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { DestinationCard } from "@/components/DestinationCard";
import { DestinationSearch } from "@/components/DestinationSearch";
import { HeroBackdrop } from "@/components/HeroBackdrop";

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

  const jump = [{ key: "regional", label: "Regional plans" }, ...groups.filter((g) => g.countries.length).map((g) => ({ key: g.key, label: g.label }))];
  return (
    <>
      <section className="hero-shell">
        <HeroBackdrop />
        <div className="container-page max-w-3xl pt-6 pb-32 text-center sm:pb-36">
          <div className="text-left">
            <Breadcrumbs light items={[{ name: "Home", path: "/" }, { name: "Destinations", path: "/esim" }]} />
          </div>
          <h1 className="hero-in mt-8 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">Where are you going?</h1>
          <p className="hero-in mt-4 text-lg text-plum-100" style={{ ["--i" as string]: 1 }}>
            eSIMs for {COUNTRIES.length} countries and {REGIONS.length} regional plans, priced in pounds.
          </p>
          <div className="hero-in mx-auto mt-8 max-w-xl text-left" style={{ ["--i" as string]: 2 }}>
            <DestinationSearch items={SEARCH_ITEMS} />
          </div>
        </div>
      </section>

      <div className="container-page -mt-20 pb-16">
        <div className="panel shadow-[0_30px_60px_-40px_rgb(29_21_48/0.35)]">
          <nav aria-label="Jump to region" className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
            {jump.map((g) => (
              <a key={g.key} href={`#${g.key}`} className="shrink-0 rounded-full bg-canvas px-4 py-2 text-sm font-semibold text-plum-900 transition-colors hover:bg-plum-50">
                {g.label}
              </a>
            ))}
          </nav>

          <section id="regional" className="mt-10 scroll-mt-24">
            <h2 className="mb-4 text-2xl font-extrabold text-plum-900">Regional plans</h2>
            <p className="-mt-2 mb-4 text-muted">One eSIM that works across several countries.</p>
            <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {REGIONS.map((r) => (
                <DestinationCard key={r.slug} slug={r.slug} name={r.name} iso2={r.iso2} fromPence={prices[r.slug]} />
              ))}
            </div>
          </section>

          {groups.map((g) => (
            <section key={g.key} id={g.key} className="mt-10 scroll-mt-24">
              <h2 className="mb-4 text-2xl font-extrabold text-plum-900">{g.label}</h2>
              <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                {g.countries.map((c) => (
                  <DestinationCard key={c.slug} slug={c.slug} name={c.name} iso2={c.iso2} fromPence={prices[c.slug]} />
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}

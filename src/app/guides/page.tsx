import type { Metadata } from "next";
import Link from "next/link";
import { GUIDES } from "@/lib/catalog/content";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "eSIM travel guides for UK travellers",
  description: "Will my UK phone work abroad? Which eSIM is best for my trip? Simple guides to staying connected in 60+ countries.",
  alternates: { canonical: "/guides" },
};

function Section({ title, items }: { title: string; items: typeof GUIDES }) {
  return (
    <section className="mt-10">
      <h2 className="mb-4 text-2xl font-extrabold text-plum-900">{title}</h2>
      <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((g) => (
          <li key={g.slug}><Link href={`/guides/${g.slug}`} className="card block p-4 font-semibold text-plum-900 hover:border-plum-600">{g.title}</Link></li>
        ))}
      </ul>
    </section>
  );
}

export default function GuidesPage() {
  const general = GUIDES.filter((g) => !g.destination);
  const best = GUIDES.filter((g) => g.slug.startsWith("best-esim-for-"));
  const phone = GUIDES.filter((g) => g.slug.startsWith("does-my-uk-phone-work-in-"));
  return (
    <div className="container-page py-10">
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Guides", path: "/guides" }]} />
      <h1 className="mt-4 text-3xl font-extrabold text-plum-900 sm:text-4xl">Travel connectivity guides</h1>
      <p className="mt-2 text-lg text-muted">Straight answers for UK travellers on roaming, eSIMs and staying online abroad.</p>
      <Section title="eSIM basics" items={general} />
      <Section title="Best eSIM for your trip" items={best} />
      <Section title="Does my UK phone work abroad?" items={phone} />
    </div>
  );
}

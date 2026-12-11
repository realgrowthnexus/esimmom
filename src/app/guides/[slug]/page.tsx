import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { GUIDES, getGuide } from "@/lib/catalog/content";
import { getDestination } from "@/lib/catalog/destinations";
import { getRetailPlans } from "@/lib/pricing";
import { formatGbp } from "@/lib/money";
import { absUrl } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Flag } from "@/components/Flag";
import { JsonLd } from "@/components/JsonLd";

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: PageProps<"/guides/[slug]">): Promise<Metadata> {
  const g = getGuide((await params).slug);
  if (!g) return {};
  return { title: g.title, description: g.description, alternates: { canonical: `/guides/${g.slug}` }, openGraph: { type: "article", title: g.title } };
}

export default async function GuidePage({ params }: PageProps<"/guides/[slug]">) {
  const g = getGuide((await params).slug);
  if (!g) notFound();
  const d = g.destination ? getDestination(g.destination) : undefined;
  const plans = d ? await getRetailPlans(d.slug) : [];

  return (
    <article className="container-page max-w-3xl py-10">
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Article", headline: g.title, description: g.description, url: absUrl(`/guides/${g.slug}`), publisher: { "@type": "Organization", name: "eSIM Mom" } }} />
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Guides", path: "/guides" }, { name: g.title, path: `/guides/${g.slug}` }]} />
      <h1 className="mt-4 text-3xl font-extrabold leading-tight text-plum-900 sm:text-4xl">{g.title}</h1>
      <p className="mt-3 text-lg text-muted">{g.description}</p>
      <div className="prose-page mt-4">
        {g.sections.map((s) => (
          <section key={s.h}>
            <h2>{s.h}</h2>
            {s.p.map((p) => <p key={p}>{p}</p>)}
          </section>
        ))}
      </div>
      {d ? (
        <aside className="card mt-10 flex flex-wrap items-center gap-4 p-5">
          <Flag code={d.iso2} size={48} />
          <div className="flex-1">
            <p className="text-lg font-bold text-plum-900">eSIM for {d.name}</p>
            {plans[0] && <p className="text-muted">Plans from {formatGbp(plans[0].pricePence)}, instant QR code</p>}
          </div>
          <Link href={`/esim/${d.slug}`} className="btn-primary">See {d.name} plans</Link>
        </aside>
      ) : (
        <aside className="card mt-10 flex flex-wrap items-center justify-between gap-4 p-5">
          <p className="text-lg font-bold text-plum-900">Ready for your trip?</p>
          <Link href="/esim" className="btn-primary">Find your eSIM</Link>
        </aside>
      )}
    </article>
  );
}

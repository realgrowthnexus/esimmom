import type { Metadata } from "next";
import { Fragment } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { COUNTRIES, DESTINATIONS, REGION_LABELS, getDestination, regionsCovering, relatedCountries } from "@/lib/catalog/destinations";
import { destinationFaq, destinationIntro, guidesForDestination, roamingNote } from "@/lib/catalog/content";
import { editorialFor } from "@/lib/catalog/editorial";
import { getRetailPlans } from "@/lib/pricing";
import { formatGbp } from "@/lib/money";
import { absUrl, faqLd } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { DestinationCard } from "@/components/DestinationCard";
import { Faq } from "@/components/Faq";
import { Flag } from "@/components/Flag";
import { JsonLd } from "@/components/JsonLd";
import { PlanPicker } from "@/components/PlanPicker";
import { Icon } from "@/components/Icon";
import { Photo } from "@/components/Photo";
import { PhotoCredit } from "@/components/PhotoCredit";
import { destinationPhoto, unsplashUrl } from "@/lib/catalog/photos";
import { HeroBackdrop } from "@/components/HeroBackdrop";

export function generateStaticParams() {
  return DESTINATIONS.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: PageProps<"/esim/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const d = getDestination(slug);
  if (!d) return {};
  const plans = await getRetailPlans(slug);
  const from = plans[0] ? ` from ${formatGbp(plans[0].pricePence)}` : "";
  const title = d.kind === "region" ? `${d.name} eSIM: one plan for ${d.countries.length} countries` : `eSIM for ${d.name} from the UK`;
  return {
    title,
    description: `Buy an eSIM for ${d.name}${from}. Instant QR code, no app, keep your UK number. ${d.kind === "country" ? `Connects to ${d.networks.slice(0, 2).join(" and ")}.` : ""}`.trim(),
    alternates: { canonical: `/esim/${slug}` },
    openGraph: { title, url: `/esim/${slug}` },
  };
}

export default async function DestinationPage({ params }: PageProps<"/esim/[slug]">) {
  const { slug } = await params;
  const d = getDestination(slug);
  if (!d) notFound();

  const plans = await getRetailPlans(slug);
  const faqs = destinationFaq(d);
  const editorial = editorialFor(d.slug);
  const guides = guidesForDestination(slug);
  const regional = d.kind === "country" ? regionsCovering(slug) : [];
  const related = d.kind === "country" ? relatedCountries(d) : [];
  const covered = d.kind === "region" ? COUNTRIES.filter((c) => d.countries.includes(c.slug)) : [];
  const photo = destinationPhoto(slug);
  const heading = d.kind === "region" ? `${d.name} eSIM` : `eSIM for ${d.name}`;

  const productLd = plans.length
    ? {
        "@context": "https://schema.org",
        "@type": "Product",
        name: `${heading} – travel data plans`,
        description: destinationIntro(d),
        brand: { "@type": "Brand", name: "eSIM Mom" },
        image: photo ? unsplashUrl(photo, 1200) : absUrl(`/flags/${d.iso2}.svg`),
        offers: {
          "@type": "AggregateOffer",
          priceCurrency: "GBP",
          lowPrice: (plans[0].pricePence / 100).toFixed(2),
          highPrice: (plans[plans.length - 1].pricePence / 100).toFixed(2),
          offerCount: plans.length,
          availability: "https://schema.org/InStock",
          url: absUrl(`/esim/${slug}`),
        },
      }
    : null;

  return (
    <>
      {productLd && <JsonLd data={productLd} />}
      <JsonLd data={faqLd(faqs)} />

      <div className="hero-shell">
        <HeroBackdrop />
        <div className="container-page pt-6 pb-16">
          <Breadcrumbs light items={[{ name: "Home", path: "/" }, { name: "Destinations", path: "/esim" }, { name: heading, path: `/esim/${slug}` }]} />

          <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_26rem] lg:grid-rows-[auto_1fr] lg:items-start lg:gap-x-8">
            <header className="lg:col-start-1 lg:row-start-1 lg:pt-4">
              <div className="flex items-center gap-4">
                <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full ring-4 ring-white/15 sm:h-16 sm:w-16">
                  <Flag code={d.iso2} size={96} className="absolute inset-0 h-full w-full rounded-none! ring-0!" />
                </span>
                <h1 className="hero-in text-4xl leading-[1.05] font-extrabold tracking-tight text-white sm:text-5xl">{heading}</h1>
              </div>
            </header>

            <div id="plans" className="hero-in scroll-mt-24 lg:sticky lg:top-24 lg:col-start-2 lg:row-span-2 lg:row-start-1" style={{ ["--i" as string]: 1 }}>
              <PlanPicker
                destination={d.name}
                plans={plans.map((p) => ({
                  id: p.id,
                  dataMb: p.dataMb,
                  validityDays: p.validityDays,
                  pricePence: p.pricePence,
                  pricePerGbPence: p.pricePerGbPence,
                  networks: p.networks,
                  speed: p.speed,
                  hotspot: p.hotspot,
                }))}
              />
            </div>

            <div className="lg:col-start-1 lg:row-start-2">
              <p className="max-w-2xl text-lg leading-8 text-plum-100">{destinationIntro(d)}</p>
              <ul className="mt-6 grid max-w-2xl gap-2.5 sm:grid-cols-2">
                {[
                  { icon: "qr" as const, t: "QR code in seconds, no app" },
                  { icon: "sim" as const, t: "Keep your UK number for calls" },
                  { icon: "globe" as const, t: d.kind === "country" ? `Runs on ${d.networks.slice(0, 2).join(" and ")}` : `${d.countries.length} countries on one plan` },
                  { icon: "shield" as const, t: "Starts when you first connect" },
                ].map((f) => (
                  <li key={f.t} className="flex items-center gap-3 rounded-2xl bg-white/10 px-4 py-3 ring-1 ring-white/15">
                    <Icon name={f.icon} className="h-5 w-5 shrink-0 text-mint-300" />
                    <span className="text-[0.9375rem] font-semibold text-white">{f.t}</span>
                  </li>
                ))}
              </ul>
              {photo && (
                <figure className="relative mt-8 hidden h-64 overflow-hidden rounded-[2rem] lg:block">
                  <Photo photo={photo} sizes="(min-width: 1024px) 45vw, 100vw" />
                  <PhotoCredit photo={photo} className="absolute right-3 bottom-3 rounded-full bg-black/35 px-2.5 py-1 text-white/90 backdrop-blur" />
                </figure>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="container-page grid gap-8 pb-16 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <div className="panel reveal prose-page [&>h2:first-child]:mt-0">
          <h2>Why use an eSIM in {d.name}?</h2>
          <p>{roamingNote(d)}</p>
          {editorial && (
            <>
              <h2>Mobile data in {d.name}: what to know</h2>
              <p>{editorial.lead}</p>
              {editorial.tips.map((t) => (
                <Fragment key={t.h}>
                  <h3>{t.h}</h3>
                  <p>{t.p}</p>
                </Fragment>
              ))}
            </>
          )}
          {d.kind === "country" ? (
            <>
              <h2>Coverage and networks in {d.name}</h2>
              <p>
                Our {d.name} eSIMs run on {d.networks.join(", ")}. Expect 4G across cities and main tourist areas, with 5G where the plan and your phone support it.
                Coverage in remote areas depends on the local network.
              </p>
            </>
          ) : (
            <>
              <h2>Countries covered</h2>
              <ul className="!list-none !pl-0 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {covered.map((c) => (
                  <li key={c.slug} className="flex items-center gap-2">
                    <Flag code={c.iso2} size={20} />
                    <Link href={`/esim/${c.slug}`} className="!font-normal">{c.name}</Link>
                  </li>
                ))}
              </ul>
            </>
          )}
          <h2>How to set up your eSIM</h2>
          <ol>
            <li>Choose a plan above and pay securely.</li>
            <li>Scan the QR code we show you (also sent by email) while on Wi-Fi at home.</li>
            <li>When you land in {d.name}, switch mobile data to the eSIM and turn on data roaming for that line.</li>
          </ol>
          <p><Link href="/how-it-works">Read the full installation guide</Link> · <Link href="/compatibility">Check your phone is compatible</Link></p>

          <h2>{d.name} eSIM FAQ</h2>
          <div className="not-prose">
            <Faq items={faqs} />
          </div>
        </div>

        <aside className="space-y-6">
          {regional.length > 0 && (
            <div className="panel reveal p-5!">
              <h2 className="mb-3 text-lg font-bold text-plum-900">Travelling further?</h2>
              <div className="space-y-2">
                {regional.map((r) => (
                  <DestinationCard key={r.slug} slug={r.slug} name={`${r.name} eSIM`} iso2={r.iso2} sub={`${r.countries.length} countries, one plan`} />
                ))}
              </div>
            </div>
          )}
          {guides.length > 0 && (
            <div className="panel reveal p-5!">
              <h2 className="mb-3 text-lg font-bold text-plum-900">{d.name} travel guides</h2>
              <ul className="space-y-2">
                {guides.map((g) => (
                  <li key={g.slug}><Link href={`/guides/${g.slug}`} className="font-semibold text-plum-700 hover:underline">{g.title}</Link></li>
                ))}
              </ul>
            </div>
          )}
          {related.length > 0 && (
            <div className="panel reveal p-5!">
              <h2 className="mb-3 text-lg font-bold text-plum-900">More in {REGION_LABELS[d.kind === "country" ? d.region : "europe"]}</h2>
              <div className="space-y-2">
                {related.map((c) => (
                  <DestinationCard key={c.slug} slug={c.slug} name={c.name} iso2={c.iso2} />
                ))}
              </div>
            </div>
          )}
        </aside>
      </div>
    </>
  );
}

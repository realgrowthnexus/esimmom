import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { COUNTRIES, DESTINATIONS, REGION_LABELS, getDestination, regionsCovering, relatedCountries } from "@/lib/catalog/destinations";
import { destinationFaq, destinationIntro, guidesForDestination, roamingNote } from "@/lib/catalog/content";
import { getRetailPlans } from "@/lib/pricing";
import { formatGbp } from "@/lib/money";
import { absUrl, faqLd } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { DestinationCard } from "@/components/DestinationCard";
import { Faq } from "@/components/Faq";
import { Flag } from "@/components/Flag";
import { JsonLd } from "@/components/JsonLd";
import { PlanList } from "@/components/PlanList";
import { Photo } from "@/components/Photo";
import { PhotoCredit } from "@/components/PhotoCredit";
import { destinationPhoto, unsplashUrl } from "@/lib/catalog/photos";
import { TrustBar } from "@/components/TrustBar";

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

      <section className="relative isolate overflow-hidden bg-plum-950 text-white">
        <ViewTransition name={`dest-${slug}`} share="morph" default="none">
          <div className="absolute inset-0 -z-10">
            {photo ? (
              <Photo photo={photo} sizes="100vw" priority />
            ) : (
              <div className="absolute inset-0 bg-plum-800">
                <Flag code={d.iso2} size={640} className="absolute inset-0 h-full w-full scale-125 opacity-60 blur-3xl" />
              </div>
            )}
          </div>
        </ViewTransition>
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-plum-950/95 via-plum-950/75 to-plum-950/20" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-plum-950/35 sm:hidden" />
        <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-32 bg-gradient-to-t from-plum-950/80 to-transparent" />

        <div className="container-page flex min-h-[26rem] flex-col justify-end py-10 sm:min-h-[30rem] sm:py-14">
          <Breadcrumbs light items={[{ name: "Home", path: "/" }, { name: "Destinations", path: "/esim" }, { name: heading, path: `/esim/${slug}` }]} />
          <div className="mt-6 max-w-3xl">
            <Flag code={d.iso2} size={48} className="hero-in mb-5 shadow-lg" />
            <h1 className="hero-in font-display text-4xl leading-[1.05] font-extrabold tracking-tight sm:text-6xl" style={{ ["--i" as string]: 1 }}>
              {heading}
              {d.kind === "country" && <span className="block text-2xl font-bold text-white/70 sm:text-3xl">from the UK</span>}
            </h1>
            <p className="hero-in mt-5 max-w-2xl text-lg leading-8 text-white/85" style={{ ["--i" as string]: 2 }}>{destinationIntro(d)}</p>
            {plans[0] && (
              <div className="hero-in mt-7 flex flex-wrap items-center gap-4" style={{ ["--i" as string]: 3 }}>
                <a href="#plans" className="btn-primary">See {d.name} plans</a>
                <p className="text-white/80">
                  From <span className="font-display text-3xl font-extrabold text-white">{formatGbp(plans[0].pricePence)}</span>, delivered instantly
                </p>
              </div>
            )}
          </div>
          {photo && <PhotoCredit photo={photo} className="mt-8 self-end text-white/55" />}
        </div>
      </section>

      <section id="plans" className="container-page scroll-mt-20 py-14">
        <h2 className="mb-6 font-display text-3xl font-extrabold text-plum-900 sm:text-4xl">Choose your {d.name} data plan</h2>
        <PlanList plans={plans} />
        <p className="mt-4 text-sm text-muted">Prices in GBP including VAT. Data only: calls and texts stay on your UK SIM. Validity starts when the eSIM first connects in {d.name}.</p>
      </section>

      <section className="bg-white py-10">
        <div className="container-page">
          <TrustBar />
        </div>
      </section>

      <div className="container-page grid gap-12 py-12 lg:grid-cols-[2fr_1fr]">
        <div className="prose-page">
          <h2>Why use an eSIM in {d.name}?</h2>
          <p>{roamingNote(d)}</p>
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

        <aside className="space-y-8">
          {regional.length > 0 && (
            <div>
              <h2 className="mb-3 text-lg font-bold text-plum-900">Travelling further?</h2>
              <div className="space-y-2">
                {regional.map((r) => (
                  <DestinationCard key={r.slug} slug={r.slug} name={`${r.name} eSIM`} iso2={r.iso2} sub={`${r.countries.length} countries, one plan`} />
                ))}
              </div>
            </div>
          )}
          {guides.length > 0 && (
            <div>
              <h2 className="mb-3 text-lg font-bold text-plum-900">{d.name} travel guides</h2>
              <ul className="space-y-2">
                {guides.map((g) => (
                  <li key={g.slug}><Link href={`/guides/${g.slug}`} className="font-semibold text-plum-700 hover:underline">{g.title}</Link></li>
                ))}
              </ul>
            </div>
          )}
          {related.length > 0 && (
            <div>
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

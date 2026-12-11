import Link from "next/link";
import { COUNTRIES, REGIONS } from "@/lib/catalog/destinations";
import { fromPrices } from "@/lib/catalog/prices";
import { SEARCH_ITEMS } from "@/lib/catalog/search";
import { DestinationSearch } from "@/components/DestinationSearch";
import { DestinationTile } from "@/components/DestinationTile";
import { Flag } from "@/components/Flag";
import { HeroTicket } from "@/components/HeroTicket";
import { Photo } from "@/components/Photo";
import { PhotoCredit } from "@/components/PhotoCredit";
import { SECTION_PHOTOS } from "@/lib/catalog/photos";
import { TrustBar } from "@/components/TrustBar";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { faqLd, organizationLd } from "@/lib/seo";

const HOME_FAQ = [
  { q: "What is a travel eSIM?", a: "A digital SIM you download to your phone by scanning a QR code. It gives you local mobile data abroad while your UK SIM stays in your phone for calls and texts." },
  { q: "Do I need an app?", a: "No. You install the eSIM from your phone's settings using the QR code we show you and email to you." },
  { q: "When does my plan start?", a: "The validity period starts when the eSIM first connects to a network at your destination, not when you buy or install it." },
  { q: "Will my phone work?", a: "Most iPhones from the XS/XR onwards, Google Pixel 3 and later and Samsung Galaxy S20 and later support eSIM. The phone must be unlocked. Check the full list on our compatible phones page." },
];

export default async function Home() {
  const popular = COUNTRIES.filter((c) => c.popular);
  const featured = popular.slice(0, 9);
  const prices = await fromPrices([...popular.map((c) => c.slug), ...REGIONS.map((r) => r.slug)]);
  const hero = SECTION_PHOTOS.hero;
  const arrival = SECTION_PHOTOS.arrival;

  return (
    <>
      <JsonLd data={organizationLd} />
      <JsonLd data={faqLd(HOME_FAQ)} />

      <section className="relative isolate overflow-hidden bg-plum-950 text-white">
        <div className="absolute inset-0 -z-10">
          <Photo photo={hero} sizes="100vw" priority className="opacity-80" />
          <div className="absolute inset-0 bg-gradient-to-r from-plum-950 via-plum-950/75 to-plum-900/10" />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-plum-950 to-transparent" />
        </div>

        <div className="container-page grid gap-12 pt-16 pb-20 sm:pt-24 lg:min-h-[min(88vh,52rem)] lg:grid-cols-[1.25fr_1fr] lg:items-center lg:pb-28">
          <div>
            <p className="hero-in mb-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-sm font-semibold text-mint-300 ring-1 ring-white/15 backdrop-blur" style={{ ["--i" as string]: 0 }}>
              <span className="h-2 w-2 rounded-full bg-mint-500" aria-hidden />
              Travel eSIMs for UK travellers
            </p>
            <h1 className="hero-in font-display text-5xl leading-[1.02] font-extrabold tracking-tight sm:text-6xl lg:text-7xl" style={{ ["--i" as string]: 1 }}>
              Land, switch on, you&rsquo;re online.
            </h1>
            <p className="hero-in mt-6 max-w-xl text-lg leading-8 text-plum-100" style={{ ["--i" as string]: 2 }}>
              Pick your destination, pay in pounds and get your eSIM QR code in seconds. No app, no shop, no roaming bill when you get home.
            </p>
            <div className="hero-in mt-9 max-w-xl" style={{ ["--i" as string]: 3 }}>
              <DestinationSearch items={SEARCH_ITEMS} />
            </div>
            <div className="hero-in mt-5 flex flex-wrap items-center gap-2 text-sm" style={{ ["--i" as string]: 4 }}>
              <span className="text-plum-100">Popular:</span>
              {popular.slice(0, 5).map((c) => (
                <Link
                  key={c.slug}
                  href={`/esim/${c.slug}`}
                  className="inline-flex items-center gap-2 rounded-full bg-white/10 py-1 pr-3 pl-1.5 font-semibold text-white ring-1 ring-white/15 transition-colors hover:bg-white/20"
                >
                  <Flag code={c.iso2} size={20} className="rounded-full! h-5 w-5" />
                  {c.name}
                </Link>
              ))}
            </div>
          </div>
          <div className="hidden lg:block">
            <HeroTicket />
          </div>
        </div>

        <div className="relative border-t border-white/10 bg-plum-950/70 py-6 backdrop-blur">
          <div className="container-page">
            <TrustBar dark />
          </div>
        </div>
        <PhotoCredit photo={hero} className="absolute right-3 bottom-[7.5rem] hidden text-white/50 lg:block" />
      </section>

      <section className="container-page py-20">
        <div className="reveal mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-3xl font-extrabold text-plum-900 sm:text-5xl">Where are you off to?</h2>
            <p className="mt-3 max-w-xl text-lg text-muted">The places UK travellers buy for most. Every plan works the moment you land.</p>
          </div>
          <Link href="/esim" className="link-underline font-semibold text-plum-700">
            See all {COUNTRIES.length}+ countries
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((c, i) => (
            <div key={c.slug} className={`reveal grid ${i === 0 ? "sm:col-span-2 lg:row-span-2" : ""}`}>
              <DestinationTile
                slug={c.slug}
                name={c.name}
                iso2={c.iso2}
                fromPence={prices[c.slug]}
                sub={c.networks.slice(0, 2).join(" and ")}
                size={i === 0 ? "lg" : "md"}
              />
            </div>
          ))}
        </div>
      </section>

      <section className="overflow-hidden bg-plum-950 py-20 text-white">
        <div className="container-page">
          <div className="reveal mb-10 max-w-2xl">
            <h2 className="font-display text-3xl font-extrabold sm:text-5xl">One eSIM for the whole trip</h2>
            <p className="mt-3 text-lg text-plum-100">Interrailing, a Gulf stopover or a month across Asia? A regional plan keeps you connected across borders without swapping SIMs.</p>
          </div>
          <div className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-5">
            {REGIONS.map((r) => (
              <div key={r.slug} className="reveal w-[72%] shrink-0 snap-start sm:w-auto">
                <DestinationTile slug={r.slug} name={r.name} iso2={r.iso2} fromPence={prices[r.slug]} sub={`${r.countries.length} countries`} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page grid gap-12 py-20 lg:grid-cols-2 lg:items-center">
        <figure className="reveal relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] sm:aspect-[5/4] lg:aspect-[4/5]">
            <Photo photo={arrival} sizes="(min-width: 1024px) 50vw, 100vw" />
          </div>
          <div className="absolute -right-2 -bottom-6 rounded-2xl bg-white p-4 shadow-[0_24px_48px_-24px_rgb(29_21_48/0.45)] ring-1 ring-line sm:-right-6">
            <p className="text-sm text-muted">Your UK number</p>
            <p className="font-display text-lg font-bold text-plum-900">Still works for calls and texts</p>
          </div>
          <figcaption className="mt-3">
            <PhotoCredit photo={arrival} className="text-muted" />
          </figcaption>
        </figure>

        <div>
          <h2 className="reveal font-display text-3xl font-extrabold text-plum-900 sm:text-5xl">Online in three steps</h2>
          <ol className="mt-10 space-y-8">
            {[
              ["Choose your plan", "Search your destination and pick the data and days you need. Prices in GBP, no hidden fees."],
              ["Scan the QR code", "Pay securely and your QR code appears instantly, and in your inbox. Scan it at home on Wi-Fi."],
              ["Land and connect", "Switch mobile data to your eSIM when you arrive. Your UK number keeps working for calls and texts."],
            ].map(([t, d], i) => (
              <li key={t} className="reveal group flex gap-5">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-plum-50 font-display text-xl font-extrabold text-plum-700 transition-colors duration-300 group-hover:bg-mint-500 group-hover:text-plum-950">
                  {i + 1}
                </span>
                <span>
                  <h3 className="font-display text-xl font-bold text-plum-900">{t}</h3>
                  <p className="mt-1 leading-7 text-muted">{d}</p>
                </span>
              </li>
            ))}
          </ol>
          <Link href="/how-it-works" className="btn-plum reveal mt-10">
            See how it works
          </Link>
        </div>
      </section>

      <section className="container-page max-w-3xl py-12">
        <h2 className="reveal mb-8 font-display text-3xl font-extrabold text-plum-900 sm:text-4xl">Questions UK travellers ask</h2>
        <Faq items={HOME_FAQ} />
      </section>
    </>
  );
}

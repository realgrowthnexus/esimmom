import Link from "next/link";
import { COUNTRIES, REGIONS } from "@/lib/catalog/destinations";
import { fromPrices } from "@/lib/catalog/prices";
import { SEARCH_ITEMS } from "@/lib/catalog/search";
import { DestinationSearch } from "@/components/DestinationSearch";
import { DestinationCard } from "@/components/DestinationCard";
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
  const prices = await fromPrices([...popular.map((c) => c.slug), ...REGIONS.map((r) => r.slug)]);

  return (
    <>
      <JsonLd data={organizationLd} />
      <JsonLd data={faqLd(HOME_FAQ)} />

      <section className="bg-plum-700 text-white">
        <div className="container-page grid gap-10 py-14 sm:py-20 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          <div>
            <p className="mb-3 inline-block rounded-full bg-white/10 px-3 py-1 text-sm font-semibold text-mint-300">Travel eSIMs for UK travellers</p>
            <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl">
              Mobile data abroad,<br />without the roaming bill.
            </h1>
            <p className="mt-4 max-w-xl text-lg text-plum-100">
              Pick your destination, pay in pounds and get your eSIM QR code instantly. No app, no shop, no plastic SIM. Online the moment you land.
            </p>
            <div className="mt-8 max-w-xl">
              <DestinationSearch items={SEARCH_ITEMS} />
            </div>
            <p className="mt-4 text-sm text-plum-100">
              Popular:{" "}
              {popular.slice(0, 6).map((c, i) => (
                <span key={c.slug}>
                  {i > 0 && " · "}
                  <Link href={`/esim/${c.slug}`} className="font-semibold text-white underline-offset-2 hover:underline">{c.name}</Link>
                </span>
              ))}
            </p>
          </div>
          <div className="hidden lg:block">
            <div className="mx-auto w-72 rounded-[2.5rem] bg-plum-950 p-3 shadow-2xl">
              <div className="rounded-[2rem] bg-white p-6 text-center text-ink">
                <p className="text-sm font-semibold text-muted">eSIM for Egypt</p>
                <p className="mt-1 text-2xl font-extrabold text-plum-900">5 GB · 7 days</p>
                <div className="mx-auto my-5 grid h-40 w-40 grid-cols-6 gap-1 rounded-lg bg-plum-50 p-3" aria-hidden>
                  {Array.from({ length: 36 }).map((_, i) => (
                    <span key={i} className={(i * 7) % 3 === 0 || i % 5 === 0 ? "rounded-sm bg-plum-900" : ""} />
                  ))}
                </div>
                <p className="text-sm font-bold text-mint-700">✓ Ready to scan</p>
              </div>
            </div>
          </div>
        </div>
        <div className="border-t border-white/10 py-6">
          <div className="container-page">
            <TrustBar dark />
          </div>
        </div>
      </section>

      <section className="container-page py-14">
        <div className="mb-6 flex items-end justify-between gap-4">
          <h2 className="text-2xl font-extrabold text-plum-900 sm:text-3xl">Popular destinations</h2>
          <Link href="/esim" className="font-semibold text-plum-700 hover:underline">All {COUNTRIES.length}+ countries →</Link>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {popular.map((c) => (
            <DestinationCard key={c.slug} slug={c.slug} name={c.name} iso2={c.iso2} fromPence={prices[c.slug]} sub={c.networks.slice(0, 2).join(" · ")} />
          ))}
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="container-page">
          <h2 className="mb-2 text-2xl font-extrabold text-plum-900 sm:text-3xl">Visiting more than one country?</h2>
          <p className="mb-6 text-muted">One regional eSIM covers the whole trip.</p>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {REGIONS.map((r) => (
              <DestinationCard key={r.slug} slug={r.slug} name={r.name} iso2={r.iso2} fromPence={prices[r.slug]} sub={`${r.countries.length} countries`} />
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-14">
        <h2 className="mb-8 text-center text-2xl font-extrabold text-plum-900 sm:text-3xl">Online in 3 simple steps</h2>
        <ol className="grid gap-6 md:grid-cols-3">
          {[
            ["Choose your plan", "Search your destination and pick the data and days you need. Prices in GBP, no hidden fees."],
            ["Scan the QR code", "Pay securely and your QR code appears instantly, and in your inbox. Scan it at home on Wi-Fi."],
            ["Land and connect", "Switch mobile data to your eSIM when you arrive. Your UK number keeps working for calls and texts."],
          ].map(([t, d], i) => (
            <li key={t} className="card p-6">
              <span className="mb-4 grid h-10 w-10 place-items-center rounded-full bg-plum-700 text-lg font-extrabold text-white">{i + 1}</span>
              <h3 className="mb-2 text-lg font-bold text-plum-900">{t}</h3>
              <p className="leading-7 text-muted">{d}</p>
            </li>
          ))}
        </ol>
        <p className="mt-6 text-center">
          <Link href="/how-it-works" className="font-semibold text-plum-700 hover:underline">See how it works in detail →</Link>
        </p>
      </section>

      <section className="container-page max-w-3xl py-6">
        <h2 className="mb-6 text-2xl font-extrabold text-plum-900 sm:text-3xl">Questions UK travellers ask</h2>
        <Faq items={HOME_FAQ} />
      </section>
    </>
  );
}

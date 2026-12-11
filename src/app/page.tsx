import Link from "next/link";
import { COUNTRIES, REGIONS } from "@/lib/catalog/destinations";
import { fromPrices } from "@/lib/catalog/prices";
import { SEARCH_ITEMS } from "@/lib/catalog/search";
import { SECTION_PHOTOS } from "@/lib/catalog/photos";
import { DestinationCard } from "@/components/DestinationCard";
import { DestinationSearch } from "@/components/DestinationSearch";
import { DestinationTabs } from "@/components/DestinationTabs";
import { Faq } from "@/components/Faq";
import { Icon, type IconName } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { PhoneMock } from "@/components/PhoneMock";
import { Photo } from "@/components/Photo";
import { PhotoCredit } from "@/components/PhotoCredit";
import { faqLd, organizationLd } from "@/lib/seo";

const HOME_FAQ = [
  { q: "What is a travel eSIM?", a: "A digital SIM you download to your phone by scanning a QR code. It gives you local mobile data abroad while your UK SIM stays in your phone for calls and texts." },
  { q: "Do I need an app?", a: "No. You install the eSIM from your phone's settings using the QR code we show you and email to you." },
  { q: "When does my plan start?", a: "The validity period starts when the eSIM first connects to a network at your destination, not when you buy or install it." },
  { q: "Will my phone work?", a: "Most iPhones from the XS/XR onwards, Google Pixel 3 and later and Samsung Galaxy S20 and later support eSIM. The phone must be unlocked. Check the full list on our compatible phones page." },
  { q: "Can I use my phone as a hotspot?", a: "Yes, on most plans. Each plan shows whether hotspot is allowed before you buy." },
  { q: "What if the eSIM doesn't work?", a: "Contact us and we'll help you get connected. If it still doesn't work and we can't fix it, you get a full refund. Unused eSIMs can be refunded within 30 days." },
];

const FEATURES: { icon: IconName; title: string; text: string }[] = [
  { icon: "qr", title: "QR code in seconds", text: "Shown on screen straight after payment and sent to your inbox." },
  { icon: "phone", title: "No app to download", text: "Install from your phone's settings in a couple of minutes." },
  { icon: "sim", title: "Keep your UK number", text: "Your usual SIM stays in for calls and texts, data runs on the eSIM." },
  { icon: "hotspot", title: "Hotspot on most plans", text: "Share data with a laptop or a travel partner's phone." },
  { icon: "pound", title: "Priced in pounds", text: "VAT included, and no roaming charges waiting when you get home." },
  { icon: "chat", title: "Help from a UK team", text: "Email or WhatsApp us before you fly or while you're away." },
];

const STEPS = [
  { mock: "plans" as const, title: "Choose a plan", text: "Search your destination and pick the data and days you need." },
  { mock: "qr" as const, title: "Scan the QR code", text: "Pay securely, then scan the code at home while you're on Wi-Fi." },
  { mock: "connected" as const, title: "Land and connect", text: "Switch mobile data to the eSIM when you arrive. That's it." },
];

export default async function Home() {
  const popular = COUNTRIES.filter((c) => c.popular).slice(0, 12);
  const prices = await fromPrices([...popular.map((c) => c.slug), ...REGIONS.map((r) => r.slug)]);
  const photo = SECTION_PHOTOS.arrival;

  const rows = (items: { slug: string; name: string; iso2: string; sub?: string }[]) => (
    <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((d) => (
        <DestinationCard key={d.slug} slug={d.slug} name={d.name} iso2={d.iso2} fromPence={prices[d.slug]} sub={d.sub} />
      ))}
    </div>
  );

  return (
    <>
      <JsonLd data={organizationLd} />
      <JsonLd data={faqLd(HOME_FAQ)} />

      {/* Hero: one clear job, finding your destination. */}
      <section className="hero-wash">
        <div className="container-page max-w-3xl pt-14 pb-36 text-center sm:pt-20 sm:pb-40">
          <p className="hero-in inline-flex items-center gap-2 rounded-full bg-white/70 px-3.5 py-1.5 text-sm font-semibold text-plum-700 ring-1 ring-plum-100">
            <span className="h-2 w-2 rounded-full bg-mint-500" aria-hidden />
            Travel eSIMs for UK travellers
          </p>
          <h1 className="hero-in mt-6 text-4xl leading-[1.05] font-extrabold tracking-tight text-plum-950 sm:text-6xl" style={{ ["--i" as string]: 1 }}>
            Mobile data abroad, without the roaming bill
          </h1>
          <p className="hero-in mx-auto mt-5 max-w-xl text-lg text-muted" style={{ ["--i" as string]: 2 }}>
            {COUNTRIES.length}+ countries. Pay in pounds, scan a QR code, and you&rsquo;re online when you land.
          </p>
          <div className="hero-in mx-auto mt-8 max-w-xl text-left" style={{ ["--i" as string]: 3 }}>
            <DestinationSearch items={SEARCH_ITEMS} />
          </div>
        </div>
      </section>

      <div className="container-page -mt-24 space-y-8 pb-16 sm:space-y-10">
        {/* Destinations: the main panel, overlapping the hero like a sheet. */}
        <section className="panel shadow-[0_30px_60px_-40px_rgb(29_21_48/0.35)]" aria-labelledby="dest-heading">
          <h2 id="dest-heading" className="mb-5 text-2xl font-extrabold text-plum-900 sm:text-3xl">
            Popular destinations
          </h2>
          <DestinationTabs
            tabs={[
              { id: "countries", label: "Countries", content: rows(popular) },
              { id: "regions", label: "Regional plans", content: rows(REGIONS.map((r) => ({ ...r, sub: `${r.countries.length} countries` }))) },
            ]}
          />
          <Link href="/esim" className="soft-tile mt-6 block py-3 text-center font-semibold text-plum-700 transition-colors hover:bg-plum-50">
            Show all {COUNTRIES.length} destinations
          </Link>
        </section>

        {/* Why: six concrete benefits, each answering a real worry. */}
        <section className="panel" aria-labelledby="why-heading">
          <h2 id="why-heading" className="text-2xl font-extrabold text-plum-900 sm:text-3xl">
            Why UK travellers use eSIM Mom
          </h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f) => (
              <li key={f.title} className="soft-tile p-5">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-white text-plum-700 ring-1 ring-line">
                  <Icon name={f.icon} />
                </span>
                <h3 className="mt-4 text-lg font-bold text-plum-900">{f.title}</h3>
                <p className="mt-1 text-[0.9375rem] leading-6 text-muted">{f.text}</p>
              </li>
            ))}
          </ul>
          <Link href="/esim" className="btn-plum mt-6 w-full">
            Find my eSIM
          </Link>
        </section>

        {/* How: a real sequence, so numbered steps with phone screens. */}
        <section className="panel" aria-labelledby="how-heading">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 id="how-heading" className="text-2xl font-extrabold text-plum-900 sm:text-3xl">
                Online in three steps
              </h2>
              <p className="mt-2 text-muted">Most people are set up before they leave home.</p>
            </div>
            <Link href="/how-it-works" className="link-underline font-semibold text-plum-700">
              Read the full guide
            </Link>
          </div>
          <ol className="mt-6 grid gap-3 md:grid-cols-3">
            {STEPS.map((s, i) => (
              <li key={s.title} className="soft-tile flex flex-col overflow-hidden">
                <div className="p-5">
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-plum-700 text-sm font-bold text-white">{i + 1}</span>
                  <h3 className="mt-3 text-lg font-bold text-plum-900">{s.title}</h3>
                  <p className="mt-1 text-[0.9375rem] leading-6 text-muted">{s.text}</p>
                </div>
                <div className="mt-auto bg-gradient-to-b from-transparent to-plum-100/70 pt-2">
                  <PhoneMock variant={s.mock} />
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* What is an eSIM: the one place on the page where a photo earns its space. */}
        <section className="panel grid items-stretch overflow-hidden p-0! sm:p-0! lg:grid-cols-2 lg:p-0!" aria-labelledby="what-heading">
          <div className="p-5 sm:p-8 lg:p-12">
            <h2 id="what-heading" className="text-2xl font-extrabold text-plum-900 sm:text-3xl">
              What is an eSIM?
            </h2>
            <p className="mt-4 leading-7 text-ink/90">
              An eSIM is a SIM card built into your phone. Instead of buying a plastic SIM at the airport, you scan a QR code and your phone downloads a local data plan for
              your destination.
            </p>
            <p className="mt-3 leading-7 text-ink/90">
              Your UK SIM stays where it is, so your number keeps working for calls, texts and bank codes. When the trip is over, you delete the eSIM.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/compatibility" className="btn-plum">
                Check my phone
              </Link>
              <Link href="/how-it-works" className="btn-ghost">
                See how it works
              </Link>
            </div>
          </div>
          <figure className="relative h-72 sm:h-96 lg:h-auto lg:min-h-[26rem]">
            <Photo photo={photo} sizes="(min-width: 1024px) 50vw, 100vw" />
            <PhotoCredit photo={photo} className="absolute right-3 bottom-3 rounded-full bg-black/35 px-2.5 py-1 text-white/90 backdrop-blur" />
          </figure>
        </section>

        <section className="panel" aria-labelledby="faq-heading">
          <div className="mx-auto max-w-3xl">
            <h2 id="faq-heading" className="text-2xl font-extrabold text-plum-900 sm:text-3xl">
              Questions UK travellers ask
            </h2>
            <div className="mt-6">
              <Faq items={HOME_FAQ} />
            </div>
            <Link href="/faq" className="link-underline mt-5 inline-block font-semibold text-plum-700">
              See all questions
            </Link>
          </div>
        </section>

        <section className="rounded-[2rem] bg-plum-950 px-6 py-12 text-center text-white sm:px-10 sm:py-16">
          <h2 className="text-3xl font-extrabold sm:text-4xl">Going somewhere soon?</h2>
          <p className="mx-auto mt-3 max-w-lg text-plum-100">Get your eSIM now and install it before you fly. The plan only starts when you land.</p>
          <div className="mx-auto mt-8 max-w-xl text-left">
            <DestinationSearch items={SEARCH_ITEMS} size="md" />
          </div>
        </section>
      </div>
    </>
  );
}

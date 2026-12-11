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
import { formatGbp } from "@/lib/money";
import { Flag } from "@/components/Flag";
import { DestinationMarquee } from "@/components/DestinationMarquee";
import { PromoCarousel, type PromoSlide } from "@/components/PromoCarousel";
import { HeroBackdrop } from "@/components/HeroBackdrop";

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
  const prices = await fromPrices([...COUNTRIES.filter((c) => c.popular).map((c) => c.slug), ...REGIONS.map((r) => r.slug)]);
  const photo = SECTION_PHOTOS.arrival;
  const roundFlag = (iso: string, cls: string) => (
    <span key={iso} className={`relative shrink-0 overflow-hidden rounded-full shadow-[0_10px_24px_-10px_rgb(0_0_0/0.45)] ring-4 ring-white/70 ${cls}`}>
      <Flag code={iso} size={96} className="absolute inset-0 h-full w-full rounded-none! ring-0!" />
    </span>
  );
  const europe = REGIONS.find((r) => r.slug === "europe");
  const slides: PromoSlide[] = [
    {
      id: "europe",
      tone: "plum",
      title: "One eSIM for all of Europe",
      text: `${europe?.countries.length ?? 30} countries on one plan${prices.europe ? `, from ${formatGbp(prices.europe)}` : ""}. No swapping SIMs at borders.`,
      href: "/esim/europe",
      cta: "See Europe plans",
      art: (
        <div className="flex items-center pr-4 sm:pr-0">
          {roundFlag("fr", "float-slow -ml-3 first:ml-0 h-16 w-16 sm:h-24 sm:w-24")}
          {roundFlag("es", "float-slow float-slow-2 -ml-3 first:ml-0 h-12 w-12 sm:h-16 sm:w-16 -mt-10")}
          {roundFlag("it", "float-slow float-slow-3 -ml-3 first:ml-0 h-14 w-14 sm:h-20 sm:w-20 mt-12")}
          {roundFlag("gr", "float-slow float-slow-2 -ml-3 first:ml-0 h-11 w-11 sm:h-14 sm:w-14 -mt-6 hidden sm:block")}
        </div>
      ),
    },
    {
      id: "install",
      tone: "mint",
      title: "Install now, start when you land",
      text: "Your plan's days only count from the first connection abroad, so set it up at home on Wi-Fi.",
      href: "/how-it-works",
      cta: "See how it works",
      art: (
        <div className="float-slow mt-14 origin-top scale-75 sm:mt-10 sm:scale-90">
          <PhoneMock variant="qr" />
        </div>
      ),
    },
    {
      id: "sun",
      tone: "lilac",
      title: "Egypt, Turkey or Dubai?",
      text: `Local networks in the sun${prices.egypt ? `, from ${formatGbp(prices.egypt)}` : ""}. Keep your UK number for calls.`,
      href: "/esim/egypt",
      cta: "See Egypt plans",
      art: (
        <div className="flex items-center pr-4 sm:pr-0">
          {roundFlag("eg", "float-slow -ml-3 first:ml-0 h-16 w-16 sm:h-24 sm:w-24")}
          {roundFlag("tr", "float-slow float-slow-2 -ml-3 first:ml-0 h-12 w-12 sm:h-16 sm:w-16 -mt-10")}
          {roundFlag("ae", "float-slow float-slow-3 -ml-3 first:ml-0 h-14 w-14 sm:h-20 sm:w-20 mt-12")}
        </div>
      ),
    },
  ];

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

      {/* Hero: one clear job, finding your destination, on a living brand backdrop. */}
      <section className="hero-shell">
        <HeroBackdrop routes />
        <div className="hero-copy container-page max-w-3xl pt-12 text-center sm:pt-20">
          <ul className="hero-in flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm font-semibold text-plum-100">
            {[`${COUNTRIES.length}+ countries`, "QR code in seconds", "UK support"].map((t) => (
              <li key={t} className="inline-flex items-center gap-1.5">
                <svg aria-hidden width="16" height="16" viewBox="0 0 16 16" className="text-mint-300">
                  <path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {t}
              </li>
            ))}
          </ul>
          <h1 className="hero-in mt-6 text-[2.6rem] leading-[1.02] font-extrabold tracking-tight text-white sm:text-7xl" style={{ ["--i" as string]: 1 }}>
            Mobile data abroad, without the roaming bill
          </h1>
          <p className="hero-in mx-auto mt-5 max-w-xl text-lg text-plum-100" style={{ ["--i" as string]: 2 }}>
            Pay in pounds, scan a QR code, and you&rsquo;re online the moment you land.
          </p>
          <div className="hero-in mx-auto mt-8 max-w-xl text-left" style={{ ["--i" as string]: 3 }}>
            <DestinationSearch items={SEARCH_ITEMS} />
          </div>
        </div>
        <div className="hero-in mt-10 pb-32 sm:pb-36" style={{ ["--i" as string]: 4 }}>
          <DestinationMarquee items={COUNTRIES.filter((c) => c.popular).map((c) => ({ ...c, fromPence: prices[c.slug] }))} />
        </div>
      </section>

      <div className="container-page -mt-24 space-y-8 pb-16 sm:space-y-10">
        {/* Destinations: the main panel, overlapping the hero like a sheet. */}
        <section className="panel shadow-[0_30px_60px_-40px_rgb(29_21_48/0.35)]" aria-labelledby="dest-heading">
          <PromoCarousel slides={slides} />
          <h2 id="dest-heading" className="mt-8 mb-5 text-2xl font-extrabold text-plum-900 sm:text-3xl">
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
        <section className="panel reveal" aria-labelledby="why-heading">
          <h2 id="why-heading" className="text-2xl font-extrabold text-plum-900 sm:text-3xl">
            Why UK travellers use eSIM Mom
          </h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f) => (
              <li key={f.title} className="soft-tile group p-5 transition-[translate,box-shadow,background-color] duration-300 ease-out hover:-translate-y-1 hover:bg-white hover:shadow-[0_18px_40px_-24px_rgb(29_21_48/0.45)] hover:ring-1 hover:ring-line">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-white text-plum-700 ring-1 ring-line transition-colors duration-300 group-hover:bg-mint-500 group-hover:text-plum-950 group-hover:ring-mint-500">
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
        <section className="panel reveal" aria-labelledby="how-heading">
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
        <section className="panel reveal grid items-stretch overflow-hidden p-0! sm:p-0! lg:grid-cols-2 lg:p-0!" aria-labelledby="what-heading">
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

        <section className="panel reveal" aria-labelledby="faq-heading">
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

        <section className="reveal relative isolate overflow-hidden rounded-[2rem] bg-plum-950 px-6 py-12 text-center text-white sm:px-10 sm:py-16">
          <HeroBackdrop />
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

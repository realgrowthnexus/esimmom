// Template copy for destination and guide pages. Each page mixes destination-specific facts
// (networks, region, nearby countries, regional plans) so pages are not thin duplicates.
// Hand-written copy for the top 20 destinations lives in editorial.ts and is layered on top.

import { COUNTRIES, REGIONS, isEuRoamingCountry, type Country, type Destination } from "./destinations";
import type { FaqItem } from "@/components/Faq";
import { EDITORIAL, editorialFor } from "./editorial";

const list = (xs: string[]) => (xs.length <= 1 ? xs.join("") : `${xs.slice(0, -1).join(", ")} and ${xs[xs.length - 1]}`);

export function roamingNote(d: Destination): string {
  if (d.kind === "region") {
    return "Roaming across several countries on a UK plan adds up fast: each day abroad can carry a separate charge. One regional eSIM covers the whole trip for a single upfront price.";
  }
  if (isEuRoamingCountry(d)) {
    return `Since Brexit, most UK networks charge a daily fee to use your allowance in ${d.name} (often around £2 to £2.50 a day). For a week or more, a local-rate eSIM is usually cheaper, and you keep your UK SIM for calls and texts.`;
  }
  return `${d.name} is outside the EU roaming zone, so UK networks typically charge £5 or more per day, or bill data per megabyte. An eSIM gives you local data at a fixed price, with no surprise bill when you get home.`;
}

export function destinationIntro(d: Destination): string {
  if (d.kind === "region") {
    const names = d.countries
      .slice(0, 8)
      .map((s) => COUNTRIES.find((c) => c.slug === s)?.name)
      .filter(Boolean) as string[];
    return `${d.blurb} Covers ${d.countries.length} countries including ${list(names)}. Buy online, get your QR code instantly, and switch countries without changing SIM.`;
  }
  return `Get mobile data in ${d.name} the moment you land. Choose a plan, pay in pounds, and receive your eSIM QR code on screen and by email. It connects to ${list(d.networks.slice(0, 3))}, so you get strong local coverage${d.capital ? ` in ${d.capital} and beyond` : ""}.`;
}

export function destinationFaq(d: Destination): FaqItem[] {
  const name = d.name;
  const nets = d.kind === "country" ? list(d.networks) : "the best local network in each country";
  return [
    ...(editorialFor(d.slug)?.faq ?? []),
    {
      q: `Will an eSIM work in ${name} with my UK phone?`,
      a: `Yes, if your phone supports eSIM and is unlocked. Most iPhones from the XS/XR onwards, Google Pixel 3 and later, and Samsung Galaxy S20 and later support eSIM. Check our compatible phones list before you buy.`,
    },
    {
      q: `Which network will I use in ${name}?`,
      a: `Your eSIM connects to ${nets}. The network for each plan is shown on the plan card.`,
    },
    {
      q: "When should I install the eSIM?",
      a: "Install it before you travel, while you are on Wi-Fi at home. The plan's validity only starts when the eSIM first connects to a network at your destination.",
    },
    {
      q: "Can I keep my UK number and WhatsApp?",
      a: "Yes. Your UK SIM stays in your phone for calls and texts, and WhatsApp keeps working on your usual number over the eSIM's data.",
    },
    {
      q: "Can I share data with a hotspot?",
      a: "Yes, all our plans allow personal hotspot so you can share data with a laptop or a travel companion.",
    },
    {
      q: "How do I receive my eSIM?",
      a: "Right after payment we show your QR code on screen and email it to you. You can also find it any time under My eSIMs.",
    },
    {
      q: "What if it doesn't work?",
      a: "Contact us and we will help you get connected. If the eSIM has not been installed or used and we can't fix the problem, we refund you in line with our refund policy.",
    },
  ];
}

// ---------- Guides ----------

export type Guide = {
  slug: string;
  title: string;
  description: string;
  destination?: string; // destination slug for the CTA
  sections: { h: string; p: string[] }[];
};

function phoneWorksGuide(c: Country): Guide {
  const eu = isEuRoamingCountry(c);
  return {
    slug: `does-my-uk-phone-work-in-${c.slug}`,
    title: `Does my UK phone work in ${c.name}?`,
    description: `Yes, UK phones work in ${c.name}, but roaming can be expensive. How roaming charges work, and how to get cheap mobile data in ${c.name} with an eSIM.`,
    destination: c.slug,
    sections: [
      {
        h: "The short answer",
        p: [
          `Yes. Modern UK smartphones support the 4G and 5G bands used by ${list(c.networks)}, so your phone will connect in ${c.name}. The real question is cost.`,
          roamingNote(c),
        ],
      },
      {
        h: `Your options for data in ${c.name}`,
        p: [
          `1. Roam on your UK plan: easiest, but ${eu ? "the daily fee adds up on longer trips" : "usually the most expensive choice"}.`,
          `2. Buy a local SIM on arrival: cheap data, but you need to find a shop, may need your passport, and you lose your UK SIM slot.`,
          `3. Use a travel eSIM: buy before you go, install in two minutes, keep your UK SIM active for calls and texts. This is what most travellers now choose.`,
        ],
      },
      {
        h: "How to set it up",
        p: [
          "Check your phone is unlocked and supports eSIM. Buy a plan, scan the QR code at home on Wi-Fi, and switch your mobile data to the eSIM when you land. Leave data roaming off on your UK line to avoid charges.",
        ],
      },
    ],
  };
}

function bestEsimGuide(c: Country): Guide {
  const ed = editorialFor(c.slug);
  return {
    slug: `best-esim-for-${c.slug}`,
    title: `Best eSIM for ${c.name} from the UK`,
    description: `How to choose an eSIM for ${c.name}: how much data you need, which network, and how to install it before you fly from the UK.`,
    destination: c.slug,
    sections: [
      ...(ed ? [{ h: `Travelling to ${c.name}`, p: [ed.lead] }, ...ed.tips.map((t) => ({ h: t.h, p: [t.p] }))] : []),
      {
        h: "How much data do you need?",
        p: [
          "Maps, messaging and some social media use about 0.5 to 1 GB a day. If you stream video or use your phone as a hotspot, plan for 2 GB a day or more.",
          `For a week in ${c.name}, 5 GB suits light users; 10 GB is a safe pick for most travellers.`,
        ],
      },
      {
        h: "Network and coverage",
        p: [
          `Our ${c.name} plans connect to ${list(c.networks.slice(0, 2))}, with 4G or 5G where available.${c.capital ? ` Coverage is strongest in ${c.capital} and the main tourist areas.` : ""}`,
        ],
      },
      {
        h: "Going to more than one country?",
        p: [
          `If ${c.name} is one stop on a longer trip, a regional plan can be cheaper than buying several single-country eSIMs.`,
        ],
      },
    ],
  };
}

const GENERAL_GUIDES: Guide[] = [
  {
    slug: "what-is-an-esim",
    title: "What is an eSIM? A simple guide for UK travellers",
    description: "An eSIM is a digital SIM built into your phone. What it is, which phones support it, and why it's the easiest way to get data abroad.",
    sections: [
      { h: "A SIM card without the card", p: ["An eSIM is a SIM chip built into your phone. Instead of inserting a plastic card, you scan a QR code and the mobile plan downloads to your phone in a minute or two."] },
      { h: "Why travellers use them", p: ["You can buy before you fly, keep your UK SIM active for calls and texts, and avoid roaming charges. There is no shop to find at the airport and nothing to lose."] },
      { h: "Does my phone support eSIM?", p: ["Most iPhones from the XS and XR onwards, Google Pixel 3 and later, and Samsung Galaxy S20 and later support eSIM. Your phone must also be unlocked. See our compatible phones page for the full list."] },
    ],
  },
  {
    slug: "how-to-install-an-esim-on-iphone",
    title: "How to install an eSIM on iPhone",
    description: "Step-by-step: install a travel eSIM on your iPhone with a QR code, set it for mobile data, and keep your UK number for calls.",
    sections: [
      { h: "Before you start", p: ["Connect to Wi-Fi and have your QR code ready on another screen (or open the install link on your iPhone)."] },
      { h: "Steps", p: ["1. Open Settings → Mobile Service (or Mobile Data) → Add eSIM.", "2. Choose Use QR Code and scan the code from your email or account.", "3. Label the new line 'Travel' and keep your UK line as Primary for calls and iMessage.", "4. Set Mobile Data to the Travel line. When you land, turn on Data Roaming for the Travel line only."] },
    ],
  },
  {
    slug: "how-to-install-an-esim-on-android",
    title: "How to install an eSIM on Android (Samsung, Pixel)",
    description: "Install a travel eSIM on Samsung Galaxy or Google Pixel phones in a few taps, then switch mobile data to it when you arrive.",
    sections: [
      { h: "Samsung Galaxy", p: ["Settings → Connections → SIM manager → Add eSIM → Scan QR code from service provider."] },
      { h: "Google Pixel", p: ["Settings → Network & internet → SIMs → Add SIM → Download a SIM instead? → scan the QR code."] },
      { h: "When you land", p: ["Set the eSIM as your mobile data SIM and turn on roaming for it. Keep roaming off on your UK SIM."] },
    ],
  },
  {
    slug: "eu-roaming-charges-after-brexit",
    title: "EU roaming charges after Brexit: what UK travellers pay now",
    description: "Free EU roaming ended for most UK networks after Brexit. What daily roaming fees look like now and how an eSIM can save money.",
    sections: [
      { h: "What changed", p: ["Since the UK left the EU, UK networks are no longer required to offer free roaming in Europe. Most now charge a daily fee to use your UK allowance abroad, typically around £2 to £2.50 a day, though some plans still include it."] },
      { h: "When an eSIM is cheaper", p: ["On trips longer than a few days, or if you need more data than your UK plan allows abroad, a travel eSIM is usually cheaper and has no fair-use surprises."] },
    ],
  },
];

export const GUIDES: Guide[] = [
  ...GENERAL_GUIDES,
  ...COUNTRIES.filter((c) => c.popular || c.slug in EDITORIAL).map(bestEsimGuide),
  ...COUNTRIES.map(phoneWorksGuide),
];

export const getGuide = (slug: string) => GUIDES.find((g) => g.slug === slug);
export const guidesForDestination = (slug: string) => GUIDES.filter((g) => g.destination === slug);
export const REGION_SLUGS = REGIONS.map((r) => r.slug);

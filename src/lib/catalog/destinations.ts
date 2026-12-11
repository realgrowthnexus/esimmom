// Destination catalogue: drives every destination page, guide page, the sitemap and the mock provider.
// Network names are the main local operators; the real list per plan comes from the provider API.

export type RegionKey = "europe" | "asia" | "middle-east" | "africa" | "americas" | "oceania";

export type Country = {
  kind: "country";
  slug: string;
  name: string;
  iso2: string; // ISO 3166-1 alpha-2, lowercase (also the flag file name)
  region: RegionKey;
  networks: string[];
  popular?: boolean;
  /** Relative price level for the mock provider (1 = cheap EU, 2+ = expensive). */
  priceLevel: number;
  capital?: string;
};

export type Region = {
  kind: "region";
  slug: string;
  name: string;
  iso2: string; // flag/icon code used for the card (e.g. "eu")
  region: RegionKey | "global";
  countries: string[]; // country slugs covered
  priceLevel: number;
  blurb: string;
};

export type Destination = Country | Region;

const c = (
  slug: string,
  name: string,
  iso2: string,
  region: RegionKey,
  networks: string[],
  priceLevel: number,
  extra: Partial<Country> = {},
): Country => ({ kind: "country", slug, name, iso2, region, networks, priceLevel, ...extra });

export const COUNTRIES: Country[] = [
  // Europe
  c("spain", "Spain", "es", "europe", ["Movistar", "Vodafone", "Orange"], 1, { popular: true, capital: "Madrid" }),
  c("france", "France", "fr", "europe", ["Orange", "SFR", "Bouygues Telecom"], 1, { popular: true, capital: "Paris" }),
  c("italy", "Italy", "it", "europe", ["TIM", "Vodafone", "WindTre"], 1, { popular: true, capital: "Rome" }),
  c("portugal", "Portugal", "pt", "europe", ["MEO", "Vodafone", "NOS"], 1, { popular: true, capital: "Lisbon" }),
  c("greece", "Greece", "gr", "europe", ["Cosmote", "Vodafone", "Nova"], 1, { popular: true, capital: "Athens" }),
  c("germany", "Germany", "de", "europe", ["Telekom", "Vodafone", "O2"], 1, { capital: "Berlin" }),
  c("netherlands", "Netherlands", "nl", "europe", ["KPN", "Vodafone", "Odido"], 1, { capital: "Amsterdam" }),
  c("ireland", "Ireland", "ie", "europe", ["Vodafone", "Three", "Eir"], 1, { capital: "Dublin" }),
  c("belgium", "Belgium", "be", "europe", ["Proximus", "Orange", "Telenet"], 1, { capital: "Brussels" }),
  c("switzerland", "Switzerland", "ch", "europe", ["Swisscom", "Sunrise", "Salt"], 2, { capital: "Bern" }),
  c("austria", "Austria", "at", "europe", ["A1", "Magenta", "Drei"], 1, { capital: "Vienna" }),
  c("croatia", "Croatia", "hr", "europe", ["Hrvatski Telekom", "A1", "Telemach"], 1, { capital: "Zagreb" }),
  c("cyprus", "Cyprus", "cy", "europe", ["Cyta", "Epic", "PrimeTel"], 1, { capital: "Nicosia" }),
  c("malta", "Malta", "mt", "europe", ["GO", "Epic", "Melita"], 1, { capital: "Valletta" }),
  c("poland", "Poland", "pl", "europe", ["Orange", "Play", "Plus", "T-Mobile"], 1, { capital: "Warsaw" }),
  c("czech-republic", "Czech Republic", "cz", "europe", ["O2", "T-Mobile", "Vodafone"], 1, { capital: "Prague" }),
  c("hungary", "Hungary", "hu", "europe", ["Telekom", "Yettel", "One"], 1, { capital: "Budapest" }),
  c("iceland", "Iceland", "is", "europe", ["Síminn", "Vodafone", "Nova"], 2, { capital: "Reykjavík" }),
  c("norway", "Norway", "no", "europe", ["Telenor", "Telia", "Ice"], 2, { capital: "Oslo" }),
  c("sweden", "Sweden", "se", "europe", ["Telia", "Tele2", "Telenor", "Tre"], 1, { capital: "Stockholm" }),
  c("denmark", "Denmark", "dk", "europe", ["TDC", "Telenor", "Telia", "3"], 1, { capital: "Copenhagen" }),
  c("finland", "Finland", "fi", "europe", ["Elisa", "Telia", "DNA"], 1, { capital: "Helsinki" }),
  c("turkey", "Turkey", "tr", "europe", ["Turkcell", "Vodafone", "Türk Telekom"], 2, { popular: true, capital: "Ankara" }),
  c("albania", "Albania", "al", "europe", ["Vodafone", "One"], 2, { capital: "Tirana" }),
  c("montenegro", "Montenegro", "me", "europe", ["Crnogorski Telekom", "One", "m:tel"], 2, { capital: "Podgorica" }),
  c("bulgaria", "Bulgaria", "bg", "europe", ["A1", "Yettel", "Vivacom"], 1, { capital: "Sofia" }),
  c("romania", "Romania", "ro", "europe", ["Orange", "Vodafone", "Digi"], 1, { capital: "Bucharest" }),
  // Middle East
  c("united-arab-emirates", "United Arab Emirates", "ae", "middle-east", ["Etisalat (e&)", "du"], 2, { popular: true, capital: "Abu Dhabi" }),
  c("saudi-arabia", "Saudi Arabia", "sa", "middle-east", ["STC", "Mobily", "Zain"], 2, { capital: "Riyadh" }),
  c("qatar", "Qatar", "qa", "middle-east", ["Ooredoo", "Vodafone"], 2, { capital: "Doha" }),
  c("oman", "Oman", "om", "middle-east", ["Omantel", "Ooredoo"], 2, { capital: "Muscat" }),
  c("jordan", "Jordan", "jo", "middle-east", ["Zain", "Orange", "Umniah"], 2, { capital: "Amman" }),
  c("israel", "Israel", "il", "middle-east", ["Partner", "Cellcom", "Pelephone"], 2, { capital: "Jerusalem" }),
  // Africa
  c("egypt", "Egypt", "eg", "africa", ["Vodafone", "Orange", "Etisalat (e&)", "WE"], 2, { popular: true, capital: "Cairo" }),
  c("morocco", "Morocco", "ma", "africa", ["Maroc Telecom", "Orange", "inwi"], 2, { popular: true, capital: "Rabat" }),
  c("tunisia", "Tunisia", "tn", "africa", ["Ooredoo", "Orange", "Tunisie Telecom"], 2, { capital: "Tunis" }),
  c("south-africa", "South Africa", "za", "africa", ["Vodacom", "MTN", "Cell C", "Telkom"], 2, { capital: "Pretoria" }),
  c("kenya", "Kenya", "ke", "africa", ["Safaricom", "Airtel"], 3, { capital: "Nairobi" }),
  c("tanzania", "Tanzania", "tz", "africa", ["Vodacom", "Airtel", "Tigo"], 3, { capital: "Dodoma" }),
  c("mauritius", "Mauritius", "mu", "africa", ["my.t", "Emtel"], 3, { capital: "Port Louis" }),
  // Asia
  c("thailand", "Thailand", "th", "asia", ["AIS", "True", "dtac"], 2, { popular: true, capital: "Bangkok" }),
  c("japan", "Japan", "jp", "asia", ["Docomo", "SoftBank", "KDDI (au)"], 2, { popular: true, capital: "Tokyo" }),
  c("india", "India", "in", "asia", ["Airtel", "Jio", "Vi"], 2, { popular: true, capital: "New Delhi" }),
  c("pakistan", "Pakistan", "pk", "asia", ["Jazz", "Zong", "Telenor", "Ufone"], 2, { capital: "Islamabad" }),
  c("sri-lanka", "Sri Lanka", "lk", "asia", ["Dialog", "Mobitel", "Hutch"], 2, { capital: "Colombo" }),
  c("maldives", "Maldives", "mv", "asia", ["Dhiraagu", "Ooredoo"], 3, { capital: "Malé" }),
  c("indonesia", "Indonesia", "id", "asia", ["Telkomsel", "Indosat", "XL Axiata"], 2, { capital: "Jakarta" }),
  c("vietnam", "Vietnam", "vn", "asia", ["Viettel", "Vinaphone", "MobiFone"], 2, { capital: "Hanoi" }),
  c("malaysia", "Malaysia", "my", "asia", ["Maxis", "CelcomDigi", "U Mobile"], 2, { capital: "Kuala Lumpur" }),
  c("singapore", "Singapore", "sg", "asia", ["Singtel", "StarHub", "M1"], 2, { capital: "Singapore" }),
  c("philippines", "Philippines", "ph", "asia", ["Globe", "Smart"], 2, { capital: "Manila" }),
  c("south-korea", "South Korea", "kr", "asia", ["SK Telecom", "KT", "LG U+"], 2, { capital: "Seoul" }),
  c("china", "China", "cn", "asia", ["China Mobile", "China Unicom"], 3, { capital: "Beijing" }),
  c("hong-kong", "Hong Kong", "hk", "asia", ["CSL", "SmarTone", "3"], 2, { capital: "Hong Kong" }),
  // Americas
  c("united-states", "United States", "us", "americas", ["AT&T", "T-Mobile", "Verizon"], 2, { popular: true, capital: "Washington, D.C." }),
  c("canada", "Canada", "ca", "americas", ["Rogers", "Bell", "Telus"], 3, { capital: "Ottawa" }),
  c("mexico", "Mexico", "mx", "americas", ["Telcel", "AT&T", "Movistar"], 2, { capital: "Mexico City" }),
  c("brazil", "Brazil", "br", "americas", ["Vivo", "Claro", "TIM"], 2, { capital: "Brasília" }),
  c("dominican-republic", "Dominican Republic", "do", "americas", ["Claro", "Altice"], 3, { capital: "Santo Domingo" }),
  c("jamaica", "Jamaica", "jm", "americas", ["Digicel", "Flow"], 3, { capital: "Kingston" }),
  c("barbados", "Barbados", "bb", "americas", ["Digicel", "Flow"], 3, { capital: "Bridgetown" }),
  // Oceania
  c("australia", "Australia", "au", "oceania", ["Telstra", "Optus", "Vodafone"], 2, { popular: true, capital: "Canberra" }),
  c("new-zealand", "New Zealand", "nz", "oceania", ["Spark", "One NZ", "2degrees"], 2, { capital: "Wellington" }),
];

const bySlugs = (region: RegionKey) => COUNTRIES.filter((x) => x.region === region).map((x) => x.slug);

export const REGIONS: Region[] = [
  {
    kind: "region",
    slug: "europe",
    name: "Europe",
    iso2: "eu",
    region: "europe",
    countries: bySlugs("europe"),
    priceLevel: 1.3,
    blurb: "One eSIM for a multi-country trip across Europe, including Turkey and the Balkans.",
  },
  {
    kind: "region",
    slug: "middle-east",
    name: "Middle East",
    iso2: "ae",
    region: "middle-east",
    countries: bySlugs("middle-east"),
    priceLevel: 2.4,
    blurb: "Cover the UAE, Saudi Arabia, Qatar, Oman, Jordan and more with one plan.",
  },
  {
    kind: "region",
    slug: "asia",
    name: "Asia",
    iso2: "th",
    region: "asia",
    countries: bySlugs("asia"),
    priceLevel: 2.2,
    blurb: "Backpacking or island-hopping? One eSIM for the most visited countries in Asia.",
  },
  {
    kind: "region",
    slug: "north-america",
    name: "North America",
    iso2: "us",
    region: "americas",
    countries: ["united-states", "canada", "mexico"],
    priceLevel: 2.4,
    blurb: "USA, Canada and Mexico on a single plan.",
  },
  {
    kind: "region",
    slug: "global",
    name: "Global",
    iso2: "un",
    region: "global",
    countries: COUNTRIES.map((x) => x.slug),
    priceLevel: 3,
    blurb: "For round-the-world trips: one eSIM that works in every country we cover.",
  },
];

export const DESTINATIONS: Destination[] = [...COUNTRIES, ...REGIONS];

export const REGION_LABELS: Record<RegionKey, string> = {
  europe: "Europe",
  "middle-east": "Middle East",
  africa: "Africa",
  asia: "Asia",
  americas: "Americas",
  oceania: "Oceania",
};

export function getDestination(slug: string): Destination | undefined {
  return DESTINATIONS.find((d) => d.slug === slug);
}

export function getCountry(slug: string): Country | undefined {
  return COUNTRIES.find((d) => d.slug === slug);
}

/** Regional plans that also cover a given country. */
export function regionsCovering(countrySlug: string): Region[] {
  return REGIONS.filter((r) => r.countries.includes(countrySlug) && r.slug !== "global");
}

/** Nearby countries for internal links. */
export function relatedCountries(country: Country, limit = 6): Country[] {
  return COUNTRIES.filter((x) => x.region === country.region && x.slug !== country.slug)
    .sort((a, b) => Number(!!b.popular) - Number(!!a.popular))
    .slice(0, limit);
}

export function isEuRoamingCountry(c: Country): boolean {
  return c.region === "europe" && !["switzerland", "turkey", "albania", "montenegro", "iceland", "norway"].includes(c.slug)
    ? true
    : ["iceland", "norway"].includes(c.slug); // EEA
}

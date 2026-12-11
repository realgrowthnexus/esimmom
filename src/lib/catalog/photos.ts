/**
 * Stock photography from Unsplash (free to use under the Unsplash License).
 * Images are hotlinked from images.unsplash.com and resized by Unsplash's CDN
 * (see src/components/Photo.tsx). We credit the photographer next to each photo.
 *
 * To add a photo: find it on unsplash.com, copy the "photo-…" id from the image URL,
 * the photographer's name and username, and a short alt text.
 */
export type StockPhoto = {
  /** The "photo-…" path segment of the images.unsplash.com URL. */
  id: string;
  alt: string;
  by: string;
  username: string;
  /** Dominant colour, shown while the image loads. */
  color: string;
  /** CSS object-position for art direction, default "center". */
  focus?: string;
};

const p = (id: string, alt: string, by: string, username: string, color: string, focus?: string): StockPhoto => ({ id, alt, by, username, color, focus });

/** Photos per destination slug (countries and regions). Destinations without one get a flag tile. */
export const DESTINATION_PHOTOS: Record<string, StockPhoto> = {
  egypt: p("photo-1553913861-c0fddf2619ee", "A traveller walking towards the Great Sphinx of Giza", "Spencer Davis", "spencerdavis", "#d9c08c"),
  spain: p("photo-1724668639161-26d4a382dbe2", "A busy street in Barcelona on a sunny day", "Jerome", "jrmswny", "#d9c0a6"),
  france: p("photo-1638874085157-91988ffd3fe5", "A Paris street with the Eiffel Tower at the end", "Denise Schuld", "nisi_bisi_", "#8c7359"),
  italy: p("photo-1552832230-c0197dd311b5", "The Colosseum in Rome at blue hour", "David Köhler", "davidkhlr", "#73c0f3"),
  portugal: p("photo-1585208798174-6cedd86e019a", "A yellow tram on a historic street in Lisbon", "Aayush Gupta", "aayush_gupta", "#d9d9d9"),
  greece: p("photo-1580502304784-8985b7eb7260", "White houses on the cliffs of Oia, Santorini, at sunset", "James Ting", "jamesting", "#262626"),
  turkey: p("photo-1589561454226-796a8aa89b05", "A ferry crossing the Bosphorus in Istanbul", "Engin Yapici", "yapici", "#a6c0c0"),
  "united-arab-emirates": p("photo-1512453979798-5ea266f8880c", "The Burj Khalifa and Dubai skyline at sunrise", "David Rodrigo", "david__r", "#262626"),
  morocco: p("photo-1597212618440-806262de4f6b", "The Koutoubia minaret in Marrakech with the Atlas Mountains behind", "Paul Macallan", "pemacallan", "#8cc0d9"),
  thailand: p("photo-1704314838317-460424fd6688", "Longtail boats on a Thai beach", "Tom Lorber", "tmlrbr", "#c0d9f3"),
  japan: p("photo-1557153416-3eb8fc6fb4c0", "A quiet street in Kyoto", "Ryan Kwok", "milkbox", "#8c8c8c"),
  india: p("photo-1564507592333-c60657eea523", "The Taj Mahal in Agra", "Jovyn Chamb", "jovynchamb", "#40a6c0"),
  "united-states": p("photo-1605617697069-959ec9dfc9de", "Yellow taxis between skyscrapers in New York City", "Vidar Nordli-Mathisen", "vidarnm", "#595959"),
  australia: p("photo-1624138784614-87fd1b6528f8", "Sydney Opera House across the harbour", "Caleb", "calebrussell", "#d9d9d9"),
  "czech-republic": p("photo-1541849546-216549ae216d", "The rooftops of Prague's Old Town", "Dmitry Goykolov", "dmitrypraguephotos", "#405973"),
  jordan: p("photo-1612892483236-52d32a0e0ac1", "Wadi Rum desert under a starry sky", "Daniele Colucci", "daniele71043", "#595959"),
  "hong-kong": p("photo-1594973782943-3314fe063f68", "Hong Kong skyline at night", "Daniam Chou", "daniamchou", "#0c2659"),

  europe: p("photo-1541849546-216549ae216d", "The rooftops of Prague's Old Town", "Dmitry Goykolov", "dmitrypraguephotos", "#405973"),
  "middle-east": p("photo-1612892483236-52d32a0e0ac1", "Wadi Rum desert under a starry sky", "Daniele Colucci", "daniele71043", "#595959"),
  asia: p("photo-1594973782943-3314fe063f68", "Hong Kong skyline at night", "Daniam Chou", "daniamchou", "#0c2659"),
  "north-america": p("photo-1575527048208-6475b441e0a0", "The Grand Canyon on a clear day", "Tim Hart", "timhart0421", "#594040"),
  global: p("photo-1776239979769-ab5672b094f8", "Two travellers taking photos by an airport window", "Margo Evardson", "stadinstudio", "#f3f3f3"),
};

/** Section photos used on the home and info pages. */
export const SECTION_PHOTOS = {
  hero: p("photo-1572204443432-a427ee039e73", "View of a plane wing from the cabin window at sunset", "Jack Cohen", "jackcohen", "#262626"),
  arrival: p("photo-1758613171233-f4e9a58a558a", "Two travellers checking a map and a phone in a city park", "Vitaly Gariev", "silverkblack", "#d9d9c0"),
  airport: p("photo-1776239979769-ab5672b094f8", "Two travellers taking photos by an airport window", "Margo Evardson", "stadinstudio", "#f3f3f3"),
} satisfies Record<string, StockPhoto>;

export function destinationPhoto(slug: string): StockPhoto | undefined {
  return DESTINATION_PHOTOS[slug];
}

/** Unsplash CDN URL at a given width. */
export function unsplashUrl(photo: Pick<StockPhoto, "id">, width: number, quality = 72): string {
  return `https://images.unsplash.com/${photo.id}?auto=format&fit=crop&w=${width}&q=${quality}`;
}

/** Unsplash asks for a referral link with utm params next to the credit. */
export function creditLinks(photo: StockPhoto) {
  const utm = "utm_source=esim_mom&utm_medium=referral";
  return { profile: `https://unsplash.com/@${photo.username}?${utm}`, unsplash: `https://unsplash.com/?${utm}` };
}

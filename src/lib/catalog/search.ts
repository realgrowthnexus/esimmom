import { DESTINATIONS } from "./destinations";
import type { SearchItem } from "@/components/DestinationSearch";

export const SEARCH_ITEMS: SearchItem[] = DESTINATIONS.map((d) => ({ slug: d.slug, name: d.name, iso2: d.iso2, kind: d.kind }));

import { NextResponse, type NextRequest } from "next/server";
import { DESTINATIONS } from "@/lib/catalog/destinations";
import { GUIDES } from "@/lib/catalog/content";

// With Cache Components, a notFound() inside a streamed page still answers HTTP 200.
// Unknown SEO slugs are rejected here, before streaming, so crawlers get a real 404.
const DEST = new Set(DESTINATIONS.map((d) => d.slug));
const GUIDE = new Set(GUIDES.map((g) => g.slug));

export function proxy(req: NextRequest) {
  const [, section, slug] = req.nextUrl.pathname.split("/");
  const known = section === "esim" ? DEST.has(slug) : GUIDE.has(slug);
  if (!known) return NextResponse.rewrite(new URL("/not-found-page", req.url), { status: 404 });
}

export const config = { matcher: ["/esim/:slug", "/guides/:slug"] };

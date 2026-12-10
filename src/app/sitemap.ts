import type { MetadataRoute } from "next";
import { DESTINATIONS } from "@/lib/catalog/destinations";
import { GUIDES } from "@/lib/catalog/content";
import { absUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = ["/", "/esim", "/guides", "/how-it-works", "/compatibility", "/faq", "/contact", "/terms", "/privacy", "/refund-policy", "/cookies"];
  return [
    ...staticPages.map((p) => ({ url: absUrl(p), changeFrequency: "weekly" as const, priority: p === "/" ? 1 : 0.6 })),
    ...DESTINATIONS.map((d) => ({ url: absUrl(`/esim/${d.slug}`), changeFrequency: "daily" as const, priority: d.kind === "country" && d.popular ? 0.9 : 0.8 })),
    ...GUIDES.map((g) => ({ url: absUrl(`/guides/${g.slug}`), changeFrequency: "monthly" as const, priority: 0.5 })),
  ];
}

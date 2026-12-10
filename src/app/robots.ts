import type { MetadataRoute } from "next";
import { absUrl } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/account", "/admin", "/checkout", "/order", "/api"] }],
    sitemap: absUrl("/sitemap.xml"),
  };
}

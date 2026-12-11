import type { MetadataRoute } from "next";
import { absUrl } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  // Preview/staging deployments set SITE_NOINDEX=1 so mock prices never get indexed.
  if (process.env.SITE_NOINDEX === "1") return { rules: [{ userAgent: "*", disallow: "/" }] };
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/account", "/admin", "/checkout", "/order", "/api"] }],
    sitemap: absUrl("/sitemap.xml"),
  };
}

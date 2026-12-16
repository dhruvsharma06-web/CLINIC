import type { MetadataRoute } from "next";
import { clinic } from "@/content/clinic";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  const base = clinic.site.url.replace(/\/+$/, "");
  return {
    // Demo builds: keep crawlers out entirely.
    rules: clinic.demo ? { userAgent: "*", disallow: "/" } : { userAgent: "*", allow: "/" },
    sitemap: `${base}/sitemap.xml`,
  };
}

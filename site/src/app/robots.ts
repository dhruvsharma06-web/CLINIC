import type { MetadataRoute } from "next";
import { clinic } from "@/content/clinic";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  const base = clinic.site.url.replace(/\/+$/, "");
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${base}/sitemap.xml`,
  };
}

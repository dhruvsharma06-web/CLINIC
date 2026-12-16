import type { MetadataRoute } from "next";
import { clinic } from "@/content/clinic";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = clinic.site.url.replace(/\/+$/, "");
  return [
    {
      url: `${base}/`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}

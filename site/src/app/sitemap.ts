import type { MetadataRoute } from "next";
import { clinic } from "@/content/clinic";
import { ROUTES } from "@/lib/routes";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = clinic.site.url.replace(/\/+$/, "");
  return ROUTES.map((r) => ({
    url: `${base}${r.href}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: r.href === "/" ? 1 : 0.8,
  }));
}

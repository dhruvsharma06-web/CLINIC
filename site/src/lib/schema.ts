/** schema.org MedicalClinic JSON-LD built only from confirmed (non-placeholder) facts. */
import { clinic, isPlaceholder } from "@/content/clinic";

const keep = <T>(v: T) => (isPlaceholder(v) ? undefined : v);

const DAY_MAP: Record<string, string> = {
  Mon: "Monday", Tue: "Tuesday", Wed: "Wednesday", Thu: "Thursday",
  Fri: "Friday", Sat: "Saturday", Sun: "Sunday",
};

/** Returns null in demo mode: never publish business data for a fictional clinic. */
export function clinicJsonLd() {
  if (clinic.demo) return null;
  const { stats, address, contact, social } = clinic;
  const hours = clinic.hours
    .filter((h) => !isPlaceholder(h.hours) && h.hours !== "Closed")
    .flatMap((h) =>
      h.hours.split(",").map((range) => {
        const [opens, closes] = range.trim().split(/[–-]/).map((s) => s.trim());
        return { "@type": "OpeningHoursSpecification", dayOfWeek: DAY_MAP[h.day], opens, closes };
      }),
    );

  const sameAs = [social.instagram, social.facebook, social.google, social.practo].filter(
    (u) => !isPlaceholder(u),
  );

  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": ["MedicalClinic", "Physiotherapy"],
    name: keep(clinic.name),
    url: clinic.site.url,
    telephone: keep(contact.phone),
    medicalSpecialty: "PhysicalTherapy",
    address: {
      "@type": "PostalAddress",
      streetAddress: keep(address.line),
      addressLocality: keep(clinic.locality),
      addressRegion: keep(clinic.city),
      postalCode: keep(address.postalCode),
      addressCountry: "IN",
    },
    hasMap: keep(address.mapsUrl),
    openingHoursSpecification: hours.length ? hours : undefined,
    sameAs: sameAs.length ? sameAs : undefined,
  };

  if (stats.googleRating != null && stats.googleReviewCount != null) {
    data.aggregateRating = {
      "@type": "AggregateRating",
      ratingValue: stats.googleRating,
      reviewCount: stats.googleReviewCount,
    };
  }
  return data;
}

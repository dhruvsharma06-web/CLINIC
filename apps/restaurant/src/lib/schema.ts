import { restaurant } from "@/content/restaurant";
import { items } from "@/content/menu";

/** Restaurant schema with menu and hours. Not emitted for the fictional demo. */
export function restaurantJsonLd() {
  if (restaurant.demo) return null;
  const dayMap: Record<string, string> = { Mon: "Monday", Tue: "Tuesday", Wed: "Wednesday", Thu: "Thursday", Fri: "Friday", Sat: "Saturday", Sun: "Sunday" };
  const a = restaurant.address;
  return {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: restaurant.name,
    url: restaurant.site.url,
    telephone: restaurant.contact.phone,
    servesCuisine: ["North Indian", "Tandoor", "Grill"],
    acceptsReservations: true,
    address: { "@type": "PostalAddress", streetAddress: `${a.line}, ${a.area}`, addressLocality: a.locality, addressRegion: "Maharashtra", postalCode: a.pin, addressCountry: "IN" },
    openingHoursSpecification: restaurant.hours.flatMap((h) =>
      (h.hours as string) === "Closed"
        ? []
        : h.hours.split(",").map((r) => ({ "@type": "OpeningHoursSpecification", dayOfWeek: dayMap[h.day], opens: r.split("-")[0], closes: r.split("-")[1] })),
    ),
    hasMenu: {
      "@type": "Menu",
      hasMenuItem: items.map((i) => ({ "@type": "MenuItem", name: i.name, description: i.line, offers: { "@type": "Offer", price: i.price, priceCurrency: "INR" } })),
    },
  };
}

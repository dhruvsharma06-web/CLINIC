import { cafe } from "@/content/cafe";
import { items } from "@/content/menu";

/** CafeOrCoffeeShop schema with menu and hours. Not emitted for the fictional demo. */
export function cafeJsonLd() {
  if (cafe.demo) return null;
  const dayMap: Record<string, string> = { Mon: "Monday", Tue: "Tuesday", Wed: "Wednesday", Thu: "Thursday", Fri: "Friday", Sat: "Saturday", Sun: "Sunday" };
  return {
    "@context": "https://schema.org",
    "@type": "CafeOrCoffeeShop",
    name: cafe.name,
    url: cafe.site.url,
    telephone: cafe.contact.phone,
    servesCuisine: ["Coffee", "Cafe"],
    address: { "@type": "PostalAddress", streetAddress: cafe.address.line, addressLocality: cafe.address.locality, addressRegion: "Maharashtra", postalCode: cafe.address.pin, addressCountry: "IN" },
    openingHoursSpecification: cafe.hours
      .filter((h) => h.hours !== "Closed")
      .map((h) => ({ "@type": "OpeningHoursSpecification", dayOfWeek: dayMap[h.day], opens: h.hours.split("-")[0], closes: h.hours.split("-")[1] })),
    hasMenu: {
      "@type": "Menu",
      hasMenuItem: items.map((i) => ({ "@type": "MenuItem", name: i.name, description: i.line, offers: { "@type": "Offer", price: i.price, priceCurrency: "INR" } })),
    },
  };
}

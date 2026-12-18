import { waLink, telLink } from "@demos/ui/links";
import { cafe } from "@/content/cafe";

export { extAttrs } from "@demos/ui/links";

export const ORDER_HELLO = `Hi ${cafe.name}! I'd like to order.`;
export const whatsappHref = (text: string = ORDER_HELLO) => waLink(cafe.contact.whatsapp, text);
export const telHref = () => telLink(cafe.contact.phone);
export const directionsHref = () => cafe.address.mapsUrl;

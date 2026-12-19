import { waLink, telLink } from "@demos/ui/links";
import { restaurant } from "@/content/restaurant";

export { extAttrs } from "@demos/ui/links";

export const RESERVE_HELLO = `Hi ${restaurant.name}! I'd like to reserve a table.`;
export const PRIVATE_HELLO = `Hi ${restaurant.name}! I'd like to ask about private dining in ${restaurant.privateDining.room}.`;
export const whatsappHref = (text: string = RESERVE_HELLO) => waLink(restaurant.contact.whatsapp, text);
export const reserveHref = (text: string = RESERVE_HELLO) => whatsappHref(text);
export const telHref = () => telLink(restaurant.contact.phone);
export const directionsHref = () => restaurant.address.mapsUrl;

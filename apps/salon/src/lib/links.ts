import { waLink, telLink } from "@demos/ui/links";
import { salon } from "@/content/salon";

export { extAttrs } from "@demos/ui/links";
/** WhatsApp booking link. Default text is the plain "book an appointment" message. */
export const bookHref = (text: string = salon.bookMessage) => waLink(salon.contact.whatsapp, text);
export const bridalHref = (pkg: string) => waLink(salon.contact.whatsapp, salon.bridalMessage(pkg));
export const telHref = () => telLink(salon.contact.phone);
export const directionsHref = () => salon.address.mapsUrl;
export const instagramHref = () => salon.social.instagram;

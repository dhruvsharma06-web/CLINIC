import { waLink, telLink } from "@demos/ui/links";
import { gym } from "@/content/gym";

export { extAttrs } from "@demos/ui/links";
export const trialHref = (text: string = gym.trialMessage) => waLink(gym.contact.whatsapp, text);
export const telHref = () => telLink(gym.contact.phone);
export const directionsHref = () => gym.address.mapsUrl;

import { waLink } from "@demos/ui/links";
import { site } from "@/content/site";

export { extAttrs } from "@demos/ui/links";
export const whatsappHref = (text: string = site.previewMessage) => waLink(site.contact.whatsapp, text);

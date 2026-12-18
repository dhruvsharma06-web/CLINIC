/** Shared link builders. Every CTA in every demo goes through these. */
export const waLink = (digits: string, text: string) =>
  `https://wa.me/${digits.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`;
export const telLink = (phone: string) => `tel:${phone.replace(/[^\d+]/g, "")}`;
export const isExternal = (href: string) => /^https?:\/\//.test(href);
/** New-tab attributes only for real http(s) links. */
export const extAttrs = (href: string) =>
  isExternal(href) ? ({ target: "_blank", rel: "noopener noreferrer" } as const) : {};

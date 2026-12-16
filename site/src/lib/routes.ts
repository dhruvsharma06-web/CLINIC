/** Site pages (tabs). Paths end with "/" to match `trailingSlash: true` static output. */
export const ROUTES = [
  { href: "/", label: "Home" },
  { href: "/treatments/", label: "Treatments" },
  { href: "/visit/", label: "Visit & book" },
] as const;

export function isActive(pathname: string, href: string) {
  const p = pathname.endsWith("/") ? pathname : `${pathname}/`;
  return href === "/" ? p === "/" : p.startsWith(href);
}

import { isPlaceholder } from "@/content/clinic";

/**
 * Render any client value through <T v={...} />. Placeholders ("[ADD …]") are
 * visually flagged with the .ph style so they can't slip into a client preview.
 */
export function T({ v, className }: { v: string | number | null | undefined; className?: string }) {
  if (v == null) return <span className={`ph ${className ?? ""}`}>[ADD]</span>;
  if (isPlaceholder(v)) return <span className={`ph ${className ?? ""}`}>{String(v)}</span>;
  return <span className={className}>{v}</span>;
}

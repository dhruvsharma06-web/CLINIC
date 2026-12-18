import { isPlaceholder } from "@/content/site";

/** Renders a site value; "[ADD …]" placeholders show as a visible yellow flag. */
export function T({ v }: { v: string | null | undefined }) {
  if (isPlaceholder(v)) return <span className="ph">{v || "[ADD]"}</span>;
  return <>{v}</>;
}

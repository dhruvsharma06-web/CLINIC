/** Indian veg / non-veg marks (FSSAI convention: green dot in a square, brown triangle in a square). */
export function VegMark({ veg, className = "size-4" }: { veg: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={`shrink-0 ${className}`} role="img" aria-label={veg ? "Vegetarian" : "Non-vegetarian"}>
      <rect x="1" y="1" width="14" height="14" rx="2" fill="#fff" stroke={veg ? "#178a3e" : "#8a3b12"} strokeWidth="1.6" />
      {veg ? <circle cx="8" cy="8" r="3.6" fill="#178a3e" /> : <path d="M8 4.2 12 11.4H4Z" fill="#8a3b12" />}
    </svg>
  );
}

/** Spice level 0–3 as chillies. */
export function Spice({ level, className = "" }: { level: number; className?: string }) {
  if (level <= 0) return null;
  const label = ["", "Mild", "Medium", "Hot"][Math.min(level, 3)];
  return (
    <span className={`inline-flex items-center gap-1.5 ${className}`}>
      <span className="inline-flex" aria-hidden>
        {[1, 2, 3].map((n) => (
          <svg key={n} viewBox="0 0 20 20" className={`size-[1.15rem] ${n <= level ? "text-wine-300" : "text-wine-800"}`}>
            <path d="M14.6 6.2c1.7 1.3 1.6 3.9 0 6.3-2.3 3.4-6.4 5.4-11.1 5.6-.8 0-1.1-.9-.4-1.3 3.4-1.8 5.7-4.4 6.9-7.8.8-2.3 2.8-3.7 4.6-2.8Z" fill="currentColor" />
            <path d="M12.4 6.3c.6-.9 1.6-1.3 2.7-1.1M14.4 5.3c.1-1.3.8-2.4 2-3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        ))}
      </span>
      <span><span className="sr-only">Spice: </span>{label}</span>
    </span>
  );
}

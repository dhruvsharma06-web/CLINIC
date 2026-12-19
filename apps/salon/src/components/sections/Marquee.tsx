import { salon } from "@/content/salon";

/** Slow editorial ribbon of service names between the hero and the menu. Decorative. */
export function Marquee() {
  const words = salon.services.filter((_, i) => i % 2 === 0).map((s) => s.name);
  const run = [...words, ...words];
  return (
    <div aria-hidden className="overflow-hidden bg-blush-950 py-5 text-blush-100 sm:py-6">
      <div className="marquee-track gap-10 whitespace-nowrap font-display text-[clamp(1.75rem,4vw,2.75rem)] italic leading-none">
        {run.map((w, i) => (
          <span key={i} className="flex items-center gap-10">
            {w}
            <svg viewBox="0 0 20 20" className="size-4 text-blush-400" fill="currentColor">
              <path d="M10 0c.6 5.2 4.8 9.4 10 10-5.2.6-9.4 4.8-10 10-.6-5.2-4.8-9.4-10-10C5.2 9.4 9.4 5.2 10 0Z" />
            </svg>
          </span>
        ))}
      </div>
    </div>
  );
}

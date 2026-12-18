import { Reveal } from "@demos/ui/Reveal";
import { cafe } from "@/content/cafe";
import { GhostButton } from "@/components/ui/Buttons";

function Stars({ n }: { n: number }) {
  return (
    <span role="img" aria-label={`${n} out of 5 stars`} className="flex gap-1">
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} viewBox="0 0 24 24" className={`size-6 ${i < n ? "text-bean-950" : "text-bean-400/60"}`} aria-hidden fill="currentColor">
          <path d="m12 2 3 6.9 7.5.7-5.7 5 1.8 7.4L12 18l-6.6 4 1.8-7.4-5.7-5L9 8.9z" />
        </svg>
      ))}
    </span>
  );
}

const tints = ["bg-bean-200", "bg-bean-300", "bg-bean-100", "bg-bean-200"];

export function Reviews() {
  return (
    <section id="reviews" aria-labelledby="reviews-h" className="bg-bean-200 px-5 py-20 text-bean-950 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <h2 id="reviews-h" className="text-4xl sm:text-5xl">What the mohalla says</h2>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2">
          {cafe.reviews.map((r, i) => (
            <li key={i} className={i % 3 === 0 ? "sm:translate-y-3" : ""}>
              <Reveal delay={i * 0.06} className={`flex h-full flex-col gap-4 rounded-[1.75rem] ${tints[i % 4]} p-6 shadow-block ring-2 ring-bean-950/10`}>
                <div className="flex items-center justify-between gap-3">
                  <Stars n={r.stars} />
                  <span className="rounded-full bg-bean-950 px-3 py-1 text-sm font-semibold text-bean-50">Sample review</span>
                </div>
                <p className="text-lg leading-snug">&ldquo;{r.text}&rdquo;</p>
                <p className="mt-auto text-base text-bean-800">{r.where}</p>
              </Reveal>
            </li>
          ))}
        </ul>
        <div className="mt-10">
          <GhostButton href={cafe.social.google} tone="light">
            See reviews on Google
          </GhostButton>
        </div>
      </div>
    </section>
  );
}

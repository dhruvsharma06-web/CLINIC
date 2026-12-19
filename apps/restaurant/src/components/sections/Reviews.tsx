import { restaurant } from "@/content/restaurant";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@demos/ui/Reveal";

/** Sample reviews: each card says so. No star totals, no counts. */
export function Reviews() {
  return (
    <Section id="reviews" title={<>Said <span className="italic text-wine-300">at the table</span></>}>
      <ul className="grid gap-4 md:grid-cols-3 lg:gap-5">
        {restaurant.reviews.map((r, i) => (
          <li key={r.name} className={i === 1 ? "md:translate-y-12" : ""}>
            <Reveal delay={i * 0.1} className="h-full">
              <figure className="card flex h-full flex-col gap-8 p-6 sm:p-8">
                {restaurant.demo && <span className="w-fit rounded-full bg-wine-900 px-3 py-1 text-sm font-semibold text-wine-200 ring-1 ring-wine-700">Sample review</span>}
                <blockquote className="font-display text-[1.9rem] leading-[1.15]">
                  <span aria-hidden className="text-wine-400">“</span>
                  {r.quote}
                  <span aria-hidden className="text-wine-400">”</span>
                </blockquote>
                <figcaption className="mt-auto">
                  <p className="font-semibold">{r.name}</p>
                  <p className="text-wine-300">{r.context}</p>
                </figcaption>
              </figure>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}

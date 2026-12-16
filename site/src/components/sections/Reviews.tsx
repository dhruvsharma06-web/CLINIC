import { clinic } from "@/content/clinic";
import { externalHref } from "@/lib/links";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { T } from "@/components/ui/Ph";
import { Icon } from "@/components/ui/Icon";
import { GhostLink, WhatsAppButton } from "@/components/ui/Buttons";

function Stars({ value, className = "size-5" }: { value: number; className?: string }) {
  const a11y = value > 0 ? { role: "img", "aria-label": `${value} out of 5 stars` } : { "aria-hidden": true };
  return (
    <span className="inline-flex gap-0.5 text-brand-500" {...a11y}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Icon key={i} name="star" className={`${className} ${i <= Math.round(value) ? "" : "opacity-25"}`} />
      ))}
    </span>
  );
}

export function Reviews() {
  const { googleRating, googleReviewCount } = clinic.stats;
  const hasRating = googleRating != null && googleReviewCount != null;
  const reviews = clinic.reviews;
  const gUrl = externalHref(clinic.social.googleReviews);

  return (
    <Section id="reviews" eyebrow="Patient reviews" title="What patients say">
      <div className="grid gap-4 lg:grid-cols-3">
        <Reveal>
          <Card tone="deep" className="flex h-full flex-col justify-between gap-4">
            {hasRating ? (
              <>
                <p className="font-serif text-7xl font-semibold leading-none">{googleRating}</p>
                <Stars value={googleRating} className="size-7" />
                <p className="text-base">
                  Based on {googleReviewCount} Google reviews
                </p>
              </>
            ) : (
              <>
                <p className="text-6xl font-semibold leading-none">
                  <T v={null} />
                </p>
                <Stars value={0} className="size-7" />
                <p className="text-base">
                  <T v="[ADD Google rating]" />
                </p>
              </>
            )}
          </Card>
        </Reveal>

        <div className="lg:col-span-2">
          {reviews.length === 0 ? (
            <Reveal delay={0.08} className="h-full">
              <Card className="flex h-full min-h-48 items-center justify-center border-2 border-dashed border-brand-300 text-center">
                <p className="text-lg">
                  <T v="[ADD 3–5 real Google reviews with permission]" />
                </p>
              </Card>
            </Reveal>
          ) : (
            <ul className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-3 sm:-mx-6 sm:px-6 lg:mx-0 lg:grid lg:grid-cols-2 lg:overflow-visible lg:px-0 lg:pb-0">
              {reviews.map((r, i) => (
                <li key={`${r.name}-${i}`} className="w-[85%] shrink-0 snap-center sm:w-[60%] lg:w-auto">
                  <Reveal delay={i * 0.06} className="h-full">
                    <Card tone={i % 3 === 1 ? "glass" : "white"} className="flex h-full flex-col gap-3">
                      <Stars value={r.rating} />
                      <blockquote className="text-base leading-relaxed">“{r.text}”</blockquote>
                      <p className="mt-auto text-base font-semibold text-brand-900">
                        {r.name} <span className="font-normal text-brand-700">· {r.source}</span>
                      </p>
                    </Card>
                  </Reveal>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <WhatsAppButton />
        {gUrl && (
          <GhostLink href={gUrl} external>
            Read all reviews on Google
          </GhostLink>
        )}
      </div>
    </Section>
  );
}

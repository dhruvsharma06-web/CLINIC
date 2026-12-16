import { clinic, type Review } from "@/content/clinic";
import { externalHref, extAttrs } from "@/lib/links";
import { Section } from "@/components/ui/Section";
import { Icon } from "@/components/ui/Icon";
import { WhatsAppButton } from "@/components/ui/Buttons";

function Stars({ n, className = "size-4" }: { n: number; className?: string }) {
  return (
    <span className="inline-flex gap-0.5 text-brand-600" role="img" aria-label={`${n} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Icon key={i} name="star" className={`${className} ${i <= Math.round(n) ? "fill-current" : "opacity-30"}`} />
      ))}
    </span>
  );
}

function ReviewCard({ r }: { r: Review }) {
  return (
    <li className="w-[18.5rem] shrink-0 list-none rounded-3xl bg-white p-6 shadow-[var(--shadow-card)] ring-1 ring-line sm:w-[22rem]">
      <Stars n={r.rating} />
      <p className="mt-3 text-base text-ink">{r.text}</p>
      <p className="mt-4 text-base font-semibold text-ink">
        {r.name} <span className="font-normal text-ink-mute">· {r.source}</span>
      </p>
    </li>
  );
}

/** One scrolling row: list once for screen readers, the rest aria-hidden for the seamless loop. */
function Row({ items, reverse, seconds }: { items: Review[]; reverse?: boolean; seconds: number }) {
  const style = { animationDuration: `${seconds}s` };
  const dir = reverse ? "[animation-direction:reverse]" : "";
  return (
    <div className="marquee overflow-hidden motion-reduce:overflow-x-auto [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
      <div className={`marquee-track flex w-max ${dir}`} style={style}>
        <ul className="flex gap-4 pr-4" aria-label={reverse ? undefined : "Patient reviews"}>
          {items.map((r, i) => (
            <ReviewCard key={i} r={r} />
          ))}
        </ul>
        {[0, 1, 2].map((g) => (
          <ul key={g} aria-hidden className="flex gap-4 pr-4">
            {items.map((r, i) => (
              <ReviewCard key={i} r={r} />
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

export function ReviewsMarquee() {
  const { stats, reviews, demo, social } = clinic;
  if (!reviews.length) return null;
  const rows = [reviews, [...reviews].reverse()];
  const link = externalHref(social.googleReviews);
  return (
    <Section
      id="reviews"
      eyebrow="Patient reviews"
      title={
        <>
          Words from <em className="accent-word">patients.</em>
        </>
      }
    >
      <div className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        {stats.googleRating != null && (
          <div className="flex items-center gap-5">
            <p className="font-serif text-7xl leading-none text-ink">{stats.googleRating.toFixed(1)}</p>
            <div>
              <Stars n={stats.googleRating} className="size-6" />
              <p className="mt-1 text-base text-ink-soft">
                {stats.googleReviewCount != null && <>{stats.googleReviewCount} reviews </>}on Google
              </p>
              {link && (
                <a href={link} {...extAttrs(link)} className="inline-flex min-h-11 items-center text-base font-semibold text-brand-700 underline underline-offset-4">
                  Read on Google
                </a>
              )}
            </div>
          </div>
        )}
        <div className="flex flex-col items-start gap-3 sm:items-end">
          {demo && <p className="eyebrow">Sample reviews · demo</p>}
          <WhatsAppButton>Book on WhatsApp</WhatsAppButton>
        </div>
      </div>
      <div className="-mx-4 space-y-4 sm:-mx-6">
        <Row items={rows[0]} seconds={60} />
        <Row items={rows[1]} reverse seconds={72} />
      </div>
    </Section>
  );
}

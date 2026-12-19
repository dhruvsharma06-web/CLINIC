import { salon } from "@/content/salon";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@demos/ui/Reveal";

function Tag() {
  return <span className="inline-flex items-center rounded-full bg-blush-100 px-3 py-1 text-sm font-medium text-blush-800 ring-1 ring-blush-300">Sample review</span>;
}

export function Reviews() {
  const [lead, ...rest] = salon.reviews;
  return (
    <Section id="reviews" lines={["In their", <em key="e">words</em>]} lead={salon.demo ? "Sample reviews for this demo. Real ones from Google go here." : undefined}>
      <div className="grid gap-5 lg:grid-cols-[1.1fr_.9fr]">
        <Reveal className="h-full">
          <figure className="flex h-full flex-col justify-between gap-10 rounded-[1.75rem] bg-blush-950 p-7 text-blush-50 sm:p-10">
            <div>
              {salon.demo && <Tag />}
              <svg viewBox="0 0 40 30" className="mt-8 h-8 w-10 text-blush-400" aria-hidden fill="currentColor">
                <path d="M0 30V17C0 7.6 5 1.6 14 0l1.6 4.2C10.4 6 8 9.4 8 14h7v16Zm23 0V17c0-9.4 5-15.4 14-17l1.6 4.2C33.4 6 31 9.4 31 14h7v16Z" />
              </svg>
              <blockquote className="mt-6 font-display text-[clamp(1.9rem,3.6vw,2.6rem)] italic leading-[1.12]">{lead.text}</blockquote>
            </div>
            <figcaption className="text-lg text-blush-200">
              <span className="font-semibold text-blush-50">{lead.name}</span>, {lead.area} · {lead.service}
            </figcaption>
          </figure>
        </Reveal>
        <ul className="grid gap-5 sm:grid-cols-2">
          {rest.map((r, i) => (
            <Reveal as="li" key={r.id} delay={(i % 2) * 0.08}>
              <figure className="card flex h-full flex-col justify-between gap-6 p-6">
                <div>
                  {salon.demo && <Tag />}
                  <blockquote className="mt-4 text-[1.0625rem] leading-relaxed text-blush-950">“{r.text}”</blockquote>
                </div>
                <figcaption className="text-blush-800">
                  <span className="font-semibold text-blush-950">{r.name}</span>, {r.area} · {r.service}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      </div>
    </Section>
  );
}

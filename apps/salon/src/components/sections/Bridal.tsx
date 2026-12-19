import { salon, inr } from "@/content/salon";
import { bridalHref, extAttrs } from "@/lib/links";
import { Section } from "@/components/ui/Section";
import { SampleTag, WaIcon } from "@/components/ui/Buttons";
import { LoopVideo } from "@/components/ui/LoopVideo";
import { Reveal } from "@demos/ui/Reveal";

const TIMELINE = [
  { when: "Six weeks out", what: "Trial in the studio. We photograph the look and write it down." },
  { when: "One week out", what: "Pre-bridal facial and nails, so skin is calm, not reactive." },
  { when: "On the day", what: "Your artist arrives early, works calmly, stays for photos." },
];

export function Bridal() {
  return (
    <Section
      id="bridal"
      lines={["Bridal,", <em key="e">without the rush</em>]}
      lead="One artist from trial to the last photo. Studio or venue across Mumbai."
      aside={salon.demo ? <SampleTag>Sample prices</SampleTag> : undefined}
    >
      <div className="grid gap-12 lg:grid-cols-[.85fr_1.15fr] lg:items-center lg:gap-20">
        <Reveal className="wipe">
          <div className="relative mx-auto w-[min(100%,24rem)] lg:mx-0">
            <div className="arch arch-916 sweep relative aspect-[9/16] bg-blush-200 shadow-[0_50px_90px_-50px_rgba(67,42,37,.7)]">
              <div className="wipe-in absolute inset-0">
                <LoopVideo src="/media/bridal.mp4" poster="/media/bridal.webp" alt="A bride in a lace gown checks her look in a tall arched mirror" width={540} height={960} />
              </div>
            </div>
            <div className="glass absolute -bottom-8 -right-2 w-[46%] rounded-[1.25rem] p-1.5 sm:-right-12">
              <img src="/media/bridal-2.webp" alt="A smiling bride having blush applied with a brush" width={720} height={900} loading="lazy" decoding="async" className="aspect-[4/5] w-full rounded-[1rem] object-cover" />
            </div>
          </div>
        </Reveal>

        <div>
          <ol className="flex flex-col gap-3">
            {TIMELINE.map((t, i) => (
              <Reveal as="li" key={t.when} delay={i * 0.08}>
                <div className="flex gap-5 rounded-3xl bg-white p-5 sm:p-6">
                  <span aria-hidden className="mt-2 size-2.5 shrink-0 rounded-full bg-blush-400 ring-4 ring-blush-100" />
                  <div>
                    <h3 className="text-[1.9rem] italic">{t.when}</h3>
                    <p className="mt-1.5 text-blush-800">{t.what}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>

      <ul className="mt-24 grid gap-5 lg:grid-cols-3">
        {salon.bridal.map((p, i) => {
          const href = bridalHref(p.name);
          const dark = p.featured;
          return (
            <Reveal as="li" key={p.id} delay={i * 0.08} className="h-full">
              <article className={`flex h-full flex-col rounded-[1.75rem] p-6 sm:p-8 ${dark ? "bg-blush-950 text-blush-50 lg:-translate-y-4" : "card"}`}>
                <div className="flex items-center justify-between gap-3">
                  <p className={dark ? "text-blush-300" : "text-blush-700"}>{p.for}</p>
                  {dark && <span className="rounded-full bg-blush-800 px-3 py-1 text-sm font-medium text-blush-100">Signature</span>}
                </div>
                <h3 className="mt-3 text-[2.4rem]">{p.name}</h3>
                <p className="mt-5 flex items-baseline gap-2">
                  <span className={dark ? "text-blush-300" : "text-blush-700"}>from</span>
                  <span className="font-display text-[3.25rem] leading-none">{inr(p.price)}</span>
                </p>
                <ul className={`mt-6 flex flex-1 flex-col gap-3 ${dark ? "text-blush-100" : "text-blush-900"}`}>
                  {p.includes.map((x) => (
                    <li key={x} className="flex gap-3">
                      <svg viewBox="0 0 16 16" className={`mt-1 size-4 shrink-0 ${dark ? "text-blush-300" : "text-blush-500"}`} aria-hidden fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3 8.5l3.2 3L13 4.5" />
                      </svg>
                      {x}
                    </li>
                  ))}
                </ul>
                <a
                  href={href}
                  {...extAttrs(href)}
                  className={`press mt-8 inline-flex min-h-14 items-center justify-center gap-2 rounded-full px-6 font-semibold ${dark ? "bg-blush-50 text-blush-950 hover:bg-white" : "text-blush-950 ring-1 ring-blush-950/25 hover:bg-blush-950 hover:text-blush-50"}`}
                >
                  <WaIcon className="size-5" />
                  Ask about dates
                </a>
              </article>
            </Reveal>
          );
        })}
      </ul>
    </Section>
  );
}

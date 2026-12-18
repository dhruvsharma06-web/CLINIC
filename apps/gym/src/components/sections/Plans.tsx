import { gym } from "@/content/gym";
import { Section } from "@/components/ui/Section";
import { TrialButton, SampleTag } from "@/components/ui/Buttons";
import { trialHref } from "@/lib/links";
import { Reveal } from "@demos/ui/Reveal";
import { inr } from "@/content/gym";
import { Price } from "./g1/Price";

type Plan = { id: string; name: string; price: number; per: string; featured: boolean; save?: string; perks: readonly string[] };
const plans: readonly Plan[] = gym.plans;

function Check() {
  return (
    <svg viewBox="0 0 24 24" className="mt-0.5 size-5 shrink-0 text-em-400" aria-hidden fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </svg>
  );
}

export function Plans() {
  return (
    <Section id="plans" title={<>Pick your <span className="outline-text">plan</span></>} aside={<SampleTag>Sample prices</SampleTag>}>
      <ul className="grid items-stretch gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {plans.map((p, i) => (
          <li key={p.id} className={p.featured ? "xl:-translate-y-4" : ""}>
            <Reveal delay={i * 0.07} className="h-full">
              <article className={`card plan-card relative flex h-full flex-col p-6 sm:p-7 ${p.featured ? "plan-featured" : ""}`}>
                <div className="flex min-h-8 items-start justify-between gap-3">
                  <h3 className="min-h-[1.72em] text-3xl">{p.name}</h3>
                  {p.save && <span className="shrink-0 whitespace-nowrap rounded-full bg-em-600 px-3 py-1 text-sm font-bold text-white">{p.save}</span>}
                </div>
                <p className="mt-6 flex flex-wrap items-baseline gap-x-2">
                  <Price value={p.price} className="font-display text-6xl font-black leading-none text-em-50 sm:text-7xl" />
                  <span className="text-lg text-em-200">/ {p.per}</span>
                </p>
                <ul className="mt-6 mb-8 space-y-3">
                  {p.perks.map((perk) => (
                    <li key={perk} className="flex gap-3 text-em-100"><Check />{perk}</li>
                  ))}
                </ul>
                <TrialButton className="mt-auto w-full" size="md" href={trialHref(`Hi ${gym.name}! I'd like a free trial, then the ${p.name} plan (${inr(p.price)}).`)}>
                  Free trial first
                </TrialButton>
              </article>
            </Reveal>
          </li>
        ))}
      </ul>
      <style>{`
        .plan-card { transition: transform .3s var(--ease-out), border-color .3s; }
        .plan-card:hover { transform: translateY(-6px); border-color: rgba(255,148,104,.4); }
        .plan-featured { border-color: var(--e-400); box-shadow: 0 0 0 1px var(--e-400), 0 0 50px -8px rgba(255,106,51,.55), 0 30px 60px -30px rgba(240,74,18,.7); }
        @media (prefers-reduced-motion: reduce) { .plan-card, .plan-card:hover { transition: none; transform: none; } }
      `}</style>
    </Section>
  );
}

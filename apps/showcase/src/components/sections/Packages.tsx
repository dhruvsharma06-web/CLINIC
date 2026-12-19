import { site, inr } from "@/content/site";
import { Section } from "@/components/ui/Section";
import { WhatsAppButton } from "@/components/ui/Buttons";
import { whatsappHref } from "@/lib/links";
import { Reveal } from "@demos/ui/Reveal";
import { Ico, iconFor } from "./parts/Icons";

export function Packages() {
  return (
    <Section id="packages" title="Pick a package" lead="Launch-offer prices for the first clients.">
      <div className="relative isolate grid items-stretch gap-6 lg:grid-cols-3">
        <div aria-hidden className="pointer-events-none absolute left-8 top-12 -z-10 h-72 w-2/3 rounded-full bg-v-400/30 blur-3xl" />
        {site.packages.map((p, i) => {
          const feat = "featured" in p && p.featured;
          const msg = `Hi Dhruv, I'm interested in the ${p.name} package (${p.from ? "from " : ""}${inr(p.price)})`;
          return (
            <Reveal key={p.id} delay={i * 0.08} className="h-full">
              <article className={`flex h-full flex-col rounded-[2rem] p-7 sm:p-9 ${feat ? "glass-dark bg-linear-to-b! from-v-950/75 to-v-900/65 text-white lg:-my-4 lg:py-12" : "glass text-v-950"}`}>
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-3xl">{p.name}</h3>
                  {p.was && <span className={`rounded-full px-3 py-1 text-sm font-semibold ${feat ? "bg-v-700 text-white" : "bg-v-100 text-v-800"}`}>Launch offer</span>}
                </div>
                <p className={`mt-1 text-base ${feat ? "text-v-200" : "text-v-800"}`}>{p.for}</p>
                <p className="mt-6 flex flex-wrap items-baseline gap-x-3">
                  {p.from && <span className={`text-lg ${feat ? "text-v-200" : "text-v-800"}`}>from</span>}
                  <span className="font-display text-6xl font-extrabold tracking-tight">{inr(p.price)}</span>
                  {p.was && (
                    <s className={`text-xl ${feat ? "text-v-300" : "text-v-600"}`}>
                      <span className="sr-only">was </span>
                      {inr(p.was)}
                    </s>
                  )}
                </p>
                <ul className="mt-7 grid flex-1 grid-cols-2 gap-3">
                  {p.includes.map((it) => (
                    <li key={it} className={`flex flex-col gap-2 rounded-2xl p-3 text-[0.95rem] leading-snug ${feat ? "bg-white/10" : "bg-v-50"}`}>
                      <Ico name={iconFor(it)} className={`size-6 ${feat ? "text-v-200" : "text-v-700"}`} />
                      {it}
                    </li>
                  ))}
                </ul>
                <WhatsAppButton href={whatsappHref(msg)} className="mt-8 w-full">
                  Choose {p.name}
                </WhatsAppButton>
              </article>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}

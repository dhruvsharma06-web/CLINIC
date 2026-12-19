import { site } from "@/content/site";
import { Section } from "@/components/ui/Section";
import { T } from "@/components/ui/Ph";
import { Reveal } from "@demos/ui/Reveal";
import { Ico } from "./parts/Icons";

const ICONS: Record<string, string> = { cart: "chat", qr: "qr", booking: "calendar", payments: "card", language: "globe", logo: "pen", photos: "camera" };

export function AddOns() {
  return (
    <Section id="addons" className="relative isolate" title="Add what you need" lead="Extras on top of any package, plus care after launch.">
      <div aria-hidden className="pointer-events-none absolute right-8 top-48 -z-10 h-72 w-2/3 rounded-full bg-v-400/30 blur-3xl" />
      <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {site.addOns.map((a, i) => (
          <Reveal as="li" key={a.id} delay={i * 0.05}>
            <div className="flex h-full min-h-44 flex-col justify-between gap-4 glass rounded-[2rem] p-5">
              <span className="grid size-12 place-items-center rounded-2xl bg-v-100 text-v-700">
                <Ico name={ICONS[a.id] ?? "star"} />
              </span>
              <div>
                <p className="text-lg font-semibold leading-tight">{a.name}</p>
                <p className="mt-1 text-base text-v-800"><T v={a.price} /></p>
              </div>
            </div>
          </Reveal>
        ))}
      </ul>
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {site.maintenance.map((m, i) => (
          <Reveal key={m.id} delay={i * 0.08}>
            <article className={`flex h-full items-start gap-5 rounded-[2rem] p-7 ${i ? "glass-dark bg-linear-to-b! from-v-950/75 to-v-900/65 text-white" : "glass text-v-950"}`}>
              <span className={`grid size-14 shrink-0 place-items-center rounded-2xl ${i ? "bg-white/10 text-v-200" : "bg-v-100 text-v-700"}`}>
                <Ico name={i ? "rocket" : "wrench"} className="size-7" />
              </span>
              <div>
                <h3 className="text-2xl">{m.name}</h3>
                <p className={`mt-1 text-base ${i ? "text-v-200" : "text-v-800"}`}>{m.what}</p>
                <p className="mt-3 text-xl font-bold"><T v={m.price} /></p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

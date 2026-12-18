import { site } from "@/content/site";
import { Section } from "@/components/ui/Section";
import { extAttrs } from "@/lib/links";
import { Reveal } from "@demos/ui/Reveal";

function Browser({ n }: { n: number }) {
  const tones = ["bg-v-300", "bg-v-500", "bg-v-700"];
  return (
    <div className="overflow-hidden rounded-2xl bg-v-50 ring-1 ring-v-200" aria-hidden>
      <div className="flex items-center gap-1.5 bg-v-100 px-3 py-2">
        <i className="size-2.5 rounded-full bg-v-300" /><i className="size-2.5 rounded-full bg-v-300" /><i className="size-2.5 rounded-full bg-v-300" />
        <span className="ml-2 h-3.5 flex-1 rounded-full bg-white" />
      </div>
      <div className="grid gap-2 p-3">
        <div className={`h-20 rounded-xl ${tones[n % 3]}`} />
        <div className="grid grid-cols-3 gap-2"><i className="h-10 rounded-lg bg-v-200" /><i className="h-10 rounded-lg bg-v-100" /><i className="h-10 rounded-lg bg-v-200" /></div>
        <i className="h-2.5 w-2/3 rounded-full bg-v-200" />
      </div>
    </div>
  );
}

export function MyWork() {
  return (
    <Section id="work" title="My work" lead="Live sites I have built. Open them.">
      <div className="grid gap-6 md:grid-cols-3">
        {site.work.map((w, i) => (
          <Reveal key={w.name} delay={i * 0.08} className="h-full">
            <a href={w.href} {...extAttrs(w.href)} className="group flex h-full flex-col gap-5 rounded-[2rem] bg-white p-5 shadow-card ring-1 ring-v-100 transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-v-700">
              <Browser n={i} />
              <div className="px-1 pb-1">
                <h3 className="text-2xl">{w.name}</h3>
                <p className="mt-1 text-base text-v-800">{w.what}</p>
                <p className="mt-3 inline-flex min-h-11 items-center font-semibold text-v-700 underline decoration-2 underline-offset-4">Open live site<span className="sr-only"> (new tab)</span></p>
              </div>
            </a>
          </Reveal>
        ))}
      </div>
      <p className="mt-6 text-base text-v-800">Client testimonials appear here as they come in.</p>
    </Section>
  );
}

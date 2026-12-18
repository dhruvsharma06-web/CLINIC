import { gym } from "@/content/gym";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@demos/ui/Reveal";
import { Portrait } from "./g1/Portrait";

export function Trainers() {
  return (
    <Section id="trainers" title={<>Your <span className="outline-text">coaches</span></>}>
      <div className="-mx-4 overflow-x-auto px-4 pb-4 sm:-mx-8 sm:px-8 lg:mx-0 lg:overflow-visible lg:px-0 lg:pb-0">
        <ul className="flex snap-x snap-mandatory gap-4 lg:grid lg:grid-cols-4 lg:gap-5">
          {gym.trainers.map((t, i) => (
            <li key={t.id} className="w-[78%] max-w-[320px] shrink-0 snap-start sm:w-[44%] lg:w-auto lg:max-w-none">
              <Reveal delay={i * 0.07} className="h-full">
                <article className="card trainer group flex h-full flex-col overflow-hidden">
                  <div className="trainer-art aspect-[6/7] w-full">
                    <Portrait initials={t.initials} seed={i} />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="trainer-name text-4xl">{t.name}</h3>
                    <p className="mt-1 text-em-200">{t.role}</p>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {t.focus.map((f) => (
                        <li key={f} className="rounded-full bg-em-900 px-3 py-1 text-sm font-semibold text-em-100 ring-1 ring-em-700">{f}</li>
                      ))}
                    </ul>
                    <p className="mt-auto flex items-baseline gap-2 pt-6">
                      <span className="font-display text-6xl font-black leading-none text-em-400">{t.years}</span>
                      <span className="text-em-200">years coaching</span>
                    </p>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
      <style>{`
        .portrait-bg { fill: var(--e-900); transition: fill .4s; }
        .portrait-sun { fill: var(--e-600); opacity: .7; transition: fill .4s; }
        .portrait-hill { fill: var(--e-800); transition: fill .4s; }
        .portrait-body { fill: var(--e-950); stroke: var(--e-400); stroke-width: 2; transition: stroke .4s; }
        .portrait-init { font-family: var(--font-display); font-weight: 900; font-size: 44px; fill: var(--e-50); letter-spacing: .04em; }
        .trainer:hover .portrait-bg, .trainer:focus-within .portrait-bg { fill: var(--e-700); }
        .trainer:hover .portrait-sun, .trainer:focus-within .portrait-sun { fill: var(--e-300); }
        .trainer:hover .portrait-hill, .trainer:focus-within .portrait-hill { fill: var(--e-600); }
        .trainer:hover .portrait-body { stroke: var(--e-200); }
        .trainer-name { color: var(--e-50); -webkit-text-stroke: 0 transparent; transition: color .3s, -webkit-text-stroke-color .3s; }
        @media (hover: hover) {
          .trainer-name { color: transparent; -webkit-text-stroke: 1.5px var(--e-300); }
          .trainer:hover .trainer-name { color: var(--e-50); }
        }
        @media (prefers-reduced-motion: reduce) { .portrait-bg, .portrait-sun, .portrait-hill, .portrait-body, .trainer-name { transition: none; } }
      `}</style>
    </Section>
  );
}

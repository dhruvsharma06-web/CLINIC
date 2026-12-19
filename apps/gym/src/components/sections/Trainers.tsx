import { gym } from "@/content/gym";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@demos/ui/Reveal";

export function Trainers() {
  return (
    <Section id="trainers" title={<>Your <span className="outline-text">coaches</span></>}>
      <div className="-mx-4 overflow-x-auto px-4 pb-4 sm:-mx-8 sm:px-8 lg:mx-0 lg:overflow-visible lg:px-0 lg:pb-0">
        <ul className="flex snap-x snap-mandatory gap-4 lg:grid lg:grid-cols-4 lg:gap-5">
          {gym.trainers.map((t, i) => (
            <li key={t.id} className="w-[78%] max-w-[320px] shrink-0 snap-start sm:w-[44%] lg:w-auto lg:max-w-none">
              <Reveal delay={i * 0.07} className="h-full">
                <article className="card trainer group flex h-full flex-col overflow-hidden">
                  <div className="trainer-art relative aspect-[6/7] w-full overflow-hidden bg-em-900">
                    <img src={t.photo} width={600} height={700} alt={`${t.name}, ${t.role.toLowerCase()} (demo photo)`} loading="lazy" decoding="async" className="trainer-img size-full object-cover" />
                    <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-em-950 via-transparent to-transparent" />
                    <span aria-hidden className="absolute right-4 top-4 font-display text-2xl font-black text-em-50/80">{t.initials}</span>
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
        .trainer-img { filter: grayscale(.55) contrast(1.05); transform: scale(1.02); transition: filter .6s, transform .9s cubic-bezier(.23,1,.32,1); }
        .trainer:hover .trainer-img, .trainer:focus-within .trainer-img { filter: grayscale(0) contrast(1.08); transform: scale(1.07); }
        .trainer-name { color: var(--e-50); -webkit-text-stroke: 0 transparent; transition: color .3s, -webkit-text-stroke-color .3s; }
        @media (hover: hover) {
          .trainer-name { color: transparent; -webkit-text-stroke: 1.5px var(--e-300); }
          .trainer:hover .trainer-name { color: var(--e-50); }
        }
        @media (prefers-reduced-motion: reduce) { .trainer-img, .trainer-name { transition: none; } }
      `}</style>
    </Section>
  );
}

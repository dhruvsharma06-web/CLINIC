import Image from "next/image";
import { site, isPlaceholder } from "@/content/site";
import { Section } from "@/components/ui/Section";
import { PhoneFrame } from "@demos/ui/PhoneFrame";
import { InView } from "./parts/InView";
import { Tilt } from "./parts/Tilt";

/** One card per business type. The phone screen scrolls through the real demo on hover (or when in view on touch). */
export function DemoGallery() {
  return (
    <Section id="demos" title="Demos you can open" lead="Five working sites, five kinds of business. Open one on your phone.">
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {site.demos.map((d) => {
          const live = d.href && !isPlaceholder(d.href);
          return (
            <li key={d.id}>
              <Tilt className="h-full rounded-[2rem]">
              <InView className="demo-card group flex h-full flex-col rounded-[2rem] bg-white p-5 shadow-card ring-1 ring-v-950/5">
                <div className="relative grid place-items-center overflow-hidden rounded-[1.5rem] bg-v-100 px-6 pb-0 pt-8">
                  <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-v-200/70 to-transparent" />
                  <PhoneFrame className="relative w-[58%] max-w-[13.5rem] translate-y-6 transition-transform duration-500 ease-[cubic-bezier(.23,1,.32,1)] group-hover:translate-y-2" label={`${d.type} demo preview`}>
                    {d.shot ? (
                      <div className="absolute inset-0">
                        <Image src={d.shot} alt="" width={390} height={2600} sizes="216px" className="demo-scroll w-full" />
                      </div>
                    ) : (
                      <ComingSoon type={d.type} />
                    )}
                  </PhoneFrame>
                </div>
                <div className="mt-5 flex flex-1 flex-col">
                  <p className="font-semibold text-v-600">{d.type}</p>
                  <h3 className="mt-1 text-3xl">{d.name}</h3>
                  <p className="mt-2 text-v-800">{d.note}</p>
                  <div className="mt-auto pt-5">
                    {live ? (
                      <a href={d.href!} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center rounded-full bg-v-950 px-6 font-semibold text-white transition-colors hover:bg-v-800">
                        Open demo<span className="sr-only">: {d.type}</span>
                      </a>
                    ) : d.href ? (
                      <span className="ph">Add the live demo link</span>
                    ) : (
                      <span className="inline-flex min-h-12 items-center rounded-full px-6 font-semibold text-v-600 ring-1 ring-v-300">Coming soon</span>
                    )}
                  </div>
                </div>
              </InView>
              </Tilt>
            </li>
          );
        })}
      </ul>
      <style>{`
        .demo-scroll { transform: translateY(0); }
        @media (prefers-reduced-motion: no-preference) {
          .demo-scroll { transition: transform 6s cubic-bezier(.45,0,.2,1); }
          .demo-card:hover .demo-scroll, .demo-card:focus-within .demo-scroll { transform: translateY(calc(-100% + 30rem)); }
          @media (hover: none) { .demo-card.in .demo-scroll { transform: translateY(calc(-100% + 30rem)); transition-duration: 9s; } }
        }
      `}</style>
    </Section>
  );
}

function ComingSoon({ type }: { type: string }) {
  return (
    <div className="absolute inset-0 flex flex-col gap-2 bg-v-50 p-3 pt-9" aria-hidden>
      <div className="h-24 rounded-2xl bg-gradient-to-br from-v-300 to-v-500" />
      <div className="h-3 w-3/4 rounded-full bg-v-200" />
      <div className="h-3 w-1/2 rounded-full bg-v-200" />
      <div className="grid grid-cols-2 gap-2">
        <div className="h-16 rounded-xl bg-v-100" />
        <div className="h-16 rounded-xl bg-v-100" />
      </div>
      <div className="mt-auto rounded-full bg-v-950 py-2 text-center text-[10px] font-semibold text-white">{type}</div>
    </div>
  );
}

import Link from "next/link";
import { signatures, rupees, items } from "@/content/menu";
import { restaurant } from "@/content/restaurant";
import { VegMark } from "@/components/ui/Marks";
import { SampleTag, Arrow } from "@/components/ui/Buttons";
import { Reveal } from "@demos/ui/Reveal";

/** Home teaser for the full menu page: three signature dishes and one big link. */
export function MenuTeaser() {
  const picks = signatures.slice(0, 3);
  return (
    <section id="menu-teaser" aria-labelledby="menu-teaser-h" className="px-4 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
          <h2 id="menu-teaser-h" className="text-[clamp(3rem,8vw,6.25rem)]">
            The <span className="italic text-wine-300">menu</span>
          </h2>
          {restaurant.demo && <SampleTag>Sample prices</SampleTag>}
        </div>
        <ul className="mt-12 grid gap-4 md:grid-cols-3 lg:gap-5">
          {picks.map((d, i) => (
            <li key={d.id}>
              <Reveal delay={0.08 * i} className="h-full">
                <article className="card flex h-full flex-col justify-between gap-6 p-6 sm:p-7">
                  <div>
                    <VegMark veg={d.veg} />
                    <h3 className="mt-4 text-[2.4rem] leading-none">{d.name}</h3>
                    <p className="mt-3 text-lg text-wine-200">{d.line}</p>
                  </div>
                  <span className="tnum font-display text-3xl">{rupees(d.price)}</span>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
        <Link href="/menu/" className="card lift group mt-5 flex min-h-20 items-center justify-between gap-4 p-6 text-xl font-semibold sm:p-8 sm:text-2xl">
          <span>
            See the full menu <span className="text-wine-300">({items.length} dishes)</span>
          </span>
          <Arrow className="size-7 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      </div>
    </section>
  );
}

import { Reveal } from "@demos/ui/Reveal";
import { cafe } from "@/content/cafe";

type PhotoKey = keyof typeof cafe.photos;
const tiles: { key: PhotoKey; caption: string; span: string }[] = [
  { key: "counter", caption: "The counter", span: "col-span-2 row-span-2" },
  { key: "latte", caption: "Rosetta, poured by hand", span: "" },
  { key: "beans", caption: "Roasted weekly", span: "" },
  { key: "regulars", caption: "Regulars", span: "" },
  { key: "terrace", caption: "Evenings outside", span: "" },
  { key: "breakfast", caption: "Slow breakfasts", span: "col-span-2" },
];

export function Gallery() {
  return (
    <section id="gallery" aria-labelledby="gallery-h" className="bg-bean-900 px-5 py-20 text-bean-50 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="gallery-h" className="text-4xl sm:text-5xl">Inside the mohalla</h2>
          {cafe.demo && <p className="rounded-full bg-bean-800 px-4 py-1.5 text-sm font-semibold text-bean-200">Demo photos</p>}
        </div>
        <ul className="mt-10 grid auto-rows-[10.5rem] grid-cols-2 gap-3 sm:auto-rows-[13rem] sm:grid-cols-4 sm:gap-4">
          {tiles.map((t, i) => {
            const p = cafe.photos[t.key];
            return (
              <li key={t.key} className={t.span}>
                <Reveal className="size-full" delay={i * 0.06}>
                  <figure className="group relative size-full overflow-hidden rounded-[1.75rem] bg-bean-800 shadow-block">
                    <img
                      src={p.src}
                      width={p.w}
                      height={p.h}
                      alt={p.alt}
                      loading="lazy"
                      decoding="async"
                      className="size-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(.23,1,.32,1)] group-hover:scale-[1.06]"
                    />
                    <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-4 pb-3 pt-10 font-semibold text-white">
                      {t.caption}
                    </figcaption>
                  </figure>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

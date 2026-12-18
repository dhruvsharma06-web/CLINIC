import { Reveal } from "@demos/ui/Reveal";
import { cafe } from "@/content/cafe";
import { extAttrs } from "@/lib/links";

export function OrderElsewhere() {
  const d = cafe.delivery;
  return (
    <section id="elsewhere" aria-labelledby="else-h" className="bg-bean-950 px-5 py-20 text-bean-50 sm:py-28">
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-2">
        <div>
          <h2 id="else-h" className="text-4xl sm:text-5xl">Also on your apps</h2>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            <a href={cafe.social.zomato} {...extAttrs(cafe.social.zomato)} className="flex min-h-20 items-center justify-center rounded-[1.75rem] bg-bean-50 px-6 text-xl font-bold text-bean-950 shadow-block transition-transform duration-200 hover:-rotate-1 active:scale-[.97]">
              Order on Zomato
            </a>
            <a href={cafe.social.swiggy} {...extAttrs(cafe.social.swiggy)} className="flex min-h-20 items-center justify-center rounded-[1.75rem] bg-bean-400 px-6 text-xl font-bold text-bean-950 shadow-block transition-transform duration-200 hover:rotate-1 active:scale-[.97]">
              Order on Swiggy
            </a>
          </div>
        </div>
        <Reveal className="rounded-[1.75rem] bg-bean-800 p-6 shadow-block">
          <p className="text-lg font-semibold">We deliver to</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {d.areas.map((a) => (
              <li key={a} className="rounded-full bg-bean-50 px-4 py-2 font-semibold text-bean-950">{a}</li>
            ))}
          </ul>
          <dl className="mt-6 grid grid-cols-2 gap-3">
            <div className="rounded-[1.25rem] bg-bean-950 p-4">
              <dd className="font-display text-5xl leading-none">₹{d.minimum}</dd>
              <dt className="mt-2 text-base text-bean-300">minimum order</dt>
            </div>
            <div className="rounded-[1.25rem] bg-bean-950 p-4">
              <dd className="font-display text-5xl leading-none">₹{d.charge}</dd>
              <dt className="mt-2 text-base text-bean-300">delivery charge</dt>
            </div>
          </dl>
        </Reveal>
      </div>
    </section>
  );
}

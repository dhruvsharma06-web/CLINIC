"use client";
import { useEffect, useRef, useState } from "react";
import { menu, items, rupees, type CategoryId } from "@/content/menu";
import { restaurant } from "@/content/restaurant";
import { VegMark, Spice } from "@/components/ui/Marks";
import { SampleTag } from "@/components/ui/Buttons";
import { AddButton } from "@/components/cart/AddButton";
import { useTable, clearTable } from "@/lib/table";
import { Reveal } from "@demos/ui/Reveal";

/** Full menu from menu.json: sticky category tabs, veg-only filter, add to the WhatsApp order. */
export function MenuSection() {
  const [vegOnly, setVegOnly] = useState(false);
  const [active, setActive] = useState<CategoryId>(menu.categories[0].id);
  const tabs = useRef<HTMLDivElement>(null);
  const table = useTable();

  // Highlight the category in view.
  useEffect(() => {
    const els = menu.categories.map((c) => document.getElementById(`menu-${c.id}`)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (es) => {
        const hit = es.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (hit) setActive(hit.target.id.replace("menu-", "") as CategoryId);
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);

  // Keep the active tab visible in the scrolling tab row (mobile).
  useEffect(() => {
    const b = tabs.current?.querySelector<HTMLElement>(`[data-tab="${active}"]`);
    const row = tabs.current;
    if (b && row) row.scrollTo({ left: b.offsetLeft - 16, behavior: "smooth" });
  }, [active]);

  const shown = (cat: CategoryId) => items.filter((i) => i.cat === cat && (!vegOnly || i.veg));

  return (
    <section id="menu" aria-labelledby="menu-h" className="scroll-mt-16 px-4 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
          <div>
            <h2 id="menu-h" className="text-[clamp(3rem,8vw,6.25rem)]">
              The <span className="italic text-wine-300">menu</span>
            </h2>
            <p className="mt-5 max-w-xl text-lg text-wine-200 sm:text-xl">Add dishes as you browse. Your order goes to us on WhatsApp, for delivery, pickup or your table.</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {table && (
              <span className="inline-flex min-h-11 items-center gap-2 rounded-full bg-wine-50 pl-4 pr-1 font-semibold text-wine-950">
                Ordering for Table {table}
                <button type="button" onClick={clearTable} className="grid size-9 place-items-center rounded-full hover:bg-wine-950/10" aria-label="Not at a table? Clear table number">
                  ×
                </button>
              </span>
            )}
            {restaurant.demo && <SampleTag>Sample prices</SampleTag>}
          </div>
        </div>

        {/* Sticky tabs + veg filter */}
        <div className="sticky top-[4.6rem] z-30 -mx-4 mt-10 bg-wine-950/88 px-4 py-3 backdrop-blur-md sm:-mx-8 sm:px-8">
          <div className="flex items-center gap-3">
            <div ref={tabs} className="no-bar relative flex min-w-0 flex-1 gap-1.5 overflow-x-auto pr-6 [mask-image:linear-gradient(to_right,#000_calc(100%-2.5rem),transparent)] lg:pr-0 lg:[mask-image:none]" role="list" aria-label="Menu categories">
              {menu.categories.map((c) => (
                <a
                  key={c.id}
                  role="listitem"
                  data-tab={c.id}
                  href={`#menu-${c.id}`}
                  aria-current={active === c.id ? "true" : undefined}
                  className={`press inline-flex min-h-11 shrink-0 items-center rounded-full px-4 text-[0.95rem] font-semibold transition-colors ${active === c.id ? "bg-wine-50 text-wine-950" : "text-wine-200 hover:bg-wine-900 hover:text-wine-50"}`}
                >
                  {c.label}
                </a>
              ))}
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={vegOnly}
              onClick={() => setVegOnly((x) => !x)}
              className="press inline-flex min-h-11 shrink-0 items-center gap-2.5 rounded-full bg-wine-900 py-1 pl-3 pr-4 font-semibold ring-1 ring-wine-800"
            >
              <span className={`relative h-6 w-10 rounded-full transition-colors duration-200 ${vegOnly ? "bg-[#178a3e]" : "bg-wine-700"}`} aria-hidden>
                <span className={`absolute left-0 top-1 size-4 rounded-full bg-white transition-transform duration-200 ${vegOnly ? "translate-x-5" : "translate-x-1"}`} />
              </span>
              <span className="hidden sm:inline">Veg only</span>
              <span className="sm:hidden">Veg</span>
            </button>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-14">
          {menu.categories.map((c) => {
            const list = shown(c.id);
            return (
              <div key={c.id} id={`menu-${c.id}`} className="scroll-mt-40">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-[clamp(2.2rem,4.5vw,3.4rem)]">{c.label}</h3>
                  <span className="tnum text-wine-300">{list.length} dishes</span>
                </div>
                {list.length === 0 ? (
                  <p className="card mt-5 p-6 text-lg text-wine-200">No vegetarian dishes in this section. Switch off Veg only to see them.</p>
                ) : (
                  <ul className="mt-5 grid gap-3 md:grid-cols-2">
                    {list.map((d, i) => (
                      <li key={d.id}>
                        <Reveal delay={(i % 2) * 0.06} className="h-full">
                          <article className="card lift flex h-full flex-col gap-4 p-5 sm:p-6">
                            <div className="flex items-start gap-3">
                              <VegMark veg={d.veg} className="mt-2 size-4" />
                              <div className="min-w-0 flex-1">
                                <h4 className="font-display text-[1.75rem] font-medium leading-[1.05]">{d.name}</h4>
                                <p className="mt-1.5 text-wine-200">{d.line}</p>
                              </div>
                              <span className="tnum shrink-0 font-display text-[1.75rem] leading-[1.05]">{rupees(d.price)}</span>
                            </div>
                            <div className="mt-auto flex items-center justify-between gap-3 pl-7">
                              <div className="flex flex-wrap items-center gap-2.5 text-sm text-wine-300">
                                <Spice level={d.spice} />
                                {d.chefPick && <span className="rounded-full bg-wine-800 px-2.5 py-0.5 font-semibold text-wine-100">Chef&apos;s pick</span>}
                                {d.signature && <span className="rounded-full px-2.5 py-0.5 font-semibold text-wine-200 ring-1 ring-wine-700">Signature</span>}
                              </div>
                              <AddButton id={d.id} name={d.name} />
                            </div>
                          </article>
                        </Reveal>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </div>
        <p className="mt-10 text-wine-300">
          Delivery within {restaurant.delivery.radiusKm} km · minimum {rupees(restaurant.delivery.minimum)} · free above {rupees(restaurant.delivery.freeAbove)}. Tell us about allergies in the order notes.
        </p>
      </div>
    </section>
  );
}

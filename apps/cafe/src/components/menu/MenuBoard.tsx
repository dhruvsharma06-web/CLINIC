"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useReducedMotion } from "@demos/ui/motion";
import { menu, items, rupees, type CategoryId } from "@/content/menu";
import { FoodArt } from "@/components/art/FoodArt";
import { AddButton } from "@/components/cart/AddButton";

export function MenuBoard({ compact = false }: { compact?: boolean }) {
  const [cat, setCat] = useState<CategoryId>(menu.categories[0].id);
  const reduce = useReducedMotion();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const list = items.filter((i) => i.cat === cat);

  const onKey = (e: React.KeyboardEvent, idx: number) => {
    const n = menu.categories.length;
    let next = idx;
    if (e.key === "ArrowRight") next = (idx + 1) % n;
    else if (e.key === "ArrowLeft") next = (idx - 1 + n) % n;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = n - 1;
    else return;
    e.preventDefault();
    setCat(menu.categories[next].id);
    tabs.current[next]?.focus();
  };

  return (
    <div>
      <div role="tablist" aria-label="Menu categories" className="flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none]">
        {menu.categories.map((c, idx) => {
          const on = c.id === cat;
          return (
            <button
              key={c.id}
              ref={(el) => {
                tabs.current[idx] = el;
              }}
              role="tab"
              id={`tab-${c.id}`}
              aria-selected={on}
              aria-controls="menu-panel"
              tabIndex={on ? 0 : -1}
              onClick={() => setCat(c.id)}
              onKeyDown={(e) => onKey(e, idx)}
              className={`min-h-11 shrink-0 rounded-full px-5 text-base font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bean-950 ${
                on ? "bg-bean-950 text-bean-50" : "bg-bean-50 text-bean-950 hover:bg-white"
              }`}
            >
              {c.label}
            </button>
          );
        })}
      </div>

      <div id="menu-panel" role="tabpanel" aria-labelledby={`tab-${cat}`} tabIndex={0} className="mt-5 focus-visible:outline-2 focus-visible:outline-bean-950">
        <AnimatePresence mode="wait" initial={false}>
          <motion.ul
            key={cat}
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0, y: -8, transition: { duration: 0.12 } }}
            transition={{ duration: reduce ? 0 : 0.28, ease: [0.23, 1, 0.32, 1] }}
            className={compact ? "grid grid-cols-[minmax(0,1fr)] gap-3" : "grid grid-cols-[minmax(0,1fr)] gap-4 sm:grid-cols-2"}
          >
            {list.map((i) => (
              <li
                key={i.id}
                className={`flex items-center gap-4 rounded-[1.75rem] bg-bean-50 text-bean-950 shadow-block ${compact ? "p-3" : "p-4"}`}
              >
                <FoodArt art={i.art} className={`shrink-0 rounded-2xl bg-bean-200 ${compact ? "size-14" : "size-20"}`} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className={i.veg ? "veg-mark" : "veg-mark nonveg"} aria-hidden />
                    <span className="sr-only">{i.veg ? "Veg" : "Non-veg"}</span>
                    <h3 className="font-display text-lg leading-tight">{i.name}</h3>
                  </div>
                  {!compact && <p className="mt-1 text-base text-bean-800">{i.line}</p>}
                  <p className="mt-1 font-semibold tabular-nums">{rupees(i.price)}</p>
                </div>
                <AddButton id={i.id} name={i.name} />
              </li>
            ))}
          </motion.ul>
        </AnimatePresence>
      </div>
    </div>
  );
}

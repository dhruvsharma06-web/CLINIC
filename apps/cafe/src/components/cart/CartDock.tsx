"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { cart, cartCount, cartLines, cartTotal, orderMessage, useCart } from "@/lib/cart";
import { useTable } from "@/lib/table";
import { whatsappHref } from "@/lib/links";
import { rupees } from "@/content/menu";
import { cafe } from "@/content/cafe";
import { useReducedMotion, EASE_OUT } from "@demos/ui/motion";
import { lockScroll } from "@demos/ui/SmoothScroll";
import { WaIcon } from "@/components/ui/Buttons";

/**
 * Floating WhatsApp cart (brief Part 3, steps 3–5): count bubble that bounces on every add,
 * a drawer to review items, name + address (or the QR table number) + notes,
 * then "Send order on WhatsApp" with the whole order and total written out.
 */
export function CartDock() {
  const lines = useCart();
  const table = useTable();
  const reduced = useReducedMotion();
  const count = cartCount(lines);
  const [open, setOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [name, setName] = useState("");
  const [place, setPlace] = useState("");
  const [notes, setNotes] = useState("");
  const fab = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const bubble = useRef<HTMLSpanElement>(null);

  // Bounce the bubble on every add.
  useEffect(
    () =>
      cart.onAdd(() => {
        const b = bubble.current;
        if (!b) return;
        b.classList.remove("bump");
        void b.offsetWidth;
        b.classList.add("bump");
      }),
    [],
  );

  // Escape closes; focus moves into the drawer and back to the button.
  useEffect(() => {
    if (!open) return;
    lockScroll(true);
    const prev = document.activeElement as HTMLElement | null;
    const fallback = fab.current;
    panel.current?.querySelector<HTMLElement>("button, input, textarea, a")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key === "Tab" && panel.current) {
        const f = panel.current.querySelectorAll<HTMLElement>("button, input, textarea, a[href]");
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      lockScroll(false);
      (prev ?? fallback)?.focus();
    };
  }, [open]);

  const list = cartLines(lines);
  const total = cartTotal(lines);
  const message = orderMessage(lines, { name, place, notes, table });
  const href = whatsappHref(message);
  const t = reduced ? { duration: 0 } : { duration: 0.45, ease: EASE_OUT };

  return (
    <>
      <AnimatePresence>
        {count > 0 && (
          <motion.button
            ref={fab}
            key="fab"
            type="button"
            onClick={() => {
              setSent(false);
              setOpen(true);
            }}
            initial={reduced ? false : { scale: 0.4, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={reduced ? undefined : { scale: 0.4, opacity: 0 }}
            transition={t}
            aria-haspopup="dialog"
            aria-label={`Your order: ${count} item${count === 1 ? "" : "s"}, ${rupees(total)}. Open cart`}
            className="fixed bottom-[5.75rem] right-4 z-[60] flex min-h-14 items-center gap-3 rounded-full bg-bean-950 py-2 pl-3 pr-5 text-bean-50 shadow-[0_18px_40px_-14px_rgba(28,15,8,.8)] ring-2 ring-bean-300/40 md:bottom-6 md:right-6"
          >
            <span ref={bubble} className="grid size-10 place-items-center rounded-full bg-accent text-lg font-bold tabular-nums text-white">
              {count}
            </span>
            <span className="text-left leading-tight">
              <span className="block text-sm text-bean-300">Your order</span>
              <span className="block font-semibold tabular-nums">{rupees(total)}</span>
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <div className="fixed inset-0 z-[90]" key="drawer">
            <motion.div
              className="absolute inset-0 bg-bean-950/60 backdrop-blur-[2px]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={t}
              onClick={() => setOpen(false)}
              aria-hidden
            />
            <motion.div
              ref={panel}
              role="dialog"
              aria-modal="true"
              aria-labelledby="cart-title"
              data-lenis-prevent
              initial={reduced ? false : { x: "100%" }}
              animate={{ x: 0 }}
              exit={reduced ? undefined : { x: "100%" }}
              transition={t}
              className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col overflow-y-auto bg-bean-100 text-bean-950 shadow-2xl sm:rounded-l-[2rem]"
            >
              <div className="flex items-center justify-between gap-4 px-5 pb-3 pt-5 sm:px-7">
                <h2 id="cart-title" className="text-4xl">
                  Your order
                </h2>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="grid size-11 place-items-center rounded-full bg-bean-950/5 text-2xl hover:bg-bean-950/10"
                  aria-label="Close cart"
                >
                  ×
                </button>
              </div>

              {sent ? (
                <div className="flex flex-1 flex-col items-center justify-center gap-4 px-7 text-center">
                  <div className="grid size-20 place-items-center rounded-full bg-bean-950 text-bean-50" aria-hidden>
                    <svg viewBox="0 0 24 24" className="size-9" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12.5 10 17 19 7" />
                    </svg>
                  </div>
                  <p className="display text-3xl" role="status">
                    Order sent
                  </p>
                  <p className="text-lg text-bean-700">{cafe.name} will confirm on WhatsApp.</p>
                  <div className="mt-2 flex flex-wrap justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        cart.clear();
                        setOpen(false);
                      }}
                      className="min-h-12 rounded-full bg-bean-950 px-6 font-semibold text-bean-50"
                    >
                      Clear cart
                    </button>
                    <button type="button" onClick={() => setSent(false)} className="min-h-12 rounded-full px-6 font-semibold ring-1 ring-bean-950/20">
                      Back to order
                    </button>
                  </div>
                </div>
              ) : count === 0 ? (
                <div className="flex flex-1 flex-col items-center justify-center gap-3 px-7 text-center">
                  <p className="display text-3xl">Nothing here yet</p>
                  <p className="text-lg text-bean-700">Add a coffee from the menu to start an order.</p>
                  <Link href="/#menu" onClick={() => setOpen(false)} className="mt-2 inline-flex min-h-12 items-center rounded-full bg-bean-950 px-6 font-semibold text-bean-50">
                    See menu
                  </Link>
                </div>
              ) : (
                <>
                  <ul className="flex flex-col gap-2 px-5 sm:px-7">
                    {list.map((l) => (
                      <li key={l.id} className="flex items-center gap-3 rounded-2xl bg-bean-50 p-3 shadow-[0_1px_0_rgba(28,15,8,.06)]">
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-semibold">{l.name}</p>
                          <p className="text-sm text-bean-700 tabular-nums">
                            {rupees(l.price)} × {l.qty}
                          </p>
                        </div>
                        <div className="flex items-center rounded-full bg-bean-950 text-bean-50" role="group" aria-label={`${l.name} quantity`}>
                          <button type="button" onClick={() => cart.set(l.id, l.qty - 1)} className="grid size-11 place-items-center text-xl" aria-label={`Remove one ${l.name}`}>
                            −
                          </button>
                          <span className="min-w-5 text-center font-semibold tabular-nums">{l.qty}</span>
                          <button type="button" onClick={() => cart.add(l.id)} className="grid size-11 place-items-center text-xl" aria-label={`Add one more ${l.name}`}>
                            +
                          </button>
                        </div>
                        <p className="w-16 text-right font-semibold tabular-nums">{rupees(l.total)}</p>
                      </li>
                    ))}
                  </ul>

                  <div className="mx-5 mt-4 flex items-baseline justify-between rounded-2xl bg-bean-950 px-5 py-4 text-bean-50 sm:mx-7">
                    <span className="text-lg">Total</span>
                    <span className="display text-4xl tabular-nums">{rupees(total)}</span>
                  </div>

                  <form
                    className="mt-5 flex flex-col gap-3 px-5 pb-6 sm:px-7"
                    onSubmit={(e) => e.preventDefault()}
                  >
                    <label className="flex flex-col gap-1.5 font-semibold">
                      Your name
                      <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" maxLength={60} className="min-h-12 rounded-xl bg-white px-4 text-base font-normal ring-1 ring-bean-950/15 focus:outline-none focus:ring-2 focus:ring-accent" />
                    </label>
                    {table ? (
                      <p className="flex min-h-12 items-center gap-2 rounded-xl bg-bean-300 px-4 font-semibold">
                        <span aria-hidden>🪑</span> Table {table}: we&apos;ll bring it over
                      </p>
                    ) : (
                      <label className="flex flex-col gap-1.5 font-semibold">
                        Delivery address or table number
                        <textarea value={place} onChange={(e) => setPlace(e.target.value)} rows={2} maxLength={200} autoComplete="street-address" className="rounded-xl bg-white px-4 py-3 text-base font-normal ring-1 ring-bean-950/15 focus:outline-none focus:ring-2 focus:ring-accent" />
                      </label>
                    )}
                    <label className="flex flex-col gap-1.5 font-semibold">
                      Notes <span className="sr-only">(optional)</span>
                      <input value={notes} onChange={(e) => setNotes(e.target.value)} maxLength={120} placeholder="Less sugar, oat milk…" className="min-h-12 rounded-xl bg-white px-4 text-base font-normal ring-1 ring-bean-950/15 placeholder:text-bean-500 focus:outline-none focus:ring-2 focus:ring-accent" />
                    </label>
                    <p className="text-sm text-bean-700">
                      Delivery over {rupees(cafe.delivery.minimum)} · {rupees(cafe.delivery.charge)} charge · pay on delivery or at the counter
                    </p>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setSent(true)}
                      aria-disabled={count === 0}
                      className="mt-1 inline-flex min-h-14 items-center justify-center gap-2.5 rounded-full bg-accent px-7 text-[1.05rem] font-semibold text-white shadow-[0_14px_30px_-12px_rgba(51,70,255,.8)] transition-colors hover:bg-accent-deep"
                    >
                      <WaIcon className="size-5" />
                      Send order on WhatsApp
                    </a>
                  </form>
                </>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

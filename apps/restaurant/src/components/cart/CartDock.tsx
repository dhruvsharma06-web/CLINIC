"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { cart, cartCount, cartLines, cartTotal, orderMessage, useCart, type OrderMode } from "@/lib/cart";
import { useTable } from "@/lib/table";
import { whatsappHref } from "@/lib/links";
import { rupees } from "@/content/menu";
import { restaurant } from "@/content/restaurant";
import { useReducedMotion, EASE_OUT } from "@demos/ui/motion";
import { lockScroll } from "@demos/ui/SmoothScroll";
import { WaIcon } from "@/components/ui/Buttons";
import { VegMark } from "@/components/ui/Marks";

const DRAWER = [0.32, 0.72, 0, 1] as const;

/**
 * Floating order button + drawer: review dishes, choose delivery / pickup (or the QR table),
 * name, address and notes, then send the whole order with its total on WhatsApp.
 */
export function CartDock() {
  const lines = useCart();
  const table = useTable();
  const reduced = useReducedMotion();
  const count = cartCount(lines);
  const [open, setOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [picked, setPicked] = useState<OrderMode | null>(null);
  const auto: OrderMode = table ? "table" : "delivery";
  const mode: OrderMode = !picked || (picked === "table" && !table) || (picked === "delivery" && table) ? auto : picked;
  const fab = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const bubble = useRef<HTMLSpanElement>(null);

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
  useEffect(
    () =>
      cart.onOpen(() => {
        setSent(false);
        setOpen(true);
      }),
    [],
  );

  // Escape closes; focus moves into the drawer, is trapped there, and returns to the button.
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
  const message = orderMessage(lines, { name, mode, address, notes, table });
  const href = whatsappHref(message);
  const t = reduced ? { duration: 0 } : { duration: 0.5, ease: DRAWER };
  const d = restaurant.delivery;
  const modes: { id: OrderMode; label: string }[] = table
    ? [
        { id: "table", label: `Table ${table}` },
        { id: "pickup", label: "Pickup" },
      ]
    : [
        { id: "delivery", label: "Delivery" },
        { id: "pickup", label: "Pickup" },
      ];
  const input = "min-h-12 rounded-xl bg-wine-950 px-4 text-base font-normal text-wine-50 ring-1 ring-wine-700 placeholder:text-wine-400 focus:outline-none focus:ring-2 focus:ring-wine-200";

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
            initial={reduced ? false : { scale: 0.6, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={reduced ? undefined : { scale: 0.6, opacity: 0 }}
            transition={reduced ? { duration: 0 } : { duration: 0.45, ease: EASE_OUT }}
            aria-haspopup="dialog"
            aria-label={`Your order: ${count} item${count === 1 ? "" : "s"}, ${rupees(total)}. Open order`}
            className="fixed bottom-[5.75rem] right-4 z-[60] flex min-h-14 items-center gap-3 rounded-full bg-wine-50 py-2 pl-2 pr-5 text-wine-950 shadow-[0_18px_50px_-14px_rgba(0,0,0,.9)] sm:bottom-6 sm:right-6"
          >
            <span ref={bubble} className="tnum grid size-10 place-items-center rounded-full bg-wine-700 text-lg font-bold text-wine-50">
              {count}
            </span>
            <span className="text-left leading-tight">
              <span className="block text-sm text-wine-700">Your order</span>
              <span className="tnum block font-bold">{rupees(total)}</span>
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <div className="fixed inset-0 z-[90]" key="drawer">
            <motion.div className="absolute inset-0 bg-black/60 backdrop-blur-[3px]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={t} onClick={() => setOpen(false)} aria-hidden />
            <motion.div
              ref={panel}
              role="dialog"
              aria-modal="true"
              aria-labelledby="cart-title"
              data-lenis-prevent
              initial={reduced ? false : { x: "100%" }}
              animate={{ x: 0 }}
              exit={reduced ? undefined : { x: "100%", transition: { duration: 0.3, ease: DRAWER } }}
              transition={t}
              className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col overflow-y-auto bg-wine-900 text-wine-50 shadow-2xl sm:rounded-l-[2rem]"
            >
              <div className="flex items-center justify-between gap-4 px-5 pb-3 pt-5 sm:px-7">
                <h2 id="cart-title" className="text-[2.6rem]">
                  Your order
                </h2>
                <button type="button" onClick={() => setOpen(false)} className="press grid size-11 place-items-center rounded-full bg-wine-50/10 text-2xl hover:bg-wine-50/20" aria-label="Close order">
                  ×
                </button>
              </div>

              {sent ? (
                <div className="flex flex-1 flex-col items-center justify-center gap-4 px-7 text-center">
                  <div className="grid size-20 place-items-center rounded-full bg-wine-50 text-wine-950" aria-hidden>
                    <svg viewBox="0 0 24 24" className="size-9" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12.5 10 17 19 7" />
                    </svg>
                  </div>
                  <p className="display text-4xl" role="status">
                    Order sent
                  </p>
                  <p className="text-lg text-wine-200">{restaurant.name} will confirm on WhatsApp.</p>
                  <div className="mt-2 flex flex-wrap justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        cart.clear();
                        setOpen(false);
                      }}
                      className="press min-h-12 rounded-full bg-wine-50 px-6 font-semibold text-wine-950"
                    >
                      Clear order
                    </button>
                    <button type="button" onClick={() => setSent(false)} className="press min-h-12 rounded-full px-6 font-semibold ring-1 ring-wine-50/30">
                      Back to order
                    </button>
                  </div>
                </div>
              ) : count === 0 ? (
                <div className="flex flex-1 flex-col items-center justify-center gap-3 px-7 text-center">
                  <p className="display text-4xl">Nothing here yet</p>
                  <p className="text-lg text-wine-200">Add a dish from the menu to start an order.</p>
                  <a href="/menu/" onClick={() => setOpen(false)} className="press mt-2 inline-flex min-h-12 items-center rounded-full bg-wine-50 px-6 font-semibold text-wine-950">
                    See the menu
                  </a>
                </div>
              ) : (
                <>
                  <ul className="flex flex-col gap-2 px-5 sm:px-7">
                    {list.map((l) => (
                      <li key={l.id} className="flex items-center gap-3 rounded-2xl bg-wine-950/60 p-3">
                        <VegMark veg={l.veg} className="size-3.5" />
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-semibold">{l.name}</p>
                          <p className="tnum text-sm text-wine-300">
                            {rupees(l.price)} × {l.qty}
                          </p>
                        </div>
                        <div className="flex items-center rounded-full bg-wine-800" role="group" aria-label={`${l.name} quantity`}>
                          <button type="button" onClick={() => cart.set(l.id, l.qty - 1)} className="grid size-11 place-items-center text-xl" aria-label={`Remove one ${l.name}`}>
                            −
                          </button>
                          <span className="tnum min-w-5 text-center font-semibold">{l.qty}</span>
                          <button type="button" onClick={() => cart.add(l.id)} className="grid size-11 place-items-center text-xl" aria-label={`Add one more ${l.name}`}>
                            +
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>

                  <div className="mx-5 mt-4 flex items-baseline justify-between rounded-2xl bg-wine-50 px-5 py-4 text-wine-950 sm:mx-7">
                    <span className="text-lg font-semibold">Total</span>
                    <span className="tnum font-display text-4xl font-semibold">{rupees(total)}</span>
                  </div>

                  <form className="mt-5 flex flex-col gap-4 px-5 pb-6 sm:px-7" onSubmit={(e) => e.preventDefault()}>
                    <fieldset>
                      <legend className="mb-2 font-semibold">How should it reach you?</legend>
                      <div className="grid grid-cols-2 gap-2">
                        {modes.map((m) => (
                          <label key={m.id} className={`press flex min-h-12 cursor-pointer items-center justify-center rounded-xl px-3 font-semibold ring-1 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-wine-200 ${mode === m.id ? "bg-wine-50 text-wine-950 ring-wine-50" : "ring-wine-700 hover:bg-wine-800"}`}>
                            <input type="radio" name="order-mode" value={m.id} checked={mode === m.id} onChange={() => setPicked(m.id)} className="sr-only" />
                            {m.label}
                          </label>
                        ))}
                      </div>
                    </fieldset>
                    <label className="flex flex-col gap-1.5 font-semibold">
                      Your name
                      <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" maxLength={60} className={input} />
                    </label>
                    {mode === "delivery" && (
                      <label className="flex flex-col gap-1.5 font-semibold">
                        Delivery address
                        <textarea value={address} onChange={(e) => setAddress(e.target.value)} rows={2} maxLength={200} autoComplete="street-address" className={`${input} py-3`} />
                      </label>
                    )}
                    <label className="flex flex-col gap-1.5 font-semibold">
                      Notes <span className="sr-only">(optional)</span>
                      <input value={notes} onChange={(e) => setNotes(e.target.value)} maxLength={140} placeholder="Less spicy, no onion, allergies…" className={input} />
                    </label>
                    <p className="text-sm text-wine-300">
                      {mode === "delivery"
                        ? `Delivery within ${d.radiusKm} km · minimum ${rupees(d.minimum)} · ${rupees(d.charge)} charge, free above ${rupees(d.freeAbove)}`
                        : mode === "pickup"
                          ? "Pickup from the host stand · usually ready in 25 minutes"
                          : "We'll bring it to your table"}
                    </p>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setSent(true)}
                      className="press mt-1 inline-flex min-h-14 items-center justify-center gap-2.5 rounded-full bg-wine-50 px-7 text-[1.05rem] font-bold text-wine-950 hover:bg-white"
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

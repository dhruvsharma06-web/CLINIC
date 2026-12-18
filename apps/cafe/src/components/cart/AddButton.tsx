"use client";

import { useState } from "react";
import { cart, useCart } from "@/lib/cart";

/**
 * "Add" button for any menu item. Shows a quantity stepper once the item is in the cart.
 * Tap targets are 44px+.
 */
export function AddButton({ id, name, tone = "light", className = "" }: { id: string; name: string; tone?: "light" | "dark"; className?: string }) {
  const lines = useCart();
  const qty = lines[id] ?? 0;
  const [pop, setPop] = useState(0);
  const base =
    tone === "dark"
      ? "bg-bean-50 text-bean-950 hover:bg-white"
      : "bg-bean-950 text-bean-50 hover:bg-bean-800";

  if (qty === 0) {
    return (
      <button
        type="button"
        onClick={() => {
          cart.add(id);
          setPop((p) => p + 1);
        }}
        className={`inline-flex min-h-11 items-center gap-2 rounded-full px-5 text-[0.95rem] font-semibold transition-[transform,background-color] duration-200 active:scale-95 ${base} ${className}`}
        aria-label={`Add ${name} to order`}
        data-pop={pop}
      >
        <svg viewBox="0 0 16 16" className="size-4" aria-hidden><path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg>
        Add
      </button>
    );
  }
  return (
    <div className={`inline-flex min-h-11 items-center rounded-full ${base} ${className}`} role="group" aria-label={`${name} quantity`}>
      <button type="button" onClick={() => cart.set(id, qty - 1)} className="grid size-11 place-items-center rounded-full text-xl font-semibold" aria-label={`Remove one ${name}`}>
        −
      </button>
      <span className="min-w-6 text-center font-semibold tabular-nums" aria-live="polite">
        {qty}
      </span>
      <button type="button" onClick={() => cart.add(id)} className="grid size-11 place-items-center rounded-full text-xl font-semibold" aria-label={`Add one more ${name}`}>
        +
      </button>
    </div>
  );
}

"use client";

import { cart, useCart } from "@/lib/cart";

/** "Add" for any dish; becomes a quantity stepper once it's in the order. Tap targets 44px+. */
export function AddButton({ id, name, tone = "dark", className = "" }: { id: string; name: string; tone?: "light" | "dark"; className?: string }) {
  const lines = useCart();
  const qty = lines[id] ?? 0;
  const base = tone === "light" ? "bg-wine-50 text-wine-950 hover:bg-white" : "bg-wine-800 text-wine-50 hover:bg-wine-700";

  if (qty === 0) {
    return (
      <button type="button" onClick={() => cart.add(id)} className={`press inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full px-5 text-[0.95rem] font-semibold ${base} ${className}`} aria-label={`Add ${name} to order`}>
        <svg viewBox="0 0 16 16" className="size-4" aria-hidden>
          <path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
        Add
      </button>
    );
  }
  return (
    <div className={`inline-flex min-h-11 shrink-0 items-center rounded-full ${base} ${className}`} role="group" aria-label={`${name} quantity`}>
      <button type="button" onClick={() => cart.set(id, qty - 1)} className="grid size-11 place-items-center rounded-full text-xl font-semibold" aria-label={`Remove one ${name}`}>
        −
      </button>
      <span className="tnum min-w-5 text-center font-semibold" aria-live="polite">
        {qty}
      </span>
      <button type="button" onClick={() => cart.add(id)} className="grid size-11 place-items-center rounded-full text-xl font-semibold" aria-label={`Add one more ${name}`}>
        +
      </button>
    </div>
  );
}

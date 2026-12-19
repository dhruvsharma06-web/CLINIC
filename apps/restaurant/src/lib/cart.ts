"use client";

import { useSyncExternalStore } from "react";
import { byId, rupees } from "@/content/menu";
import { restaurant } from "@/content/restaurant";

/**
 * Cart store: a tiny external store persisted to localStorage so the order survives a refresh.
 * Shape is versioned; anything unexpected is dropped rather than trusted.
 */
export type CartLines = Record<string, number>;
type Saved = { v: 1; lines: CartLines };
const KEY = "kk-cart";
const EMPTY: CartLines = {};

let lines: CartLines = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();
const bumpListeners = new Set<() => void>();
const openListeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return;
    const s = JSON.parse(raw) as Saved;
    if (s?.v !== 1 || typeof s.lines !== "object" || s.lines === null) return;
    const clean: CartLines = {};
    for (const [id, q] of Object.entries(s.lines)) {
      if (byId.has(id) && Number.isInteger(q) && q > 0 && q < 100) clean[id] = q;
    }
    lines = clean;
  } catch {
    /* corrupted storage: start empty */
  }
}

function commit(next: CartLines) {
  lines = next;
  try {
    localStorage.setItem(KEY, JSON.stringify({ v: 1, lines } satisfies Saved));
  } catch {
    /* private mode / quota: cart still works for this visit */
  }
  listeners.forEach((l) => l());
}

export const cart = {
  add(id: string, n = 1) {
    load();
    if (!byId.has(id)) return;
    const q = Math.min(99, (lines[id] ?? 0) + n);
    commit({ ...lines, [id]: q });
    bumpListeners.forEach((l) => l());
  },
  set(id: string, q: number) {
    load();
    const next = { ...lines };
    if (q <= 0) delete next[id];
    else next[id] = Math.min(99, q);
    commit(next);
  },
  clear() {
    commit({});
  },
  /** Called on every add, for the cart-button bounce. */
  onAdd(fn: () => void) {
    bumpListeners.add(fn);
    return () => {
      bumpListeners.delete(fn);
    };
  },
  /** Ask the drawer to open (e.g. from "Order direct" buttons). */
  open() {
    openListeners.forEach((l) => l());
  },
  onOpen(fn: () => void) {
    openListeners.add(fn);
    return () => {
      openListeners.delete(fn);
    };
  },
};

function subscribe(cb: () => void) {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      loaded = false;
      load();
      cb();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

/** Current cart lines. Empty on the server and on the first client render (no hydration mismatch). */
export function useCart(): CartLines {
  return useSyncExternalStore(
    subscribe,
    () => {
      load();
      return lines;
    },
    () => EMPTY,
  );
}

export type Line = { id: string; name: string; qty: number; price: number; total: number; veg: boolean };
export function cartLines(l: CartLines): Line[] {
  return Object.entries(l).flatMap(([id, qty]) => {
    const it = byId.get(id);
    return it ? [{ id, name: it.name, qty, price: it.price, total: it.price * qty, veg: it.veg }] : [];
  });
}
export const cartCount = (l: CartLines) => Object.values(l).reduce((a, b) => a + b, 0);
export const cartTotal = (l: CartLines) => cartLines(l).reduce((a, x) => a + x.total, 0);

export type OrderMode = "delivery" | "pickup" | "table";

/** WhatsApp order text: one line per dish, total, how it reaches the guest, name and notes. */
export function orderMessage(
  l: CartLines,
  who: { name?: string; mode: OrderMode; address?: string; notes?: string; table?: string | null },
) {
  const blank = "___";
  const parts = cartLines(l).map((x) => `• ${x.qty} × ${x.name} (${rupees(x.total)})`);
  const how =
    who.mode === "table" && who.table
      ? [`Dining in: Table ${who.table}`]
      : who.mode === "pickup"
        ? ["Order type: Pickup"]
        : ["Order type: Delivery", `Address: ${who.address?.trim() || blank}`];
  return [
    `Hi ${restaurant.name}! New order from the website:`,
    ...parts,
    `Total: ${rupees(cartTotal(l))}`,
    ...how,
    `Name: ${who.name?.trim() || blank}`,
    `Notes: ${who.notes?.trim() || "none"}`,
  ].join("\n");
}

"use client";

import { useSyncExternalStore } from "react";
import { byId, rupees } from "@/content/menu";

/**
 * Cart store: a tiny external store persisted to localStorage so the cart survives a refresh.
 * Shape is versioned; anything unexpected is dropped rather than trusted.
 */
export type CartLines = Record<string, number>;
type Saved = { v: 1; lines: CartLines };
const KEY = "mm-cart";
const EMPTY: CartLines = {};

let lines: CartLines = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();
const bumpListeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return;
    const s = JSON.parse(raw) as Saved;
    if (s?.v !== 1 || typeof s.lines !== "object") return;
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

export type Line = { id: string; name: string; qty: number; price: number; total: number };
export function cartLines(l: CartLines): Line[] {
  return Object.entries(l).flatMap(([id, qty]) => {
    const it = byId.get(id);
    return it ? [{ id, name: it.name, qty, price: it.price, total: it.price * qty }] : [];
  });
}
export const cartCount = (l: CartLines) => Object.values(l).reduce((a, b) => a + b, 0);
export const cartTotal = (l: CartLines) => cartLines(l).reduce((a, x) => a + x.total, 0);

/** The exact WhatsApp order text from the brief. */
export function orderMessage(
  l: CartLines,
  who: { name?: string; place?: string; notes?: string; table?: string | null },
) {
  const parts = cartLines(l).map((x) => `${x.qty}× ${x.name} (${rupees(x.total)})`);
  const place = who.table ? `Table ${who.table}` : who.place?.trim() || "___";
  return [
    `Hi! New order from the website: ${parts.join(", ")}.`,
    `Total: ${rupees(cartTotal(l))}.`,
    `Name: ${who.name?.trim() || "___"}`,
    `Address / Table: ${place}`,
    `Notes: ${who.notes?.trim() || "___"}`,
  ].join("\n");
}

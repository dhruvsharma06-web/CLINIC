"use client";

import { useSyncExternalStore } from "react";

/**
 * QR table number: /menu?table=5 is remembered for this browser tab (sessionStorage),
 * so the order sent from the cart says "Table 5". Only 1–3 digit numbers are accepted.
 */
const KEY = "mm-table";
const valid = (v: string | null) => (v && /^\d{1,3}$/.test(v) && Number(v) > 0 ? String(Number(v)) : null);

function read(): string | null {
  const fromUrl = valid(new URLSearchParams(window.location.search).get("table"));
  if (fromUrl) {
    try {
      sessionStorage.setItem(KEY, fromUrl);
    } catch {}
    return fromUrl;
  }
  try {
    return valid(sessionStorage.getItem(KEY));
  } catch {
    return null;
  }
}

const listeners = new Set<() => void>();
const subscribe = (cb: () => void) => {
  listeners.add(cb);
  return () => listeners.delete(cb);
};

export function useTable(): string | null {
  return useSyncExternalStore(subscribe, read, () => null);
}

export function clearTable() {
  try {
    sessionStorage.removeItem(KEY);
  } catch {}
  listeners.forEach((l) => l());
}

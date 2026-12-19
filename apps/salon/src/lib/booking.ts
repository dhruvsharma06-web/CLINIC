"use client";

import { useSyncExternalStore } from "react";
import { salon, serviceById, stylistById, inr, dur } from "@/content/salon";

/**
 * Appointment store (same pattern as the cafe cart): a tiny external store shared by the
 * services menu and the appointment builder. Services, stylist and name persist in
 * localStorage; day and time are for this visit only (they go stale).
 */
export type Booking = { services: string[]; stylist: string; day: string | null; time: string | null; name: string };
type Saved = { v: 1; services: string[]; stylist: string; name: string };
const KEY = "sl-booking";
const EMPTY: Booking = { services: [], stylist: "any", day: null, time: null, name: "" };

let state: Booking = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return;
    const s = JSON.parse(raw) as Saved;
    if (s?.v !== 1) return;
    state = {
      ...EMPTY,
      services: Array.isArray(s.services) ? s.services.filter((id) => serviceById.has(id)).slice(0, 12) : [],
      stylist: typeof s.stylist === "string" && stylistById.has(s.stylist) ? s.stylist : "any",
      name: typeof s.name === "string" ? s.name.slice(0, 60) : "",
    };
  } catch {
    /* corrupted storage: start fresh */
  }
}

function commit(next: Booking) {
  state = next;
  try {
    localStorage.setItem(KEY, JSON.stringify({ v: 1, services: next.services, stylist: next.stylist, name: next.name } satisfies Saved));
  } catch {
    /* private mode: still works for this visit */
  }
  listeners.forEach((l) => l());
}

const get = () => {
  load();
  return state;
};

export const booking = {
  toggle(id: string) {
    const s = get();
    if (!serviceById.has(id)) return;
    commit({ ...s, services: s.services.includes(id) ? s.services.filter((x) => x !== id) : [...s.services, id], time: null });
  },
  stylist(id: string) {
    commit({ ...get(), stylist: id === "any" || stylistById.has(id) ? id : "any" });
  },
  day(key: string) {
    commit({ ...get(), day: key, time: null });
  },
  time(t: string) {
    commit({ ...get(), time: t });
  },
  name(n: string) {
    commit({ ...get(), name: n.slice(0, 60) });
  },
  clear() {
    commit({ ...EMPTY });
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

/** Current booking. Empty on the server and first client render (no hydration mismatch). */
export function useBooking(): Booking {
  return useSyncExternalStore(subscribe, get, () => EMPTY);
}

export const picked = (b: Booking) => b.services.flatMap((id) => serviceById.get(id) ?? []);
export const totalMins = (b: Booking) => picked(b).reduce((a, s) => a + s.mins, 0);
export const totalFrom = (b: Booking) => picked(b).reduce((a, s) => a + s.from, 0);

/** The WhatsApp text, also shown live as a preview. */
export function bookingMessage(b: Booking, dayLabel: string | null, timeLabel: string | null) {
  const list = picked(b);
  const st = b.stylist === "any" ? "Any stylist" : stylistById.get(b.stylist)?.name ?? "Any stylist";
  return [
    salon.bookMessage,
    `Services: ${list.length ? list.map((s) => s.name).join(", ") : "___"}${list.length ? ` (about ${dur(totalMins(b))}, from ${inr(totalFrom(b))})` : ""}`,
    `Stylist: ${st}`,
    `Day: ${dayLabel ?? "___"}`,
    `Time: ${timeLabel ?? "___"}`,
    `Name: ${b.name.trim() || "___"}`,
  ].join("\n");
}

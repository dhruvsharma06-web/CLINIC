"use client";

/**
 * The one data store. Lives in this browser's localStorage only (nothing is ever sent anywhere).
 * Versioned (`v`), migrated and validated on every load, synced across tabs via the storage event.
 * Read with `useData()` (null during prerender/hydration), write with `db.*`.
 */
import { useSyncExternalStore } from "react";
import { emptyData, parseData } from "./schema";
import { makeSample } from "./sample";
import type { Client, Data, Expense, Payment, Profile } from "./types";
import type { Stage } from "@/content/business";

const KEY = "dsw-ledger";
const SEEN_KEY = "dsw-ledger-seen";

let data: Data = emptyData();
let loaded = false;
let lastError: string | null = null;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return;
    const res = parseData(JSON.parse(raw));
    if (res.ok) data = res.data;
    else lastError = res.error;
  } catch {
    lastError = "Saved data could not be read. Import a backup from Settings.";
  }
}

function commit(next: Data) {
  data = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
    localStorage.setItem(SEEN_KEY, "1");
    lastError = null;
  } catch {
    lastError = "Could not save (storage full or private mode). Export a backup now.";
  }
  listeners.forEach((l) => l());
}

const now = () => new Date().toISOString();
export const newId = () =>
  typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;

/** What a delete removed, so the toast can put it back. */
export type Removed = { clients: Client[]; payments: Payment[]; expenses: Expense[] };

export const db = {
  get(): Data {
    load();
    return data;
  },
  error: () => lastError,
  /** True once anything was saved on this device (used for the first-run screen). */
  hasHistory() {
    try {
      return localStorage.getItem(SEEN_KEY) === "1";
    } catch {
      return false;
    }
  },

  saveClient(c: Omit<Client, "createdAt" | "updatedAt"> & { createdAt?: string }) {
    load();
    const exists = data.clients.find((x) => x.id === c.id);
    const full: Client = { ...c, createdAt: exists?.createdAt ?? c.createdAt ?? now(), updatedAt: now() };
    commit({ ...data, clients: exists ? data.clients.map((x) => (x.id === c.id ? full : x)) : [full, ...data.clients] });
    return full;
  },
  setStatus(id: string, status: Stage) {
    load();
    commit({ ...data, clients: data.clients.map((c) => (c.id === id ? { ...c, status, updatedAt: now() } : c)) });
  },
  removeClient(id: string): Removed {
    load();
    const removed: Removed = {
      clients: data.clients.filter((c) => c.id === id),
      payments: data.payments.filter((p) => p.clientId === id),
      expenses: data.expenses.filter((e) => e.clientId === id),
    };
    commit({
      ...data,
      clients: data.clients.filter((c) => c.id !== id),
      payments: data.payments.filter((p) => p.clientId !== id),
      expenses: data.expenses.map((e) => (e.clientId === id ? { ...e, clientId: "" } : e)),
    });
    return removed;
  },

  savePayment(p: Omit<Payment, "createdAt"> & { createdAt?: string }) {
    load();
    const exists = data.payments.find((x) => x.id === p.id);
    const full: Payment = { ...p, createdAt: exists?.createdAt ?? now() };
    commit({ ...data, payments: exists ? data.payments.map((x) => (x.id === p.id ? full : x)) : [full, ...data.payments] });
    return full;
  },
  removePayment(id: string): Removed {
    load();
    const removed: Removed = { clients: [], payments: data.payments.filter((p) => p.id === id), expenses: [] };
    commit({ ...data, payments: data.payments.filter((p) => p.id !== id) });
    return removed;
  },

  saveExpense(e: Omit<Expense, "createdAt"> & { createdAt?: string }) {
    load();
    const exists = data.expenses.find((x) => x.id === e.id);
    const full: Expense = { ...e, createdAt: exists?.createdAt ?? now() };
    commit({ ...data, expenses: exists ? data.expenses.map((x) => (x.id === e.id ? full : x)) : [full, ...data.expenses] });
    return full;
  },
  removeExpense(id: string): Removed {
    load();
    const removed: Removed = { clients: [], payments: [], expenses: data.expenses.filter((e) => e.id === id) };
    commit({ ...data, expenses: data.expenses.filter((e) => e.id !== id) });
    return removed;
  },

  /** Undo for any delete: puts the removed records back (skipping ids that came back meanwhile). */
  restore(r: Removed) {
    load();
    const has = <T extends { id: string }>(list: T[], id: string) => list.some((x) => x.id === id);
    const clientIds = new Set([...data.clients, ...r.clients].map((c) => c.id));
    commit({
      ...data,
      clients: [...r.clients.filter((c) => !has(data.clients, c.id)), ...data.clients],
      payments: [...r.payments.filter((p) => !has(data.payments, p.id) && clientIds.has(p.clientId)), ...data.payments],
      expenses: [
        ...r.expenses.filter((e) => !has(data.expenses, e.id)),
        ...data.expenses.map((e) => r.expenses.find((x) => x.id === e.id) ?? e),
      ],
    });
  },

  saveProfile(p: Profile) {
    load();
    commit({ ...data, profile: p });
  },

  /** Adds clearly flagged sample records next to whatever is already there. */
  loadSample(today: string) {
    load();
    const s = makeSample(today);
    commit({
      ...data,
      clients: [...data.clients.filter((c) => !c.sample), ...s.clients],
      payments: [...data.payments.filter((p) => !p.sample), ...s.payments],
      expenses: [...data.expenses.filter((e) => !e.sample), ...s.expenses],
    });
  },
  clearSample() {
    load();
    const clients = data.clients.filter((c) => !c.sample);
    const ids = new Set(clients.map((c) => c.id));
    commit({
      ...data,
      clients,
      payments: data.payments.filter((p) => !p.sample && ids.has(p.clientId)),
      expenses: data.expenses.filter((e) => !e.sample),
    });
  },
  replaceAll(next: Data) {
    commit(next);
  },
  reset() {
    commit({ ...emptyData(), profile: data.profile });
  },
  exportJSON() {
    load();
    return JSON.stringify({ app: "dsw-ledger", exportedAt: now(), ...data }, null, 2);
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

/** The whole data set. `null` on the server and during hydration, so pages render a skeleton first. */
export function useData(): Data | null {
  return useSyncExternalStore(subscribe, db.get, () => null);
}

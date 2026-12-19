"use client";

/** In-memory UI state shared across the shell: which sheet is open, the confirm dialog, toasts. */
import { useSyncExternalStore } from "react";

export type SheetState =
  | { kind: "client"; id?: string }
  | { kind: "payment"; id?: string; clientId?: string }
  | { kind: "expense"; id?: string }
  | null;

export type ConfirmState = {
  title: string;
  body: string;
  action: string;
  onConfirm: () => void;
} | null;

export type Toast = { id: number; text: string; undo?: () => void };

type State = { sheet: SheetState; confirm: ConfirmState; toasts: Toast[] };
let state: State = { sheet: null, confirm: null, toasts: [] };
const listeners = new Set<() => void>();
const set = (patch: Partial<State>) => {
  state = { ...state, ...patch };
  listeners.forEach((l) => l());
};
const subscribe = (cb: () => void) => {
  listeners.add(cb);
  return () => listeners.delete(cb);
};
const SERVER: State = { sheet: null, confirm: null, toasts: [] };

export function useUI() {
  return useSyncExternalStore(subscribe, () => state, () => SERVER);
}

let toastId = 0;
const timers = new Map<number, ReturnType<typeof setTimeout>>();

export const ui = {
  openClient: (id?: string) => set({ sheet: { kind: "client", id } }),
  openPayment: (opts: { id?: string; clientId?: string } = {}) => set({ sheet: { kind: "payment", ...opts } }),
  openExpense: (id?: string) => set({ sheet: { kind: "expense", id } }),
  closeSheet: () => set({ sheet: null }),
  confirm: (c: NonNullable<ConfirmState>) => set({ confirm: c }),
  closeConfirm: () => set({ confirm: null }),
  toast(text: string, undo?: () => void) {
    const id = ++toastId;
    set({ toasts: [...state.toasts.slice(-2), { id, text, undo }] });
    timers.set(id, setTimeout(() => ui.dismiss(id), undo ? 7000 : 4000));
  },
  dismiss(id: number) {
    clearTimeout(timers.get(id));
    timers.delete(id);
    set({ toasts: state.toasts.filter((t) => t.id !== id) });
  },
};

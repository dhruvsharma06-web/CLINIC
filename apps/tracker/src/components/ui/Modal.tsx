"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useId, useRef, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { useDesktop, useIsClient, useReducedMotion } from "@/lib/hooks";
import { ui, useUI } from "@/lib/ui";
import { Icon } from "./Icon";

/** Open modals, newest last: only the top one handles keys. */
const stack: object[] = [];

const FOCUSABLE = 'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';

/** Focus trap + Esc + focus restore + background inert + scroll lock, for any modal surface. */
function useModal(ref: React.RefObject<HTMLElement | null>, open: boolean, onClose: () => void) {
  const close = useRef(onClose);
  useEffect(() => {
    close.current = onClose;
  });
  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    const root = document.getElementById("app-root");
    const token = {};
    stack.push(token);
    root?.setAttribute("inert", "");
    const html = document.documentElement;
    const prevOverflow = html.style.overflow;
    html.style.overflow = "hidden";
    const raf = requestAnimationFrame(() => {
      const el = ref.current;
      const first = el?.querySelector<HTMLElement>("[data-autofocus]") ?? el?.querySelector<HTMLElement>(FOCUSABLE);
      (first ?? el)?.focus({ preventScroll: true });
    });
    const onKey = (e: KeyboardEvent) => {
      if (stack[stack.length - 1] !== token) return;
      if (e.key === "Escape") {
        e.stopPropagation();
        close.current();
        return;
      }
      if (e.key !== "Tab" || !ref.current) return;
      const items = [...ref.current.querySelectorAll<HTMLElement>(FOCUSABLE)].filter((x) => x.offsetParent !== null);
      if (!items.length) return;
      const firstEl = items[0];
      const lastEl = items[items.length - 1];
      if (e.shiftKey && document.activeElement === firstEl) {
        e.preventDefault();
        lastEl.focus();
      } else if (!e.shiftKey && document.activeElement === lastEl) {
        e.preventDefault();
        firstEl.focus();
      }
    };
    document.addEventListener("keydown", onKey, true);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("keydown", onKey, true);
      // Another modal may still be open (confirm over a sheet): only release when none remain.
      stack.splice(stack.indexOf(token), 1);
      if (!stack.length) root?.removeAttribute("inert");
      html.style.overflow = prevOverflow;
      prev?.focus?.({ preventScroll: true });
    };
  }, [open, ref]);
}

export function Sheet({
  open, onClose, title, subtitle, children, footer,
}: { open: boolean; onClose: () => void; title: string; subtitle?: string; children: ReactNode; footer?: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const desktop = useDesktop();
  const reduce = useReducedMotion();
  const client = useIsClient();
  useModal(ref, open, onClose);
  if (!client) return null;
  const off = desktop ? { x: "100%" } : { y: "100%" };
  return createPortal(
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[100]">
          <motion.div
            className="absolute inset-0 bg-ink-950/40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.18 } }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
          />
          <motion.div
            ref={ref}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            tabIndex={-1}
            className={
              desktop
                ? "absolute inset-y-0 right-0 flex w-full max-w-[540px] flex-col bg-white shadow-[var(--shadow-pop)] outline-none"
                : "absolute inset-x-0 bottom-0 flex max-h-[94dvh] flex-col rounded-t-[22px] bg-white shadow-[var(--shadow-pop)] outline-none"
            }
            initial={reduce ? { opacity: 0 } : off}
            animate={reduce ? { opacity: 1 } : { x: 0, y: 0 }}
            exit={reduce ? { opacity: 0 } : { ...off, transition: { duration: 0.22, ease: [0.32, 0.72, 0, 1] } }}
            transition={{ duration: 0.42, ease: [0.32, 0.72, 0, 1] }}
          >
            {!desktop && <div className="mx-auto mt-2.5 h-1.5 w-10 shrink-0 rounded-full bg-ink-200" aria-hidden />}
            <header className="flex shrink-0 items-start justify-between gap-4 px-5 pb-3 pt-4 lg:px-7 lg:pt-6">
              <div className="min-w-0">
                <h2 id={titleId} className="text-xl font-semibold text-ink-950">{title}</h2>
                {subtitle && <p className="mt-0.5 text-[15px] text-ink-600">{subtitle}</p>}
              </div>
              <button type="button" className="btn btn-quiet btn-icon -mr-2 -mt-1" onClick={onClose} aria-label="Close">
                <Icon name="x" />
              </button>
            </header>
            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pb-6 lg:px-7">{children}</div>
            {footer && (
              <footer className="flex shrink-0 items-center justify-end gap-2 border-t border-ink-100 bg-white px-5 py-3 pb-[max(12px,env(safe-area-inset-bottom))] lg:px-7">
                {footer}
              </footer>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  );
}

/** One confirm dialog for the whole app (destructive actions). Focus starts on Cancel. */
export function ConfirmHost() {
  const { confirm } = useUI();
  const ref = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const bodyId = useId();
  const reduce = useReducedMotion();
  const client = useIsClient();
  useModal(ref, !!confirm, ui.closeConfirm);
  if (!client) return null;
  return createPortal(
    <AnimatePresence>
      {confirm && (
        <div className="fixed inset-0 z-[120] grid place-items-center p-4">
          <motion.div
            className="absolute inset-0 bg-ink-950/45"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.15 } }}
            onClick={ui.closeConfirm}
          />
          <motion.div
            ref={ref}
            role="alertdialog"
            aria-modal="true"
            aria-labelledby={titleId}
            aria-describedby={bodyId}
            className="relative w-full max-w-[400px] rounded-[18px] bg-white p-6 shadow-[var(--shadow-pop)]"
            initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: reduce ? 1 : 0.97, transition: { duration: 0.15 } }}
            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
          >
            <h2 id={titleId} className="text-lg font-semibold">{confirm.title}</h2>
            <p id={bodyId} className="mt-1.5 text-[15px] leading-relaxed text-ink-600">{confirm.body}</p>
            <div className="mt-6 flex justify-end gap-2">
              <button type="button" className="btn btn-light" onClick={ui.closeConfirm} data-autofocus>
                Cancel
              </button>
              <button
                type="button"
                className="btn btn-danger"
                onClick={() => {
                  confirm.onConfirm();
                  ui.closeConfirm();
                }}
              >
                {confirm.action}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  );
}

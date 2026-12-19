"use client";

import { AnimatePresence, motion } from "motion/react";
import { ui, useUI } from "@/lib/ui";
import { useReducedMotion } from "@/lib/hooks";
import { Icon } from "./Icon";

/** Toast stack: bottom-centre above the tab bar on phones, bottom-right on desktop. */
export function Toasts() {
  const { toasts } = useUI();
  const reduce = useReducedMotion();
  return (
    <div
      className="no-print pointer-events-none fixed inset-x-0 bottom-[calc(76px+env(safe-area-inset-bottom))] z-[150] flex flex-col items-center gap-2 px-4 lg:inset-x-auto lg:bottom-6 lg:right-6 lg:items-end"
      role="status"
      aria-live="polite"
    >
      <AnimatePresence initial={false}>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            layout={!reduce}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: reduce ? 1 : 0.98, transition: { duration: 0.15 } }}
            transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
            className="pointer-events-auto flex w-full max-w-[420px] items-center gap-3 rounded-2xl bg-ink-950 py-2 pl-4 pr-2 text-[15px] text-white shadow-[var(--shadow-pop)]"
          >
            <Icon name="check" size={18} className="text-mint-300" />
            <span className="min-w-0 flex-1 py-2">{t.text}</span>
            {t.undo && (
              <button
                type="button"
                className="btn btn-sm bg-white/10 text-white hover:bg-white/20"
                onClick={() => {
                  t.undo?.();
                  ui.dismiss(t.id);
                }}
              >
                Undo
              </button>
            )}
            <button type="button" className="btn btn-sm btn-icon w-10 text-ink-300 hover:text-white" onClick={() => ui.dismiss(t.id)} aria-label="Dismiss">
              <Icon name="x" size={18} />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

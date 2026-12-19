import { ReserveButton, CallLink } from "@/components/ui/Buttons";

/** Mobile sticky bottom bar: Call + Reserve on WhatsApp. */
export function StickyBar() {
  // fade-in: hidden during the first-visit intro so it never covers "Skip intro".
  return (
    <div className="fade-in fixed inset-x-0 bottom-0 z-50 flex gap-2 bg-wine-950/90 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 shadow-[0_-1px_0_rgba(235,198,204,.1)] backdrop-blur-md sm:hidden" style={{ "--i": 6 } as React.CSSProperties}>
      <CallLink className="min-h-14 shrink-0 bg-wine-900 px-5 text-wine-50 ring-1 ring-wine-700" />
      <ReserveButton className="flex-1" size="lg" />
    </div>
  );
}

import { TrialButton, CallLink } from "@/components/ui/Buttons";

/** Mobile sticky bottom bar: Call + Free trial on WhatsApp. */
export function StickyBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 flex gap-2 border-t border-em-800 bg-em-950/90 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-md sm:hidden">
      <CallLink className="min-h-14 shrink-0 bg-em-900 px-5 text-em-50 ring-1 ring-em-700" />
      <TrialButton className="flex-1" size="lg">Free trial</TrialButton>
    </div>
  );
}

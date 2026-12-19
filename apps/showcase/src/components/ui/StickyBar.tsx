import { WhatsAppButton } from "./Buttons";

/** Mobile sticky bottom bar: "Get a free preview" on WhatsApp. */
export function StickyBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-v-950/[.97] px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 md:hidden">
      <WhatsAppButton className="w-full" />
    </div>
  );
}

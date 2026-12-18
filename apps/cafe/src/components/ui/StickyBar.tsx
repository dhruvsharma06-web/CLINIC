import { OrderButton, CallLink } from "./Buttons";

/** Mobile sticky bottom bar: Call + Order on WhatsApp (brief Part 3, section 14). */
export function StickyBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-bean-950/92 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-md md:hidden">
      <div className="mx-auto flex max-w-md gap-2">
        <CallLink className="min-h-13 flex-1 bg-white/10 text-bean-50 ring-1 ring-white/20">Call</CallLink>
        <OrderButton size="md" className="min-h-13 flex-[1.6]" />
      </div>
    </div>
  );
}

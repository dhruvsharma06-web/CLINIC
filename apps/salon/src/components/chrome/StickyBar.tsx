import { BookButton, CallLink } from "@/components/ui/Buttons";

/** Mobile sticky bottom bar: Call + Book on WhatsApp. */
export function StickyBar() {
  return (
    <div className="bar-solid fixed inset-x-0 bottom-0 z-50 flex gap-2 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 sm:hidden">
      <CallLink className="min-h-14 shrink-0 bg-white/80 px-5 text-blush-950 ring-1 ring-blush-950/15" />
      <BookButton className="flex-1">Book now</BookButton>
    </div>
  );
}

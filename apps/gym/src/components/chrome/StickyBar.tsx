"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { TrialButton, CallLink } from "@/components/ui/Buttons";

/** Mobile sticky bottom bar: Call + Free trial on WhatsApp. */
export function StickyBar() {
  const pathname = usePathname();
  const [pastHeroTrial, setPastHeroTrial] = useState(false);

  useEffect(() => {
    const trial = document.getElementById("hero-trial");
    if (!trial || !("IntersectionObserver" in window)) {
      // No observer or no hero CTA: always show the bar.
      const id = requestAnimationFrame(() => setPastHeroTrial(true));
      return () => cancelAnimationFrame(id);
    }

    const observer = new IntersectionObserver(([entry]) => {
      const visibleTop = entry.rootBounds?.top ?? 0;
      setPastHeroTrial(!entry.isIntersecting && entry.boundingClientRect.bottom <= visibleTop);
    }, { rootMargin: "-68px 0px 0px" });
    observer.observe(trial);
    return () => observer.disconnect();
  }, [pathname]);

  if (!pastHeroTrial) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 flex gap-2 border-t border-em-800 bg-em-950/[.97] px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 sm:hidden">
      <CallLink className="min-h-14 shrink-0 bg-em-900 px-5 text-em-50 ring-1 ring-em-700" />
      <TrialButton className="flex-1" size="lg">Free trial</TrialButton>
    </div>
  );
}

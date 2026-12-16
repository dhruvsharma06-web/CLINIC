"use client";

import { useEffect, useState } from "react";
import { CallButton, WhatsAppButton } from "@/components/ui/Buttons";

export function StickyBar() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div
      role="region"
      aria-label="Quick contact"
      inert={!show}
      className={`glass fixed inset-x-0 bottom-0 z-40 border-x-0 border-b-0 px-3 pt-3 transition-transform duration-300 ease-out md:hidden ${
        show ? "translate-y-0" : "translate-y-full"
      }`}
      style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
    >
      <div className="mx-auto grid max-w-lg grid-cols-2 gap-3">
        <CallButton className="w-full px-3!">Call</CallButton>
        <WhatsAppButton className="w-full px-3!">Book on WhatsApp</WhatsAppButton>
      </div>
    </div>
  );
}

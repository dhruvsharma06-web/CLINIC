"use client";

import dynamic from "next/dynamic";

/** The cart (and Framer Motion) loads after the page is interactive; it starts empty anyway. */
export const CartDockLazy = dynamic(() => import("./CartDock").then((m) => m.CartDock), { ssr: false });

import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { business } from "@/content/business";
import { Shell } from "@/components/shell/Shell";
import { SheetHost } from "@/components/forms/SheetHost";
import { ConfirmHost } from "@/components/ui/Modal";
import { Toasts } from "@/components/ui/Toasts";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });

export const metadata: Metadata = {
  title: { default: `${business.appName} · ${business.brand}`, template: `%s · ${business.appName}` },
  description: "Private business ledger: clients, pipeline, payments and renewals. Data stays on this device.",
  // Private tool: never index, never follow.
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
  referrer: "no-referrer",
};

export const viewport: Viewport = { themeColor: "#f7f7f8", width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={geist.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <div id="app-root">
          <Shell>{children}</Shell>
        </div>
        <SheetHost />
        <ConfirmHost />
        <Toasts />
      </body>
    </html>
  );
}

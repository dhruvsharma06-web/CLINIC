# CLINIC — static clinic website

App lives in `site/` (Next.js 16.5 App Router, Tailwind 4, CSS-only animation, static export → `site/out/`).
Host: Cloudflare Pages (default for paid client sites) or Vercel. No server features (no API routes, ISR, middleware).

Next.js 16 differs from training data: read `site/node_modules/next/dist/docs/` before using unfamiliar APIs.

## Commands (run in `site/`)
- dev: `npm run dev` · build (static export): `npm run build` · lint: `npm run lint` · types: `npx tsc --noEmit`
- e2e: `npx playwright test` (serves `out/`, so build first)

## Ownership (write scopes)
- Lead only: `src/content/clinic.ts` (single source of truth for every client fact), `src/lib/**`, `src/app/globals.css` (tokens), `src/app/layout.tsx`, `src/app/page.tsx` (section order), `src/components/ui/**`.
- frontend: one `src/components/sections/*` or `src/components/chrome/*` file set per task, as named on the task card.
- infra: `next.config.ts`, `public/_headers`, `vercel.json`, `src/app/robots.ts`, `src/app/sitemap.ts`.
- fe-tester: `site/tests/e2e/**`, `site/playwright.config.ts`, `screenshots/**`.
- docs: `docs/**`, `README.md`.

## Rules (from the clinic brief — override everything else)
- Never invent reviews, ratings, patient counts, degrees, prices or results. Read facts from `clinic.ts`; render client values with `<T v={…} />` so `[ADD …]` placeholders stay visibly flagged.
- No medical promises ("guaranteed cure").
- One base hue (brand-50…950) + accent only on the primary WhatsApp CTA (`WhatsAppButton`).
- All CTAs use `src/lib/links.ts` builders (wa.me / tel: / maps). No hard-coded numbers or URLs.
- Everything in cards (`Card`), big type (body ≥16px), visuals over text, no paragraph > 2 lines.
- Motion is CSS only (see `globals.css`): `Reveal` for scroll reveals, `useInView` for other `.in`-triggered effects. Hidden start states must be gated on `.js` + `prefers-reduced-motion: no-preference`. No GSAP/Motion (removed for performance, see docs/decisions.md).
- Tap targets ≥44px, visible focus, alt text on every image, mobile-first from 360px.
- Never commit, push or deploy without the user's OK.

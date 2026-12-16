# Decisions log

## 2026-12-16 — Day 1 build (preview build without client details)

Part 4 of the brief was empty, so these defaults were chosen by the lead. Every one can be changed in `site/src/content/clinic.ts` (facts) or `site/src/app/globals.css` (tokens).

| Decision | Choice | Why |
|---|---|---|
| Clinic type | Physiotherapy | Brief examples + Part 7 research are physio-led |
| Design style | Bento grid + soft glassmorphism accents | Brief's "everything boxed"; glass adds depth without new colours |
| Base tone | Teal (brand-50 … brand-950, base ≈ #259893) | Calm, clinical, trustworthy |
| Accent | #C2410C deep orange — primary WhatsApp CTA only | 5.2:1 contrast with white text (AA) |
| Hero | Big animated serif headline + "Where does it hurt?" body map | Part 7 #1, #5 |
| Signature feature | Pain finder (tap body area → treatment card → WhatsApp with condition pre-filled) | Part 7 #1; confirmed as a current pattern by R1 research |
| Motion | Medium; all off under reduced motion (originally Motion + GSAP — **superseded in Round 2: CSS only**) | Brief design rules |
| Fonts | Fraunces (headings) + Plus Jakarta Sans (body) | One serif + one clean sans (Part 3) |
| Shape / mode | Rounded (28px cards), light mode | |
| Data | All client facts in `clinic.ts`; unknowns are `[ADD …]` and render highlighted | No invented data (Part 3 rules) |
| Hosting | Static export (`out/`), `_headers` for Cloudflare Pages + `vercel.json` for Vercel | User: "Cloudflare Pages or Vercel". Vercel Hobby is non-commercial → prefer Cloudflare for paid client sites |
| Repo layout | Git root `CLINIC/`, app in `site/` | Room for docs/tests outside the app |

## Part 7 research update (physio, R1 — 2026-12-16)
Verified on live sites unless marked.
- Hero: clinic name + location + one promise, two CTAs (Book / Call) — physiosolutions.co.uk.
- Condition icon tiles + "Conditions" menu act as a symptom finder — physiosolutions.co.uk. Body-map → booking flow exists as a template pattern (unverified live).
- Booking kept in a fixed header on every page (WebPT blog; unverified live).
- History shown as a "Since 20XX" line rather than count-ups — physiosolutions.co.uk, stadiumsportsphysio.com.au.
- Named, credentialed therapists with photos — physiosolutions.co.uk.
- Insurance answered up front (FAQ / logos near CTA) — itnycpt.com via zarla.
- Motion: restrained, feedback-style micro-interactions over decoration (2026 trend pieces).

## 2026-12-16 — Round 2 (performance + completeness)

| Decision | Choice | Why |
|---|---|---|
| Animation libraries | **Removed GSAP and Motion**; all motion is CSS (keyframes + transitions) with a tiny IntersectionObserver hook | Brief: "If an effect hurts readability or speed, drop it." Lighthouse mobile perf 81 → 95–100, TBT 590 → ~10–250 ms, JS −63 KB gz. Same effects kept |
| Hidden-until-revealed states | Only under `html.js` (inline script) **and** `prefers-reduced-motion: no-preference` | Content is never stuck invisible without JS or for reduced-motion users (tested) |
| Hero animation | Transform-only (no opacity fade) on first paint | Largest Contentful Paint 2.6 s → 1.0 s |
| Mobile navigation | Menu button + 2-column link grid (Escape / link tap / desktop resize closes it) | Reviewer finding; brief's sections reachable on phones |
| Body map | 5 hotspots (knees merged) in a fixed 160×320 box, ≥45 px apart | Lighthouse target-size audit (WCAG 2.2) |
| Share image / icons | Build-time `opengraph-image`, `twitter-image`, `apple-icon`, `icon.svg`; served from route handlers at `/og.png` and `/apple-touch-icon.png` (paths end in .png); `trailingSlash` removed from vercel.json | Extensionless image files would be served as octet-stream (blocked by nosniff) or redirected to a 404 on some hosts |

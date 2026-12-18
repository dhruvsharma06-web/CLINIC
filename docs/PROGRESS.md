# Progress

Read this first, then `decisions.md`, then the screenshots in `docs/screenshots/`.

## Done
- Clinic demo (`site/`): 3 pages, 3D, booking builder, 26 E2E tests, committed earlier.
- Monorepo setup: `apps/`, `packages/ui` (links, motion hooks, Reveal, SmoothScroll, PhoneFrame).
- **Café demo** (`apps/cafe`, "Mocha Mohalla"): pour intro, scroll deck, full menu, WhatsApp cart, QR menu at `/menu/?table=5`, gallery, sample reviews, visit, sticky bar. Lighthouse mobile: Performance 83, Accessibility 100, Best Practices 100.
- **Showcase** (`apps/showcase`): hero, demo gallery with phone mockups (clinic, café, gym), 21 live design styles with tone picker and Mix two, packages, add-ons, maintenance, How it works (5 steps) + 7-day timeline, my work, requirements form → WhatsApp, about.
- **Gym demo** (`apps/gym`, "Forge 83"): kinetic hero with first-visit intro, stats charts, 4 plan cards, coaches, filterable week timetable, sample progress charts, facilities, free-trial form → WhatsApp, visit with hours chart and map. Lighthouse mobile: Performance 90–95 (LCP 0.9s), Accessibility 100, Best Practices 100. SEO is 60 only because the demos are set to noindex.
- All three apps: types, lint and build pass; no horizontal overflow at 360, 375 or 1280; no page errors.

## How to run
```
npm install                      # once, at the repo root
npm run build -w apps/cafe       # or apps/showcase, apps/gym
npx serve apps/cafe/out          # static output, ready for Cloudflare Pages
```
Dev servers: `npm run dev -w apps/<name>` (café 3001, showcase 3002, gym 3003).

## Café: Part 6 checklist (brief)
- [x] Every button matches the button map: Order → wa.me/919999999999 with a pre-filled message, Call → tel:, Directions → Google Maps, Zomato/Swiggy/Instagram → their sites (generic links until real ones arrive). Checked in a headless browser, not on a real phone yet.
- [x] More visuals than text; no paragraph longer than two lines.
- [x] Colours stay within one tone (coffee, 11 shades) + one accent (ultramarine, order buttons and cart count only). Veg/non-veg marks use the standard green/red.
- [x] Every price matches `menu.json` (the single source).
- [x] Cart adds, removes and totals correctly; WhatsApp gets the full order. Tested: 2× Espresso + 1× Brownie = ₹430, name and table included, cart survives a reload.
- [x] QR menu page works and adds the table number (`/menu/?table=5` → "Address / Table: Table 5").
- [~] Hero animation is smooth in desktop Chromium and never blocks the menu (Skip intro, first visit only). Still needs a check on a real mid-range phone.
- [ ] Timings, address and map pin: demo values; replace with the client's.
- [ ] No placeholder text left: photo illustrations, sample reviews and demo links remain on purpose (it's a demo).
- [x] Loads fast on mobile: Lighthouse mobile shows LCP about 1.0s, Performance 83, Accessibility 100, Best Practices 100. SEO is 60 only because the demo is set to noindex.

## Next
- Deploy café, gym and showcase to Cloudflare Pages (needs your OK), then put the café and gym URLs into `apps/showcase/src/content/site.ts`.
- Check all three on a real phone (intro smoothness, WhatsApp hand-off).
- Restaurant, salon and personal-brand demos are listed as "coming soon" in the showcase.

## Placeholders you must fill
- **Showcase** (`apps/showcase/src/content/site.ts`):
  - Add-on prices (7): WhatsApp cart, QR menu, booking form, payments, extra language, logo, photo shoot.
  - Maintenance prices (Care plan, Grow plan), per month.
  - Café and gym demo URLs (`[ADD CAFE DEMO URL]`, `[ADD GYM DEMO URL]`).
  - Your photo at `apps/showcase/public/placeholders/dhruv.webp`; then set `about.photo`.
  - Your real WhatsApp number (currently the demo 919999999999).
  - Check the "My work" links and the style example links open where you expect.
- **Café:** real photos (see `apps/cafe/public/placeholders/README.md`), hero video at `apps/cafe/public/video/pour.mp4` + `.webm`, real WhatsApp number, menu prices in `apps/cafe/src/content/menu.json`, Zomato/Swiggy/Instagram/Google links in `apps/cafe/src/content/cafe.ts`.
- **Gym** (`apps/gym/src/content/gym.ts`): everything is sample data for a fictional gym. For a real client: name, address, hours, plans and prices, coaches (and photos to replace the initials portraits), timetable, member results (with written consent), WhatsApp and phone. Set `demo: false` to drop the sample tags and allow indexing.

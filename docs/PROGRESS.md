# Progress

## Done
- Clinic demo (`site/`): 3 pages, 3D, booking builder, 26 E2E tests, committed earlier.
- Monorepo setup: `apps/`, `packages/ui` (links, motion hooks, Reveal, SmoothScroll, PhoneFrame).

- Café demo (`apps/cafe`): build, lint and types pass. Run it with `npm run build -w apps/cafe` then `npx serve apps/cafe/out`. Screenshots are in `docs/screenshots/cafe-*` and `vp-cafe-*`.

### Café: Part 6 checklist (brief)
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

## In progress

## Next
- Showcase site (`apps/showcase`).
- Gym demo (`apps/gym`), since the clinic already exists.

## Placeholders you must fill
- Café: real photos (see `apps/cafe/public/placeholders/README.md`), hero video at `apps/cafe/public/video/pour.mp4` + `.webm`, real WhatsApp number, menu prices in `apps/cafe/src/content/menu.json`, Zomato/Swiggy/Instagram/Google links in `apps/cafe/src/content/cafe.ts`.

# Build rules for every demo app (read fully before writing code)

## Repo
- Monorepo at `C:/Users/maste/CLINIC` (npm workspaces). Apps live in `apps/<name>`; shared code in `packages/ui` (`@demos/ui/links`, `@demos/ui/motion`, `@demos/ui/Reveal`, `@demos/ui/SmoothScroll`, `@demos/ui/PhoneFrame`).
- Reference apps to copy patterns from: `apps/gym` (newest, cleanest: layout, Section, Buttons, TopBar/StickyBar, CSS intro gating, GSAP scrub), `apps/cafe` (cart store with `useSyncExternalStore`, menu.json, QR table), `apps/showcase`.
- Your app is already scaffolded: `package.json`, `next.config.ts` (static export, trailingSlash, Tailwind via `@tailwindcss/turbopack`), `tsconfig.json` (`@/*` → `src/*`), `eslint.config.mjs`, `scripts/flatten-segments.mjs`. Packages are installed. **Do not run `npm install`, do not touch other apps, root files, `packages/ui`, or git.** Ask for nothing; decide and note the decision.
- Stack: Next.js 16.5 App Router (static export, no API routes, no server actions, no middleware), React 19.3, Tailwind 4.3 (`@import "tailwindcss";` + `@source "../../../../packages/ui/src";` + `@theme inline` tokens in `src/app/globals.css`), GSAP 3.15 + `@gsap/react` + ScrollTrigger, `motion/react` (Framer Motion 12), Lenis via `<SmoothScroll />`.
- Next 16 differs from older training data; if an API is unfamiliar read `node_modules/next/dist/docs/`.

## Content rules (hard)
- Made-up business only. Never a real business's name, logo, photos or reviews.
- One file `src/content/<name>.ts` is the single source of truth for every fact (name, address, hours, prices, people, menu/services). Components read from it; no hard-coded facts in JSX.
- `demo: true` flag: when true show visible "Sample review" / "Sample data" / "Sample prices" tags, set `robots: { index: false, follow: false }`.
- Reviews are labelled "Sample review" on the card itself. No invented star totals or "500+ happy customers" counts.
- WhatsApp demo number `919999999999`. Every CTA link comes from `src/lib/links.ts` builders that wrap `waLink`/`telLink` from `@demos/ui/links`. No hard-coded URLs in components.
- Copy: short, specific, warm. No paragraph longer than 2 lines on mobile. Body text ≥ 16px.

## Design rules
- One base hue in 11 shades (`x-50 … x-950`) + ONE accent used only on the primary WhatsApp CTA. **Name the palette with 2+ letters** (e.g. `wine`, `rose`), never a single letter: Tailwind reads `border-e-400` / `border-s-*` / `rounded-e-*` as logical utilities.
- Two font families max via `next/font/google` (check the name exists in `node_modules/next/dist/compiled/@next/font/dist/google/font-data.json`).
- Everything in cards; big type; visuals over text; mobile-first from 360px; tap targets ≥ 44px; visible `:focus-visible`; alt text on every image; contrast ≥ 4.5:1 (white text on mid-tone fills usually fails: use the 600/700 shade).
- Avoid the generic AI look: no purple gradients, no glow blobs, no emoji icons, no lorem. Inline SVG icons.
- Load and follow the design skills with the Skill tool before designing: `motionsites-web-builder:motionsites-web-builder`, `design-taste-frontend:design-taste-frontend`, `emil-design-eng:emil-design-eng`.

## Motion rules
- Hero: one signature moment (cinematic media, kinetic type or an intro). First-visit intros are gated by a localStorage flag (restaurant: `rs-intro`, salon: `sl-intro`; the screenshot script pre-sets these, run with `INTRO=1` to see the intro) read in an inline `<head>` script that adds `js` and `intro-seen` classes to `<html>` (see `apps/gym/src/app/layout.tsx`), always with a Skip intro button.
- Hidden start states only inside `.js` + `@media (prefers-reduced-motion: no-preference)` CSS, or inside `gsap.matchMedia("(prefers-reduced-motion: no-preference)")`. Content must be visible with JS off and under reduced motion.
- GSAP: `useGSAP` + `gsap.matchMedia`, return `mm.revert()`. Never put a CSS transform on an ancestor of a pinned element. Pins only ≥1024px.
- Framer `layout` animations only after user interaction (they mis-measure on load).
- Easing `cubic-bezier(0.23,1,0.32,1)`; entrances done within ~1.5s; hovers ≤ 1.05 scale; disable hover effects under `(hover: none)`.
- Client-only values (time, localStorage) via `useSyncExternalStore` with a null server snapshot. Business time computed in `Asia/Kolkata`.

## Media (real, free, licensed)
Mixkit footage is free for commercial projects (Mixkit License). Unsplash search and Pexels pages are blocked from this machine; Mixkit works.
1. Listing: `curl -s -A "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/130 Safari/537.36" "https://mixkit.co/free-stock-video/<topic>/"` then grep `free-stock-video/[a-z0-9-]+-[0-9]+/` for slugs and ids.
2. Preview: `https://assets.mixkit.co/videos/<id>/<id>-360.mp4`; full: `<id>-720.mp4` or `<id>-1080.mp4`.
3. ffmpeg: `FF="C:/Users/maste/AppData/Local/Temp/claude/s/406289277268/scratchpad/tools/node_modules/ffmpeg-static/ffmpeg.exe"`. Work in your own scratch folder `C:/Users/maste/AppData/Local/Temp/claude/s/406289277268/scratchpad/<app>/`.
   - Contact sheet to choose: `"$FF" -loglevel error -y -i v.mp4 -vf "fps=1/2,scale=240:-1,tile=6x1" -frames:v 1 sheet.png` and look at it with the Read tool.
   - Still: `"$FF" -loglevel error -y -ss 4.2 -i v1080.mp4 -frames:v 1 -vf "scale=1600:-2" -q:v 2 still.png`, then convert to webp with sharp (`node -e "require('sharp')('in.png').webp({quality:78}).toFile('out.webp')"`, run from `C:/Users/maste/CLINIC` so `sharp` resolves). Keep each image under ~200 KB; provide sizes ≤1600px wide.
   - Web video: `"$FF" -y -i in1080.mp4 -an -vf "scale=1280:-2,fps=25" -c:v libx264 -preset slow -crf 26 -pix_fmt yuv420p -movflags +faststart out.mp4` (target < 3 MB). Portrait mobile crop: `-vf "crop=ih*9/16:ih,scale=720:-2"`.
4. Save under `apps/<name>/public/media/`. Use plain `<img>` (static export, `images.unoptimized`) with `width`/`height`, `loading="lazy"` below the fold, `decoding="async"`, real alt text. Videos: `muted playsInline autoPlay loop preload="metadata" poster=…`, fade in on `loadeddata`, paused/hidden under reduced motion (show poster).
5. Never use footage with recognisable logos/brands. Credit list in `apps/<name>/public/media/CREDITS.md` (Mixkit id + page URL per file).

## Quality loop (mandatory before you report done)
Run in `apps/<name>`: `npx tsc --noEmit`, `npx eslint src`, `npm run build`. Fix everything.
Serve: `npx serve out -l <port>` in the background (restaurant 3004, salon 3005, tracker 3006). Screenshots from repo root, Git Bash:
```
export CHROME_PATH="C:/Users/maste/AppData/Local/ms-playwright/chromium-1259/chrome-win64/chrome.exe" MSYS_NO_PATHCONV=1
node scripts/vp.mjs http://localhost:<port>/ <name>-d 1280 800 t1200 "#section-id" ...
node scripts/vp.mjs http://localhost:<port>/ <name>-m 375 812 t1200 "#section-id" ...
node scripts/overflow.mjs http://localhost:<port>/ 360   # must print offenders: []
```
Screens land in `docs/screenshots/vp-<name>-*.png`. LOOK at every one with Read and fix anything broken, cramped, overlapping, unreadable or ugly. Iterate until it looks studio-made at 375 and 1280. Report: what you built, file list, decisions (for docs/decisions.md), placeholders, and anything left.

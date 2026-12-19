# Decisions log (web demos)

Decisions made while working alone. Newest at the bottom of each section.

## Setup
- **Location:** the monorepo lives in this existing `CLINIC` folder (already open in VS Code) instead of a new `~/projects/web-demos`. Apps are in `apps/<name>`, shared code in `packages/ui` (npm workspaces, root `package.json`). The clinic demo stays in `site/` with its own install, since it was already built, tested and committed there.
- **Briefs:** copied from `Downloads/` into `docs/briefs/`. The `_1`/`_2` copies in Downloads were byte-identical (same MD5), so one copy of each was used.
- **Skills:** `frontend-design`, `web-design-guidelines`, `vercel-react-best-practices`, `vercel-composition-patterns` and `vercel-react-view-transitions` are not installed on this machine. I read their official SKILL.md files from GitHub (anthropics/skills, vercel-labs/agent-skills) rather than installing packages unattended. Applied: deliberate type and palette choices, avoid the generic "AI page" tells, one orchestrated motion moment per page, dynamic imports for heavy pieces, no barrel imports, passive listeners.
- **Your GitHub:** reused patterns from `portfolio` (easing curves `cubic-bezier(.23,1,.32,1)` and `(.77,0,.175,1)`, 56px pill buttons, cinematic intro with a counter, kinetic titles, words lighting up on scroll, stacked cards) and `Home-Design` (3D/immersive feel). Nothing copied from other people's repos.
- **Stack:** Next.js 16.5 App Router, Tailwind 4, GSAP + ScrollTrigger (`@gsap/react`), Framer Motion (`motion/react`), Lenis smooth scroll, static export (`output: "export"`, `trailingSlash: true`) for Cloudflare Pages.
- **Commits:** local only, no remote push, no co-author lines (as asked).

## Café demo (apps/cafe)
- **Name:** "Mocha Mohalla" (made up), Shop 4, Sample Arcade, Tagore Nagar Road, Vikhroli East. Demo WhatsApp number 919999999999 from the brief.
- **Style:** "Bold and colourful" mixed with "Scrollytelling". Solid colour blocks in one coffee hue (11 shades, `bean-50` to `bean-950`) and one ultramarine accent (`#3346ff`) used only on WhatsApp order buttons and the cart count. Avoided the cream-plus-terracotta look that reads as AI-generated.
- **Type:** Shrikhand for headings (a chunky display face inspired by Gujarati lettering, which gives a Mumbai feel) and Instrument Sans for body.
- **Visuals:** no real photos were available and stock-image APIs need keys, so drinks and food are flat SVG illustrations in the brand palette (`components/art/FoodArt.tsx`). Photo slots are listed in `apps/cafe/public/placeholders/README.md`.
- **Hero video:** no clip was in `public/video/`, so the pour is an SVG + GSAP animation (espresso stream, rising crema with glow, steam particles, milk, rosetta latte art, logo ring drawing itself). A slot remains: `cafe.hero.video` in `src/content/cafe.ts`.
- **Intro rules:** plays on the first visit only (localStorage `mm-intro`), with Skip intro. Hidden start states are CSS-gated on JS + motion allowed + first visit, with an 8s failsafe that reveals everything if scripts fail. Reduced motion shows the finished latte with no animation.
- **Scroll scene:** on desktop the hero pins, and the cup shrinks to the side while five drink-type cards slide in one by one. On mobile and with reduced motion, the same cards are a swipe row.
- **Cart:** one external store with versioned localStorage (survives a refresh), validated on load. The WhatsApp message follows the brief's format exactly. A QR table number (`/menu/?table=5`) is kept per tab in sessionStorage and replaces the address field.
- **Reviews:** four clearly labelled "Sample review" cards. No rating totals invented.
- **Schema:** the CafeOrCoffeeShop JSON-LD with menu and hours is implemented, but switched off while `demo: true` (fictional business), and `noindex` is set.

## Showcase (apps/showcase)
- **Purpose:** Dhruv's own sales site. Every price, step and promise comes from the Showcase brief; nothing else is invented.
- **Palette:** one violet hue (`v-50` to `v-950`) and one marigold accent (`#ffb703`), used only on "Get a free preview" WhatsApp buttons. Violet keeps it away from the client demos' colours (coffee, teal, ember), so the demos stand out inside the phone frames.
- **Type:** Inter Tight (display, 800–900, tight tracking) + Inter (body). Plain and confident, as an agency site should be. The personality lives in the demos.
- **Hero:** counter intro curtain on the first visit of each tab (sessionStorage `ds-intro`), the headline rises word by word, and two floating phones show the real clinic and café screenshots.
- **Demo gallery:** phone mockups (`PhoneFrame` from `packages/ui`) with real full-length screenshots that scroll inside the screen on hover or when in view. Clinic links to its live URL. Café and gym show `[ADD … DEMO URL]` until deployed. Restaurant, salon and brand are listed as "coming soon", not faked.
- **Design styles:** all 21 styles from the Design styles brief as live tiles, grouped. Each tile renders the same sample card in its own style. Colour tone picker (8 presets + hue slider) recolours every tile live via oklch CSS variables. "Mix two styles" puts two styles side by side on one card.
- **Packages:** Starter ₹6,000 (was ₹8,000), Business ₹10,000 (was ₹12,000), Pro from ₹20,000, as in the brief. Add-on and maintenance prices were not in the briefs, so they show `[ADD PRICE]` rather than an invented number.
- **Requirements form:** builds a WhatsApp message (business, type, style, package, pages, deadline, notes) and opens wa.me/919999999999. Nothing is sent to a server.
- **About:** B.Tech IT student, intern at Godrej, patent filed, ~20 hackathons. The photo is a named placeholder (`public/placeholders/dhruv.webp`).
- **Tailwind + shared package:** Tailwind 4 does not scan `packages/ui` on its own, so the PhoneFrame classes were missing (phones rendered as lines). Fixed with `@source "../../../../packages/ui/src";` in every app's globals.css.

## Gym demo (apps/gym)
- **Why a gym:** the brief's Build 3 says to build the gym if the clinic already exists. The clinic lives in `site/`, so `apps/clinic` was not recreated.
- **Name:** "Forge 83 Strength Club" (made up; 83 from the 400083 Vikhroli PIN). Demo WhatsApp 919999999999.
- **Style:** dark premium + kinetic typography. One ember hue (`em-50` to `em-950`) and one ice-blue accent (`#7ee0ff`) used only on "Book a free trial" WhatsApp buttons.
- **Type:** Big Shoulders (condensed, 800–900, uppercase) for display, with outlined words for contrast, and Archivo for body.
- **Hero:** first-visit flash intro ("Lift. Sweat. Repeat.", localStorage `gym-intro`, Skip intro button). Headline lines rise in via CSS, so content is visible with JS off or reduced motion. On scroll the three lines drift in opposite directions, the SVG weight plate spins and the class strip slides (GSAP scrub, motion-OK only).
- **Sample data:** every number (stats, prices, member progress) carries a visible "Sample data" / "Sample prices" / "Sample member data" tag. The results section says real results only appear with written member consent. No reviews were added: there were none to use, and no ratings are invented.
- **Charts:** member progress uses SVG line charts drawn on scroll. Stats use bars, dots and a ring. All are ember shades only.
- **Palette naming bug:** the palette was first named `e`, but Tailwind reads `border-e-400` as a 400px inline-end border, which smeared the timetable. Renamed to `em` throughout.
- **Contrast:** white text on `em-500` was 3.7:1, so selected states and badges use `em-600` (5.3:1). Lighthouse accessibility is 100.
- **Timetable:** Framer layout animation only switches on after the first filter click, so nothing animates on load.

## Round 2: real media, cinematic motion, new demos
- **Media source:** Mixkit (free, Mixkit License, no attribution required; credited anyway in each app's `public/media/CREDITS.md`). Unsplash search and Pexels pages block automated fetches, so footage and stills are Mixkit clips plus frames pulled from them. No real business, brand, logo or celebrity appears. All people shown are stock models, never presented as real staff.
- **Media pipeline:** ffmpeg (crop, grade, crf 27–30, no audio, `+faststart`) and sharp (WebP q72–78). Each site's footage is graded to its palette, so stills and video look like one shoot.
- **Video rules:** muted, looped, `playsInline`, `preload="metadata"`. Video only plays when motion is allowed and it is on screen; it fades in on `loadeddata` over a preloaded WebP poster. Under reduced motion the poster stays.
- **GSAP lesson:** when CSS already holds `transform: translateY(115%)` as a hidden start state, GSAP reads it as px `y` and leaves it there after animating `yPercent`. Always set `{ y: 0, yPercent: … }` together. (This made the café name invisible after the intro.)

### Café, cinematic hero
- Real latte pour (Mixkit 41858). Wide 1600px cut for desktop and a portrait crop for phones, chosen with `<source media>`.
- First-visit intro: letterbox bars, the frame fades up, the name rises letter by letter out of blur, then the bars open. Warm dust motes (canvas), film grain, vignette, light leak and a slow push-in.
- On scroll (desktop, motion allowed) the film card shrinks and slides to the left with rounded corners while the café description writes itself in word by word on the right. Mobile, reduced motion and no-JS get the same description as a normal section with a latte photo.
- Real photos replace the illustrations in Gallery, Story and Instagram.

### Gym, film hero
- Battle-rope clip in a 4:5 film card with ember sparks and grain. The weight plate becomes a badge (top-right on phones so it never covers the caption).
- Coach portraits and the four facility tiles use graded stills.

### Restaurant (apps/restaurant) "Kesar & Koyla", Powai
- Palette `wine` with a brass accent (`#e0a63a`) on the reserve/order WhatsApp buttons only. Fonts: Cormorant Garamond + Manrope.
- Fire footage hero with embers and a letterbox intro (`rs-intro`). Pinned horizontal signature dishes (1024px and up), a 24-item menu with veg filter and a WhatsApp order cart (`kk-cart`, `?table=`), a reservation builder with a message preview, room gallery, story, private dining, sample reviews, order online, and visit.

### Salon (apps/salon) "Fringe & Fable", Bandra West
- Light soft-luxury theme. Palette `blush`; plum `#4a1c3c` only on the WhatsApp booking button. Fonts: Bodoni Moda + DM Sans. The arch is the recurring shape.
- CSS-only curtain intro (`sl-intro`). Blow-dry footage in a tall arch. Service tabs, and an appointment builder: services, stylist, next 10 days (closed day greyed out), slots that fit the whole appointment before closing, live WhatsApp preview. Also stylist cards with tilt, a pinned lookbook (1024px and up, swipe rail below), bridal packages, hygiene, sample reviews, and visit.
- Wording that would be an invented claim was removed ("Most booked", "usually within the hour"). All prices are "Sample prices".

### Tracker (apps/tracker) "Ledger", private
- Dhruv's own clients-and-money app. It is not a client demo and is not linked from the showcase.
- Static, single-user. All data lives in this browser's localStorage (`dsw-ledger`), with versioned schema, validation on load and import, JSON and CSV backup, and noindex/no-referrer. No server, no analytics. If deployed, put it behind Cloudflare Access, since it has no login.
- Money rules: project value = price + add-ons. Maintenance is recurring income and does not count toward a project. Outstanding applies from Building onwards unless the client is Lost. The year is the Indian financial year (Apr–Mar), and "today" is Asia/Kolkata.
- Package presets are copied from the showcase content (not imported), so the two apps build independently.
- Receipts say "payment receipt, not a tax invoice". Sample data is opt-in, labelled on every page, and removable on its own.

### Showcase, round 2
- New **showreel** after the hero: real 1280×800 first screens of all five demos in a browser frame. Each slide wipes in from the right with a slow push and a light sweep, and tabs show progress. It pauses on hover/focus and off screen, and never auto-advances under reduced motion.
- Hero phones become a three-phone fan (restaurant, café, salon) with mouse parallax and a pointer spotlight. Gallery cards tilt toward a mouse pointer with a soft glare (not on touch, not under reduced motion).
- Restaurant and salon are now real gallery entries with `[ADD … DEMO URL]` until deployed. Personal brand stays "coming soon".
- `scripts/demo-shots.mjs` hides fixed bottom bars before the full-page capture (they used to land mid-image). `scripts/desk-shots.mjs` captures the desktop reel frames.

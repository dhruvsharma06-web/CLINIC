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

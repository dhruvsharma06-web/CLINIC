# Progress

Read this first, then `decisions.md`, then the screenshots in `docs/screenshots/`.

## Done
| App | Folder | Port | What it is |
| --- | --- | --- | --- |
| Clinic | `site/` | 3000 | Movewell Physio Studio: 3 pages, 3D body explorer, booking builder, 26 E2E tests |
| Café | `apps/cafe` | 3001 | Mocha Mohalla: cinematic real-pour hero that slides aside for the description, menu, WhatsApp cart, QR menu |
| Showcase | `apps/showcase` | 3002 | Your sales site: showreel of all demos, phone gallery, 21 design styles, packages, requirements form |
| Gym | `apps/gym` | 3003 | Forge 83: film hero with sparks, plans, coaches, timetable, free trial |
| Restaurant | `apps/restaurant` | 3004 | Kesar & Koyla: fire hero, signature dishes, full menu + cart, table booking |
| Salon | `apps/salon` | 3005 | Fringe & Fable: arch hero, services, appointment builder, lookbook, bridal |
| Tracker | `apps/tracker` | 3006 | Ledger: private clients, payments, pipeline, renewals, receipts (data stays in your browser) |

Every app passes types, lint and build, has no horizontal overflow at 360px, and shows no page errors in the screenshot runs. All media is free Mixkit footage and stills, listed in each app's `public/media/CREDITS.md`.

## How to run
```
npm install                          # once, at the repo root
npm run dev -w apps/<name>           # dev server on the port above
npm run build -w apps/<name>         # static export to apps/<name>/out
npx serve apps/<name>/out -l <port>  # preview the static build
```
Tracker: open `http://localhost:3006/?sample=1` to load sample data, or start empty and add your own clients. Export a backup from Settings every week.

## Next (needs your OK)
- Deploy café, gym, restaurant, salon and showcase to Cloudflare Pages, then replace the `[ADD … DEMO URL]` values in `apps/showcase/src/content/site.ts`.
- Deploy the tracker only behind Cloudflare Access (it has no login), or just run it locally.
- Check each site on a real mid-range phone (video smoothness, WhatsApp hand-off).

## Placeholders you must fill
- **Showcase** (`apps/showcase/src/content/site.ts`): add-on and maintenance prices (`[ADD PRICE]`), the four demo URLs, your photo (`public/placeholders/dhruv.webp`, then set `about.photo`), and your real WhatsApp number (currently the demo 919999999999).
- **Every client demo** (`src/content/*.ts` in each app): all business facts are sample data for fictional businesses. For a real client, swap the name, address, hours, prices, staff, reviews, WhatsApp and phone, and the stock media for their own photos and video, then set `demo: false` to drop the sample tags and allow indexing.
- **Tracker:** fill your profile (name, UPI ID, phone, sign-off) in Settings so receipts and reminders are complete.

# What the client must provide before launch

Everything below lives in `site/src/content/clinic.ts`. Until filled, each value renders as a highlighted `[ADD …]` tag, so nothing can slip into a client preview unnoticed. No number, review or qualification is ever invented.

| Field in clinic.ts | What to ask for (brief Part 1/2) | Where it shows |
|---|---|---|
| `name`, `shortName` | Clinic name exactly as it should appear | Top bar, footer, page title, share image, schema |
| `locality`, `city` | Area + city | Hero eyebrow, page title, schema |
| `doctor.name`, `degrees`, `specialisation` | Doctor's full name, degrees (BPT/MPT…), specialisation | Hero chip, About |
| `doctor.registrationNo` | Medical council registration no. | About, footer |
| `doctor.note` | One-line personal note | About |
| `doctor.photo` | Real, well-lit photo → put in `site/public/`, set the path | About (neutral illustration until then; never stock) |
| `stats.yearsExperience`, `stats.sinceYear` | Years of experience, year the clinic opened | Hero ring + "Since" tile, About |
| `stats.googleRating`, `stats.googleReviewCount` | From their Google Business profile | Hero chip, Reviews tile, schema `aggregateRating` |
| `reviews[]` | 3–5 real Google reviews **with permission** (name, text, rating) | Reviews |
| `fees.show`, `fees.consultationFrom` | Show fees? Amount | FAQ fee tile |
| `contact.whatsapp`, `contact.phone`, `phoneDisplay`, `email` | Booking WhatsApp no., call no., email | Every Book/Call button, sticky bar, footer |
| `address.*` | Street, landmark, PIN, Google Maps link, **embed src** (Share → Embed a map), parking/lift/wheelchair access | Visit, footer, Directions |
| `hours[]` | Exact timings per day incl. breaks, Sunday (`"10:00–13:00, 17:00–21:00"` or `"Closed"`) | Visit table (today highlighted), schema |
| `homeVisits.offered`, `areas`, `days` | Home visits? Which areas, which days | Home visits section (hidden if `offered: false`) |
| `treatments[]` | Doctor's own top 6–8 treatments, one line each — currently generic, marked `[CONFIRM WITH CLIENT]` | Treatments grid, pain finder |
| `whyUs[]` | 3 facts backing "why choose us" | Why choose us |
| `faq[].a` | Answers: fees, what to bring, session length, home visits, insurance | FAQ |
| `social.*` | Instagram, Facebook, Google profile, Google reviews link, Practo | Footer, Reviews link, schema `sameAs` |
| `site.url` | Final domain | Canonical URL, sitemap, robots, share-image URLs |

## Copy written for the preview (confirm or replace)
- Hero tagline: "Move without pain again." (`clinic.tagline`)
- About title: "Care that starts with listening" (`sections/About.tsx`)
- Why-us title: "Care you can trust" (`sections/WhyUs.tsx`)
- Home visits line: "Can't travel? We come to you." (`sections/HomeVisits.tsx`)
- Steps: "Message us on WhatsApp or call." / "A full check of your pain and movement." / "A plan made for you." (`sections/Steps.tsx`)

## Re-theme for this client
Change only the `--brand-*` and `--accent-*` values at the top of `site/src/app/globals.css` (keep white text on the accent at ≥4.5:1 contrast).

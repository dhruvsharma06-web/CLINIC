# Clinic site

Static Next.js site (`output: "export"`). `npm run build` writes the deployable site to `out/`.

## Develop

```
npm install
npm run dev          # http://localhost:3000
```

## Check before showing the client

```
npx tsc --noEmit     # types
npm run lint         # lint
npm run build        # static export to out/
npx playwright test  # 17 E2E checks: button map, pain finder, 44px targets, 360px overflow,
                     # reduced motion, no-JS, mobile menu, metadata assets + screenshots in ../screenshots
npx serve out -l 4173   # preview the exact files that will be deployed
```

All client facts live in `src/content/clinic.ts`; see `../docs/placeholders.md` for the full list.
Before launch, set `clinic.site.url` in `src/content/clinic.ts` (used by `sitemap.xml` and `robots.txt`) and fill every `[ADD ...]` placeholder.

## Deploy: Cloudflare Pages

- Root directory: `site`
- Build command: `npm run build`
- Build output directory: `out`
- Environment variable: `NODE_VERSION` = `22` (or any version Next 16 supports, 20.9+)
- Headers come from `public/_headers` (copied into `out/`).

## Deploy: Vercel

- Root directory: `site`
- `vercel.json` sets framework to none, build command `npm run build`, output directory `out`, and the security/cache headers.

## Headers

The share image (`/og.png`) and iOS icon (`/apple-touch-icon.png`) are generated at build time by route handlers whose paths end in `.png`, so hosts serve the right content type without overrides.

Both `public/_headers` and `vercel.json` set nosniff, Referrer-Policy, X-Frame-Options DENY, Permissions-Policy, a CSP (self + inline scripts/styles, Google Maps iframe allowed) and immutable caching for `/_next/static/*`. Keep the two files in sync. If you add third-party embeds or analytics, extend the CSP in both.

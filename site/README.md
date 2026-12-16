# Clinic site

Static Next.js site (`output: "export"`). `npm run build` writes the deployable site to `out/`.

## Develop

```
npm install
npm run dev
```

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

Both `public/_headers` and `vercel.json` set nosniff, Referrer-Policy, X-Frame-Options DENY, Permissions-Policy, a CSP (self + inline scripts/styles, Google Maps iframe allowed) and immutable caching for `/_next/static/*`. Keep the two files in sync. If you add third-party embeds or analytics, extend the CSP in both.

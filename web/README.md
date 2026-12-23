# jeanzhu.com - Next.js draft (dark + gold)

First design draft of a rebuild with Next.js (App Router), TypeScript, Tailwind CSS and shadcn/ui.
The existing static site in the repo root is untouched.

Routes: `/` (English), `/zh` (Simplified Chinese), `/zh-hant` (Traditional Chinese), plus
`/home-search`, `/zh/home-search`, `/zh-hant/home-search` (client-side IDX search; see below).
Copy lives in `lib/content.ts`; design tokens in `app/globals.css`.

## Run

```
cd web
npm install
npm run dev            # http://localhost:3000
npm run lint
npm run build && npm start
```

## Configuration (see `.env.example`)

Build-time `NEXT_PUBLIC_*` variables:

- `NEXT_PUBLIC_API_BASE_URL` - IDX API, default `http://127.0.0.1:18000` (same as root `config.js`).
  If `/api/listings` does not respond, the search falls back to a Zillow search.
  A loopback API is proxied same-origin through a Next rewrite (local preview only); a public API host must allow CORS.
- `NEXT_PUBLIC_LEGACY_BASE_URL` - base for Buyers / Sellers placeholder links (default live site).
- `NEXT_PUBLIC_SITE_URL` - canonical / hreflang base.

## Legacy URL redirects

`next.config.ts` permanently redirects `/zh.html`, `/zh-hant.html`, `/index.html` and the old stubs
(`/home-value`, `/sold-homes` -> `/your-home-value`; `/mortgage-tools` -> `/contact`;
`/setup-property-alerts` -> `/property-alert`; `/compass-concierge`, `/sample-page` -> `/`).
The `/your-home-value` (embeds the CloudCMA widget iframe), `/contact` and `/property-alert` targets are ported\n(also under `/zh` and `/zh-hant`; copy in `lib/pages-content.ts`, components in `components/info-pages.tsx`).

`/buyers` and `/sellers` (legacy `/why-list-with-jean`, redirected) are ported too; copy in `lib/guide-content.ts`,\ncomponents in `components/guide-pages.tsx`. zh and zh-hant strings there are self-translated drafts.\n\n## IDX compliance

The Bay East / CCAR / bridgeMLS disclaimer and logo from the old Home Search page are shown on every
Home Search page (`components/idx-disclosure.tsx`). Keep that text in English and unmodified.

## Self-hosting

- `next start` (above), or the standalone server: `npm run build && node .next/standalone/server.js`
  (copy `public` and `.next/static` next to it).
- Docker: `docker build -t jzweb .` then `docker run -p 3000:3000 jzweb`
  (pass `--build-arg NEXT_PUBLIC_API_BASE_URL=...` to override).
- Static export is possible (`output: "export"` in `next.config.ts`; no server features are used yet),
  but is not enabled.

The draft is `noindex`.

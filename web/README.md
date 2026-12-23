# jeanzhu.com - Next.js draft (dark + gold)

First design draft of a rebuild with Next.js (App Router), TypeScript, Tailwind CSS and shadcn/ui.
The existing static site in the repo root is untouched.

Routes: `/` (English), `/zh` (Simplified Chinese), `/zh-hant` (Traditional Chinese).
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
  If `/api/listings` does not respond, the search bar falls back to a Zillow search.
- `NEXT_PUBLIC_HOME_SEARCH_URL` - where the search bar hands off (default live Home Search).
- `NEXT_PUBLIC_LEGACY_BASE_URL` - base for Buyers / Sellers placeholder links (default live site).
- `NEXT_PUBLIC_SITE_URL` - canonical / hreflang base.

## Self-hosting

- `next start` (above), or the standalone server: `npm run build && node .next/standalone/server.js`
  (copy `public` and `.next/static` next to it).
- Docker: `docker build -t jzweb .` then `docker run -p 3000:3000 jzweb`
  (pass `--build-arg NEXT_PUBLIC_API_BASE_URL=...` to override).
- Static export is possible (`output: "export"` in `next.config.ts`; no server features are used yet),
  but is not enabled.

The draft is `noindex`.

# StreamNow

Cinematic discovery UI built with Next.js 15 App Router, TypeScript, Tailwind CSS v4 and Zustand.

## Quick start

1. Install Node.js 20.9+.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local` and add a TMDB API Read Access Token as `TMDB_API_KEY`.
4. Run `npm run dev` and open http://localhost:3000.

## Scripts

- `npm run dev` — local development
- `npm run build` — production build
- `npm run lint` — ESLint
- `npm run typecheck` — TypeScript checks

## Architecture

- `src/lib/tmdb.ts`: server-side TMDB fetch helpers with 30-minute Next.js revalidation.
- `src/app/api/search`: server proxy for search; API credentials never reach the browser.
- `src/lib/providers.ts`: typed provider registry for Storm, Kuro, Flux, Forge, Helix, Ember, Kite and Nimbus.
- `src/store/useAppStore.ts`: persisted watchlist and preferred provider selection.
- `src/app/styleguide`: visual tokens and component reference.

## Playback provider setup

Provider names are adapter slots, not bundled streams or claims of working availability. Implement a provider adapter only for a service you own or are explicitly authorized to integrate. Keep credentials server-side, validate destination origins, and respect provider terms, regional rights and user subscriptions. Do not accept arbitrary iframe URLs from untrusted clients. StreamNow does not host, scrape, proxy or provide unauthorized streams.

## Environment

| Variable | Required | Purpose |
|---|---|---|
| `TMDB_API_KEY` | Yes for catalog data | TMDB API Read Access Token |
| `NEXT_PUBLIC_APP_URL` | No | Canonical URL for metadata |

Metadata and images are supplied by TMDB. This product is not endorsed or certified by TMDB.

## Deploy

Import the repository into Vercel, set the environment variables above, and deploy. The included `vercel.json` uses Next.js defaults.

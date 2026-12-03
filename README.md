# StreamNow

Cinematic discovery UI built with Next.js 15 App Router, TypeScript, Tailwind CSS v4 and Zustand.

## Quick start

1. Install Node.js 20.9+.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local` and add your OMDb API key as `OMDB_API_KEY`.
4. Run `npm run dev` and open http://localhost:3000.

Get an API key from [OMDb](https://www.omdbapi.com/apikey.aspx).

## Scripts

- `npm run dev` — local development
- `npm run build` — production build
- `npm run lint` — ESLint
- `npm run typecheck` — TypeScript checks

## Architecture

- `src/lib/tmdb.ts`: legacy filename; contains the server-side OMDb client and data mapping.
- `src/app/api/search`: server proxy for search; API credentials never reach the browser.
- `src/lib/providers.ts`: provider adapter placeholders for authorized services only.
- `src/store/useAppStore.ts`: persisted watchlist and preferred provider selection.

## OMDb limitations

OMDb supports title search, IMDb-ID lookup, basic movie/series metadata, ratings and posters. It does not provide trending/popular lists, genre discovery, or the same detailed TV season/episode catalog as TMDB. The homepage sections therefore use sample title searches, and the anime page uses a small set of explicit title searches rather than claiming genre-based discovery. Poster availability depends on the OMDb response and API plan.

## Playback provider setup

Provider names are adapter slots, not bundled streams or claims of working availability. Implement a provider adapter only for a service you own or are explicitly authorized to integrate. Keep credentials server-side, validate destination origins, and respect provider terms, regional rights and user subscriptions. Do not accept arbitrary iframe URLs from untrusted clients. StreamNow does not host, scrape, proxy or provide unauthorized streams.

## Environment

| Variable | Required | Purpose |
|---|---|---|
| `OMDB_API_KEY` | Yes for catalog data | OMDb API key |
| `NEXT_PUBLIC_APP_URL` | No | Canonical URL for metadata |

OMDb data and images are supplied by the Open Movie Database. See its [API documentation](https://www.omdbapi.com/).

## Deploy

Import the repository into Vercel, set the environment variables above, and deploy. The included `vercel.json` uses Next.js defaults.

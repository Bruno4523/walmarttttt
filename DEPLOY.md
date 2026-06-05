# Deploying to Vercel

This is a TanStack Start (SSR React) app configured to build for Vercel
using Nitro's `vercel` preset.

## Option A — Deploy from Git (recommended)

1. Push this folder to a GitHub/GitLab/Bitbucket repo.
2. In Vercel, "Add New… → Project" and import the repo.
3. Vercel auto-detects the settings from `vercel.json`:
   - Install command: `npm install`
   - Build command:   `npm run build`
   - Output directory: `.vercel/output`
   - Framework preset: Other (none)
4. Click Deploy. No extra configuration needed.

## Option B — Deploy with the Vercel CLI

```bash
npm install
npm run build          # produces .vercel/output (Build Output API v3)
npx vercel deploy --prebuilt
```

## Environment variables

- Client-exposed values must be prefixed `VITE_` (see `.env.example`).
- Server-only secrets (no prefix) are read at request time in
  `src/lib/config.server.ts`. Add them in Vercel → Project → Settings →
  Environment Variables.

## Notes

- Node runtime is pinned to `nodejs22.x` for the SSR function.
- `.npmrc` sets `legacy-peer-deps=true` so the install resolves cleanly.

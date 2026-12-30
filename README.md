# Student Web Solutions

One-page site for Student Web Solutions: our apps, our websites and capstone systems, and a link to
the Facebook page.

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · fully static, no database.

Ported from the Laravel 12 + Inertia 2 app at `D:\boilerplate\StudentWebSolutions`.

## Getting started

```bash
npm install
npm run dev                    # http://localhost:3000
```

## Scripts

| Command | Does |
|---|---|
| `npm run dev` | dev server |
| `npm run build` | production build |
| `npm start` | serve the production build |
| `npm run lint` | eslint |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run format` | prettier |

## Editing the site

Everything the homepage lists is in **`content/home.ts`**: `OFFERS`, `TOP_APPS` (the six
banners on the first screen), `APPS` and `SYSTEMS`. Edit it, commit and redeploy. Each app needs a
1600x800 banner in `public/assets/apps` and a square icon in `public/assets/apps/icons`.

List only our own work. Client and employer sites do not belong here.

The Facebook, TikTok and GitHub links are in `lib/site.ts`.

`/capstone` and `/services` redirect to the homepage (`next.config.ts`). Their old pages are still in
the repo but nobody can reach them.

## Environment

| Variable | Required | Purpose |
|---|---|---|
| `CLARITY_API_TOKEN` | optional | only the analytics proxy uses it |

## Deploying

Static output, so anywhere works — Vercel included. Vercel Web Analytics and Speed Insights are
already wired into the root layout and start reporting once deployed there.

## Contributing

`CLAUDE.md` documents the architecture and the places where this port deliberately differs from
the Laravel original.

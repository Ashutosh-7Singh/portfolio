# Portfolio — Ashutosh Singh

Professional portfolio: Next.js 16 + TypeScript + Tailwind CSS v4. Dark-first premium theme with light mode.

## Content

All site content lives in `data/` — no CMS needed:

- `data/site.ts` — profile, stats, skills, experience, certifications, learning section
- `data/projects.ts` — the four product case studies (Palmora Hotels, FleetPulse, TerraGrid, SkillFolio)

Edit those two files to change the whole website. Case study pages are statically generated
(`generateStaticParams`) from `data/projects.ts`.

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm start
```

## Deploy to Vercel

1. Push this repo to GitHub.
2. [vercel.com](https://vercel.com) → **Add New → Project** → import the repo.
3. Framework preset `Next.js` is auto-detected. Deploy.
4. Every push to `main` deploys production; every PR gets a preview URL.

## Environment variables

| Variable | Purpose | Default |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical URL used in metadata, sitemap, robots, OG | `https://ashutosh-singh.vercel.app` |

Set it to your real domain after deployment.

## Design notes

- Dark is the default theme; the toggle persists via `localStorage`.
- Product repos are intentionally not linked — the portfolio presents work on its own terms.
- Design tokens (colors, fonts) live in `app/globals.css` (`@theme inline`).
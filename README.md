# Ajibade Omotola — Data Analyst portfolio

Next.js (App Router) + Tailwind CSS site, deployed on Vercel.

## Getting started

```bash
cp .env.example .env.local   # then fill in the values
npm install
npm run dev                  # http://localhost:3000
```

## Environment variables

| Variable | Where it's used | Notes |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | canonical URL, Open Graph, sitemap | e.g. `https://omotola-portfolio.vercel.app` |
| `NEXT_PUBLIC_SUPABASE_URL` | projects list (server) + admin page | Supabase → Project Settings → API |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | projects list (server) + admin page | anon / publishable key |
| `FORMSPREE_FORM_ID` | contact form (server action) | the ID after `/f/` in your Formspree endpoint; never sent to the browser |

On Vercel add the same keys under **Project → Settings → Environment Variables** for Production and Preview, then redeploy.

**About the Supabase key:** the homepage fetches projects on the server, so the key isn't in its JavaScript. The admin page has to talk to Supabase from the browser (sign-in and file uploads up to 50 MB), so the anon key is included in that page's bundle. That's how Supabase anon keys are designed to work; what actually protects the data is Row Level Security. Make sure RLS allows public `select` on `projects` and `experiences` only, and insert/update/delete plus storage writes only for signed-in users.

The old key is still in this repo's git history. Rotating it is optional for an anon key; if you want to, generate a new key in Supabase (API settings), update `.env.local` and Vercel, and redeploy.

If Supabase isn't configured or can't be reached, the site falls back to the built-in project list in `src/lib/projects.ts`.

## Editing content

- Text (bio, experience, skills, certifications, links): `src/content/site.ts`
- Featured projects and the fallback list: `src/lib/projects.ts` (`FEATURED_IDS`, `FALLBACK_PROJECTS`)
- Colours and theme tokens: `src/app/globals.css`
- CV and photo: `public/`

## Managing projects

Projects live in the Supabase `projects` table and work experience in `experiences` (create it once by running `supabase/migrations/20261216000000_experiences.sql` in the Supabase SQL Editor; until then the site shows the work entry from `src/content/site.ts`). NYSC, certifications and education are still edited in `src/content/site.ts`. The admin page is at `/admin` (sign-in required; not indexed by search engines). Changes appear on the site within about a minute (both lists are cached with `cacheLife("minutes")`).

## Scripts

- `npm run dev` – local dev server
- `npm run build` – production build
- `npm run lint` – ESLint

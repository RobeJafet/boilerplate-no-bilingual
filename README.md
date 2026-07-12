# ENLACE Boilerplate (Next.js + Sanity)

Template monorepo-style for client sites: Next.js App Router, embedded Sanity Studio, live preview, and a section-based page builder.

## Stack

- Next.js 16 (App Router)
- Sanity Studio v5 (`/studio`)
- `next-sanity` (Live Content API + Visual Editing)
- Tailwind CSS 4
- pnpm

## Start a new project from this template

### 1. Create the repo (GitHub Template)

This repo is meant to be a **GitHub Template**. Once published:

1. Open the repo on GitHub → **Use this template** → **Create a new repository**
2. Clone your new repo
3. Install and set up:

```bash
pnpm install
pnpm setup
pnpm dev
```

`pnpm setup` will:

- Create a **new Sanity project + dataset**
- Create an **editor API token**
- Add **CORS** for your site URL (default `http://localhost:3000`)
- Write `.env.local`
- Seed **singleton** documents (`home`, `header`, `footer`)

Non-interactive example:

```bash
pnpm setup --name "Cliente X" --org <sanity-org-id> --dataset production
```

Flags: `--name`, `--org`, `--dataset`, `--site-url`, `--force`, `--skip-singletons`.

### 2. Publish this repo as a template (one-time)

Requires a working `gh` login (`gh auth login`). This repo currently has **no git remote**.

```bash
# Commit your work first, then:

# Create the remote and push (adjust org/name as needed)
gh repo create ENLACE/boilerplate-no-bilingual --private --source=. --remote=origin --push

# Mark it as a GitHub Template
gh api repos/ENLACE/boilerplate-no-bilingual -X PATCH -f is_template=true
```

After that, anyone on the org can use **Use this template** on GitHub.

## Local development (existing env)

```bash
pnpm install
cp .env.example .env.local   # or use values from pnpm setup
pnpm dev
```

- Site: [http://localhost:3000](http://localhost:3000)
- Studio: [http://localhost:3000/studio](http://localhost:3000/studio)

## Environment variables

See [`.env.example`](./.env.example).

| Variable | Required | Purpose |
|----------|----------|---------|
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | Yes | Sanity project id |
| `NEXT_PUBLIC_SANITY_DATASET` | Yes | Dataset name (usually `production`) |
| `SANITY_API_TOKEN` | Yes | Live preview / draft mode / writes |
| `NEXT_PUBLIC_SITE_URL` | Yes | Canonical site URL (used for Studio stega URL too) |
| `NEXT_PUBLIC_IS_LIVE` | No | `development` → robots noindex; `production` → normal SEO |
| `SANITY_REVALIDATE_SECRET` | For webhooks | Auth for `/api/revalidate/path` |
| `NEXT_PUBLIC_SANITY_API_VERSION` | No | Defaults in `sanity/env.ts` |

## Useful scripts

```bash
pnpm setup                 # new Sanity project + .env.local + singletons
pnpm create:singletons     # seed home / header / footer
pnpm new:section hero      # scaffold a section module
pnpm dev
pnpm build
pnpm lint
```

## Project layout

```
app/
  (frontend)/     # Public site
  (cms)/          # Studio + draft/revalidate API routes
sanity/           # Schema, client, presentation, structure
sections/         # Page builder sections (registry-driven)
components/       # Shared UI
config/singletons # Singleton document config
scripts/          # setup + new-section scaffolder
```

## Sections

Scaffold a section:

```bash
pnpm new:section hero --usableIn=home,page --title="Hero"
```

This creates `sections/hero/` and registers it in `sections/registry.ts`.

You still need to wire the section into Sanity document schemas (`home` / `page` sections fields) and frontend queries when you close the page-builder loop.

## Singletons

Defined in `config/singletons/singletons.ts`. Seed with:

```bash
pnpm create:singletons
```

## Notes

- Do not commit `.env.local`
- Prefer `pnpm setup` over copying another project's Sanity ids
- Studio title and `package.json` name are updated by `pnpm setup`

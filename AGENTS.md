# AGENTS.md

Bun + React portfolio site (no bundler in dev — `Bun.serve` imports `src/index.html` directly). TypeScript strict mode. Indentation: tabs.

## Commands

- `bun i` — install (Bun only; `bun.lock`)
- `bun run dev` — dev server with HMR (`bun --hot src/index.ts`)
- `bun run build` — bundle to `dist/` (inlines `BUN_PUBLIC_*` env vars, defines `NODE_ENV=production`)
- `bun run start` — production server from source (`NODE_ENV=production bun src/index.ts`)
- Typecheck: `bunx tsc --noEmit` (no script exists; there are no tests or linters)

## Architecture

- `src/index.ts` — the entire server: routes `/` (HTML import) and `/teapot`; everything else hits the `fetch` handler which serves `src/errors/<status>.html`.
- `src/frontend.tsx` — React entry (boot animation → `Portfolio.tsx`). `src/components/` holds all components and data (glossary, places, projects).
- **Do not add a `"/*": index` catch-all route** — unmatched paths must fall through to the `fetch` handler so dotfile paths (`.env`, `.git`) get 403 and malformed URLs get 400/414.
- Site is read-only: non-GET/HEAD requests must keep returning 405.
- Bilingual FR/EN via `Lang.tsx`; animation/tutorial preferences persist client-side. Respect `prefers-reduced-motion` (the intro can be disabled).

## Env vars

- `BUN_PUBLIC_TURNSTILE_SITE_KEY` is injected at build/serve time and must be referenced as the **literal** `process.env.BUN_PUBLIC_TURNSTILE_SITE_KEY` — no destructuring, no dynamic `process.env[name]`, or the substitution silently fails (see `ContactForm.tsx`).
- Bun auto-loads `.env` in dev; copy from `.env.template`. The template's key is Cloudflare's always-passes test key — fine for local dev, never for prod.

## Gotchas

- `AI.md` is a detailed project summary but partly stale: the `api.js` / `gateway.js` Express backend it describes is **not in this repo** (only the frontend lives here). Its "Known loose ends" section lists real pending items (placeholder image paths, missing Turnstile keys).
- Image imports (`*.svg`, `*.png`, …) are typed by `src/components/images.d.ts`.
- `tsconfig.json` uses `verbatimModuleSyntax` (type-only imports need `import type`) and defines the `@/*` → `src/*` alias, though existing code mostly uses relative imports.

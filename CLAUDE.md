# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
pnpm dev          # Start dev server (tsx watch, Vite HMR)
pnpm build        # Vite client build + esbuild server bundle → dist/
pnpm start        # Run production build
pnpm check        # TypeScript type-check (no emit)
pnpm format       # Prettier
pnpm test         # Vitest (server tests only: server/**/*.test.ts)
pnpm db:push      # drizzle-kit generate + migrate
```

Run a single test file: `pnpm vitest run server/reviews.test.ts`

## Architecture

This is a **full-stack TypeScript** app on a single Express server that serves both the tRPC API and the React SPA (via Vite in dev, static files in prod).

### Directory layout

| Path | Purpose |
|------|---------|
| `server/_core/` | Framework wiring: Express entry (`index.ts`), tRPC setup, OAuth, Vite integration |
| `server/routers.ts` | `appRouter` — the single tRPC root router |
| `server/db.ts` | All Drizzle ORM query functions (lazy DB init; safe to run without `DATABASE_URL`) |
| `drizzle/schema.ts` | MySQL table definitions & exported types |
| `shared/` | Isomorphic code: `const.ts` for shared constants, `types.ts` re-exports Drizzle types |
| `client/src/` | React 19 SPA |
| `client/src/data/` | Static data: `coffeeData.ts` (bean catalog + recommendation logic), `blogData.ts`, `affiliateLinks.ts` |

### tRPC procedure tiers

- `publicProcedure` — no auth required
- `protectedProcedure` — requires authenticated user (checked via session cookie → JWT)
- `adminProcedure` — requires `user.role === 'admin'`

The `OWNER_OPEN_ID` env variable auto-promotes that user to admin on upsert.

### Client routing (wouter)

| Route | Component |
|-------|-----------|
| `/` | `Home` — contains the full `CoffeeQuiz` flow |
| `/admin` | `AdminDashboard` — affiliate stats + review moderation |
| `/blog` / `/blog/:slug` | `Blog` / `BlogPost` |

### Quiz flow

`QuizContext` manages multi-step state (6 steps). `getRecommendations()` in `coffeeData.ts` maps `QuizAnswers` to `CoffeeBean[]`. Coffee data (bean catalog, quiz matching logic) lives entirely client-side in `client/src/data/coffeeData.ts`.

### Database

MySQL via Drizzle ORM. Three tables: `users`, `affiliate_clicks`, `coffee_reviews`. Reviews have a moderation workflow: `pending → approved | rejected`. The DB connection is lazily initialised — the app boots without a `DATABASE_URL`.

### Path aliases

| Alias | Resolves to |
|-------|-------------|
| `@/` | `client/src/` |
| `@shared/` | `shared/` |
| `@assets/` | `attached_assets/` |

### Environment variables

`VITE_APP_ID`, `JWT_SECRET`, `DATABASE_URL`, `OAUTH_SERVER_URL`, `OWNER_OPEN_ID`, `BUILT_IN_FORGE_API_URL`, `BUILT_IN_FORGE_API_KEY`

### UI

shadcn/ui components (Radix UI + Tailwind CSS v4) under `client/src/components/ui/`. App is locked to the `"light"` theme (`ThemeProvider defaultTheme="light"`).

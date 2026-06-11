# Copilot Instructions

## Architecture

This is an npm workspaces monorepo with three packages:

- **`packages/shared`** — Course catalog data, TypeScript types, Zod schemas, and a content build pipeline. Both API and frontend depend on this package via workspace linking (`@pm-academy/shared`).
- **`packages/api`** — Express API server (TypeScript, ESM). Handles auth (Microsoft Entra ID / MSAL JWT validation), PostgreSQL persistence, rate limiting, and proxies requests to the Anthropic API for AI personalization and coaching.
- **`packages/frontend`** — React SPA (Vite + TypeScript). Uses MSAL for auth, communicates with the API at `/api`.

## Content Pipeline

Lesson content lives as Markdown files in `packages/shared/content/{course-id}/`. A build script (`scripts/build-content.mjs`) compiles these into `src/generated/content.ts`. This generated file is committed to the repo.

**Important workflow:** After editing any `.md` file in `content/`, run:
```bash
npm run build:content --workspace=@pm-academy/shared
```
CI enforces that generated content matches source via `check:content`.

## Build & Test Commands

```bash
# Install dependencies
npm install

# Run all workspaces in dev mode
npm run dev

# Build all packages
npm run build

# Run tests (vitest, in shared package)
npm test

# Run a single test file
npx vitest run packages/shared/src/__tests__/catalog.invariants.test.ts

# Run tests in watch mode
npm run test:watch --workspace=@pm-academy/shared

# Docker Compose (full stack with PostgreSQL + nginx)
npm run docker:up
```

## Key Conventions

- **ESM everywhere** — All packages use `"type": "module"`. Use `import`/`export`, not `require`.
- **Strict TypeScript** — `tsconfig.base.json` enables `strict: true`. All packages extend it.
- **Types and schemas stay in sync** — `packages/shared/src/types.ts` has TypeScript interfaces; `packages/shared/src/schema.ts` has matching Zod schemas. If you change one, change the other. Catalog invariant tests catch drift.
- **Course structure** — Each course is defined in `packages/shared/src/courses/{course-id}.ts` and exports a `Course` object with modules, lessons, quizzes, and case studies. Courses are registered in `courses/index.ts`.
- **AI prompts** — System prompts for personalization, coaching, and simulation live in `packages/api/src/prompts.ts`.
- **Auth can be disabled** — Set `AUTH_DISABLED=true` (API) and `VITE_AUTH_DISABLED=true` (frontend) for local dev without Entra ID.
- **No test framework in API or frontend** — Only `packages/shared` has tests (vitest). The API and frontend have no test infrastructure currently.

## Environment Variables

Required for local dev: `ANTHROPIC_API_KEY` and `DATABASE_URL` (PostgreSQL). Copy `.env.example` to `.env`. The API reads env vars directly; the frontend uses `VITE_`-prefixed vars.

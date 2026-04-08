# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Artifacts

### Exotic Car Showcase (`artifacts/car-showcase`)
- **Preview Path**: `/`
- **Type**: Pure static HTML/CSS/JS — served by a minimal Node.js `http` server (`server.mjs`), zero build step
- **Description**: Immersive AAA game-style interactive carousel showcase for exotic car dealership "VELOCE" (Template C)
- **Dev command**: `node server.mjs` (reads `PORT` env var, falls back to 3000)
- **Key files**: `index.html` (all markup, CSS, and JS inline), `server.mjs` (static file server)
- **Features**:
  - Absolute black (#000000) background, no grids
  - 3-car horizontal carousel: Lamborghini Temerario, Ferrari F8 Tributo, Porsche 911 GT3
  - Center car: scale 1.0, opacity 1.0, electric-cyan (#00E6FF) radial glow beneath tires
  - Side cars: scale 0.7, opacity 0.4, 2.5px blur
  - CSS `transition: all 0.5s ease-in-out` for all carousel movements
  - Massive car-name watermark (opacity ~0.04) behind active car
  - Dynamic specs row (HP, Top Speed, 0–60) updates on every navigation
  - CONFIGURE NOW (solid cyan, clip-path polygon) CTA
  - EXPLORE DETAILS ghost CTA
  - `<` `>` navigation arrows fixed at far left/right of viewport
  - Keyboard ArrowLeft / ArrowRight support
  - Transparent car effect via `mix-blend-mode: screen` + radial-gradient mask
  - VELOCE navbar with hexagon logo, nav links, EN|AR, LOGIN

### API Server (`artifacts/api-server`)
- **Preview Path**: `/api`
- **Type**: Express.js backend
- **Description**: Shared API server for backend routes

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally
- `pnpm --filter @workspace/car-showcase run dev` — run car showcase locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.

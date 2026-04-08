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
- **Type**: React + Vite (frontend-only, no backend)
- **Description**: Immersive AAA game-style interactive car selection showcase for an exotic car dealership "VELOCE"
- **Features**:
  - Full-screen black stage with perspective floor grid converging to center
  - 3-car cinematic carousel: Lamborghini Temerario, Ferrari F8 Tributo, Porsche 911 GT3
  - Depth-of-field blur/scale/opacity effects on side previews
  - Cinematic spin-on/spin-off CSS animations on car transitions
  - Transparent sticky navbar with logo, nav links, EN|AR, LOGIN
  - "YOU CAN'T HIDE WHO YOU ARE" tagline overlay
  - CONFIGURE NOW (cyan) and EXPLORE DETAILS (ghost) CTAs
  - Geometric < > nav arrows
  - Minimap with glowing car profile thumbnails
  - Car spec overlays (engine, HP, top speed, acceleration)
  - Keyboard arrow navigation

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

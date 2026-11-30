# Mercurius

Mercurius is a React + TypeScript application deployed on Cloudflare Workers.

## Stack

- React 19 + TypeScript
- Vite 8
- Porsche Design System React components (v4.11.0)
- Cloudflare Workers Static Assets
- Vitest + Testing Library
- ESLint

## Local development

Requirements: Node.js >= 22.12 and npm >= 11.6.

```bash
npm install
npm run dev
```

To run the Worker locally after building:

```bash
npm run build
npm run dev:worker
```

The Worker exposes `GET /api/health` and serves the Vite `dist/` output for application routes.

## Quality checks

```bash
npm run check
```

This runs the PDS compliance guard, lint, TypeScript, unit tests, and a production build.

## Cloudflare deployment

- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
- Production branch: `main`
- Worker name: `mercurius`

The Worker serves the generated `dist/` directory through Workers Static Assets. API requests under `/api/*` are handled by `src/worker/index.ts`.

Do not merge the foundation branch into `main` until dependency installation, checks, and preview/staging validation have passed.

## Porsche Design System usage

Porsche Design System v4 is the only approved frontend design system. Use official PDS React components and documented component APIs. Custom CSS, Tailwind, inline styles, visual overrides, and hand-built replacements for available PDS components are prohibited. Feature-level React components may only compose PDS components and implement behavior without defining visual styles. See [the mandatory frontend design rules](docs/FRONTEND_DESIGN_RULES.md).

PDS is a design-system dependency, not an indication that Mercurius is affiliated with or endorsed by Porsche. Use Porsche trademarks, wordmarks, product imagery, and other brand assets only where separately authorized.

## Project structure

```text
src/
  app/
    App.tsx
    App.test.tsx
    providers/
      AppProviders.tsx
  features/
    foundation/
      components/
      data/
      index.ts
  styles.css
  worker/
    index.ts
  main.tsx
  test/
    setup.ts
scripts/
  check-pds-compliance.mjs
docs/
  FRONTEND_DESIGN_RULES.md
```

Feature-specific UI is composed from PDS components. Application providers, domain features, and the Cloudflare Worker entry point are kept in separate layers.

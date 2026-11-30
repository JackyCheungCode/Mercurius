# Mercurius

Mercurius is a React + TypeScript application foundation deployed on Cloudflare Workers.

## Stack

- React 19 + TypeScript
- Vite 8
- Porsche Design System React components (v4.11.0) and official Tailwind theme
- Tailwind CSS 4
- Cloudflare Workers Static Assets
- Vitest + Testing Library
- ESLint

## Local development

Requirements: Node.js >= 22.12 and npm.

```bash
npm install
npm run dev
```

Open the Vite URL printed in the terminal. To run the Worker locally after building:

```bash
npm run build
npm run dev:worker
```

The Worker exposes `GET /api/health` and serves the Vite `dist/` output for all application routes.

## Quality checks

```bash
npm run check
```

This runs lint, TypeScript, unit tests, and a production build.

## Cloudflare deployment

The repository is configured for Cloudflare Workers Builds:

- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
- Production branch: `main`
- Worker name: `mercurius`

The Worker serves the generated `dist/` directory through Workers Static Assets. API requests under `/api/*` are handled by `src/worker.ts`.

Do not merge the foundation branch into `main` until dependency installation, checks, and a preview/staging validation have passed.

## Porsche Design System usage

Porsche Design System v4 is the only approved frontend design system. Use official PDS React components and documented design tokens. Custom UI styling, arbitrary Tailwind styling, visual overrides, and hand-built replacements for available PDS components are prohibited. Feature-level React components may only compose PDS components and implement behavior without defining their own visual styles. See [the mandatory frontend design rules](docs/FRONTEND_DESIGN_RULES.md).

PDS is a design-system dependency, not an indication that Mercurius is affiliated with or endorsed by Porsche. Use Porsche trademarks, wordmarks, product imagery, and other brand assets only where separately authorized.

## Project structure

```text
src/
  app/             # application-level composition (reserved)
  components/      # shared UI components (reserved)
  features/        # domain features (reserved)
  pages/           # route-level screens (reserved)
  services/        # API clients (reserved)
  styles.css       # PDS + Tailwind global styles
  worker.ts        # Cloudflare Worker entry point
  App.tsx          # initial application shell
  main.tsx         # React entry point
```

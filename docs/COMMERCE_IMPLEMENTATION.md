# Mercurius commerce implementation

## Architecture

- Frontend: React 19 + TypeScript + Porsche Design System v4.11.0.
- Edge API: Cloudflare Worker at src/worker/index.ts.
- Persistent commerce data: Cloudflare D1 database mercurius in APAC.
- D1 binding: DB.
- Schema migration: migrations/0001_commerce_schema.sql.

## D1 schema

The first migration creates products, inventory, inventory_movements, vehicles, fitments, customers, orders, and order_items. The database was provisioned in Cloudflare and the schema was applied and verified. Do not insert fabricated fitment records: compatibility data must be validated against manufacturer specifications.

## API

Public:
- GET /api/health
- GET /api/products — published products only.
- GET /api/fitments?make=&model=&year= — catalogue matches; populate and verify the fitment catalogue before relying on results.
- POST /api/orders — creates a pending, unpaid order; unit prices are read from D1, not trusted from the client.

Admin:
- GET|POST /api/admin/products
- PUT|DELETE /api/admin/products/:id
- GET /api/admin/orders
- PATCH /api/admin/orders/:id
- GET /api/admin/customers
- GET /api/admin/inventory
- PATCH /api/admin/inventory/:productId

Admin routes require Authorization: Bearer <ADMIN_API_TOKEN>. Configure the token as a Worker secret; never place it in source code or a client bundle:

    npx wrangler secret put ADMIN_API_TOKEN
    npm run deploy

The admin token is a deployment bootstrap gate, not a complete multi-user identity and role system. Before opening the management workspace to staff, integrate individual authentication and role-based authorization (for example, Cloudflare Access or a dedicated identity provider).

## Current delivery boundary

The storefront loads published products from the public D1 API when the Worker is available, with local sample records as a development fallback. Product create, update and delete actions in the management UI call the protected D1 admin API after the operator enters the Worker secret. Orders, customer and inventory sections are currently management placeholders; their corresponding read/update API endpoints are available but those views still need full operational UI wiring.

Payment processing, shipping rates/labels, tax calculation, transactional email, customer login, and verified vehicle-fitment data are not configured. POST /api/orders records an unpaid pending order only; it does not charge a customer or reserve inventory. Do not enable checkout until a payment provider, stock reservation transaction, order notifications, and operational policies are integrated.

## Design system

Porsche Design System v4 remains the sole approved visual system. Use official PDS React components and documented tokens. Tailwind utilities are limited to layout composition. Do not add custom CSS, arbitrary visual utilities, or alternative component libraries.

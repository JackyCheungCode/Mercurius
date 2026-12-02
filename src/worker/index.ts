interface D1Result<T = Record<string, unknown>> { results?: T[]; success: boolean; meta?: { changes?: number }; }
interface D1Statement {
  bind(...values: unknown[]): D1Statement;
  first<T = Record<string, unknown>>(): Promise<T | null>;
  all<T = Record<string, unknown>>(): Promise<D1Result<T>>;
  run(): Promise<D1Result>;
}
interface D1Database { prepare(query: string): D1Statement; batch<T extends D1Statement[]>(statements: T): Promise<D1Result[]>; }
interface Env { ASSETS: { fetch(request: Request): Promise<Response> }; DB: D1Database; ADMIN_API_TOKEN?: string; }

type ProductInput = {
  id?: string; slug?: string; name?: string; series?: string; description?: string;
  finish?: string; diameter?: string; width?: string; bolt_pattern?: string; offset?: string;
  centre_bore?: string; load_rating?: number | null; price_cents?: number; currency?: string;
  image_url?: string; status?: string;
};

const json = (data: unknown, status = 200) => Response.json(data, { status, headers: { 'Cache-Control': 'no-store' } });
const fail = (message: string, status: number) => json({ error: message }, status);

async function isAdmin(request: Request, env: Env): Promise<boolean> {
  const configured = env.ADMIN_API_TOKEN;
  const supplied = request.headers.get('Authorization')?.replace(/^Bearer\s+/i, '') ?? '';
  if (!configured || !supplied) return false;
  const encoder = new TextEncoder();
  const a = encoder.encode(configured);
  const b = encoder.encode(supplied);
  if (a.length !== b.length) return false;
  let difference = 0;
  for (let index = 0; index < a.length; index += 1) difference |= a[index] ^ b[index];
  return difference === 0;
}

const productColumns = `id, slug, name, series, description, finish, diameter, width,
  bolt_pattern, offset, centre_bore, load_rating, price_cents, currency, image_url,
  status, created_at, updated_at`;

function normalizeProduct(input: ProductInput) {
  const name = String(input.name ?? '').trim();
  const series = String(input.series ?? '').trim();
  const id = String(input.id ?? crypto.randomUUID()).trim();
  const slug = String(input.slug ?? name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')).trim();
  const price = Number(input.price_cents ?? 0);
  if (!name || !series || !slug || !Number.isInteger(price) || price < 0) return null;
  const status = ['draft', 'published', 'archived'].includes(String(input.status)) ? String(input.status) : 'draft';
  return {
    id, slug, name, series, description: String(input.description ?? ''),
    finish: String(input.finish ?? ''), diameter: String(input.diameter ?? ''),
    width: String(input.width ?? ''), bolt_pattern: String(input.bolt_pattern ?? ''),
    offset: String(input.offset ?? ''), centre_bore: String(input.centre_bore ?? ''),
    load_rating: input.load_rating == null ? null : Number(input.load_rating),
    price_cents: price, currency: String(input.currency ?? 'USD'),
    image_url: String(input.image_url ?? ''), status,
  };
}

async function handleApi(request: Request, env: Env): Promise<Response> {
  const url = new URL(request.url);
  const path = url.pathname;
  const method = request.method;

  if (path === '/api/health' && method === 'GET') return json({ status: 'ok', service: 'mercurius', database: 'd1' });

  if (path === '/api/products' && method === 'GET') {
    const result = await env.DB.prepare(`SELECT ${productColumns} FROM products WHERE status = 'published' ORDER BY created_at DESC`).all();
    return json({ products: result.results ?? [] });
  }

  if (path === '/api/fitments' && method === 'GET') {
    const make = url.searchParams.get('make');
    const model = url.searchParams.get('model');
    const year = Number(url.searchParams.get('year'));
    if (!make || !model || !Number.isInteger(year)) return fail('make, model and year are required', 400);
    const result = await env.DB.prepare(`SELECT f.*, p.name AS product_name, p.slug AS product_slug,
      v.make, v.model, v.generation, v.year_from, v.year_to
      FROM fitments f JOIN products p ON p.id = f.product_id AND p.status = 'published'
      JOIN vehicles v ON v.id = f.vehicle_id
      WHERE v.make = ? AND v.model = ? AND ? BETWEEN v.year_from AND v.year_to`).bind(make, model, year).all();
    return json({ fitments: result.results ?? [] });
  }

  if (path === '/api/orders' && method === 'POST') {
    const body = await request.json() as { email?: string; full_name?: string; phone?: string; shipping_address?: Record<string, unknown>; notes?: string; items?: Array<{ product_id: string; quantity: number }> };
    const email = String(body.email ?? '').trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail('A valid email address is required', 400);
    if (!Array.isArray(body.items) || body.items.length === 0 || body.items.length > 30) return fail('Order must contain between 1 and 30 items', 400);
    const lineItems: Array<{ id: string; name: string; quantity: number; price: number }> = [];
    for (const item of body.items) {
      const quantity = Number(item.quantity);
      if (!item.product_id || !Number.isInteger(quantity) || quantity < 1 || quantity > 20) return fail('Invalid order item', 400);
      const product = await env.DB.prepare("SELECT id, name, price_cents FROM products WHERE id = ? AND status = 'published'").bind(item.product_id).first<{ id: string; name: string; price_cents: number }>();
      if (!product) return fail('One or more products are unavailable', 409);
      lineItems.push({ id: product.id, name: product.name, quantity, price: product.price_cents });
    }
    const orderId = crypto.randomUUID();
    const subtotal = lineItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const statements = [
      env.DB.prepare(`INSERT INTO customers (id, email, full_name, phone) VALUES (?, ?, ?, ?)
        ON CONFLICT(email) DO UPDATE SET full_name = excluded.full_name, phone = excluded.phone`).bind(crypto.randomUUID(), email, String(body.full_name ?? ''), String(body.phone ?? '')),
      env.DB.prepare(`INSERT INTO orders (id, customer_id, email, subtotal_cents, total_cents, shipping_address_json, notes)
        VALUES (?, (SELECT id FROM customers WHERE email = ?), ?, ?, ?, ?, ?)`).bind(orderId, email, email, subtotal, subtotal, JSON.stringify(body.shipping_address ?? {}), String(body.notes ?? '')),
      ...lineItems.map((item) => env.DB.prepare('INSERT INTO order_items (order_id, product_id, product_name, quantity, unit_price_cents) VALUES (?, ?, ?, ?, ?)').bind(orderId, item.id, item.name, item.quantity, item.price)),
    ];
    await env.DB.batch(statements);
    return json({ order_id: orderId, status: 'pending', payment_status: 'unpaid', total_cents: subtotal }, 201);
  }

  if (path.startsWith('/api/admin/')) {
    if (!(await isAdmin(request, env))) return fail('Unauthorized. Configure ADMIN_API_TOKEN and provide a Bearer token.', env.ADMIN_API_TOKEN ? 401 : 503);

    if (path === '/api/admin/products' && method === 'GET') {
      const result = await env.DB.prepare(`SELECT ${productColumns} FROM products ORDER BY updated_at DESC`).all();
      return json({ products: result.results ?? [] });
    }
    if (path === '/api/admin/products' && method === 'POST') {
      const product = normalizeProduct(await request.json() as ProductInput);
      if (!product) return fail('Product name, series and a non-negative integer price_cents are required', 400);
      const keys = Object.keys(product);
      await env.DB.prepare('INSERT INTO products (' + keys.join(', ') + ') VALUES (' + keys.map(() => '?').join(', ') + ')').bind(...Object.values(product)).run();
      await env.DB.prepare('INSERT OR IGNORE INTO inventory (product_id) VALUES (?)').bind(product.id).run();
      return json({ product }, 201);
    }
    const productMatch = path.match(/^\/api\/admin\/products\/([^/]+)$/);
    if (productMatch && method === 'PUT') {
      const product = normalizeProduct({ ...(await request.json() as ProductInput), id: decodeURIComponent(productMatch[1]) });
      if (!product) return fail('Invalid product payload', 400);
      await env.DB.prepare(`UPDATE products SET slug=?, name=?, series=?, description=?, finish=?, diameter=?, width=?,
        bolt_pattern=?, offset=?, centre_bore=?, load_rating=?, price_cents=?, currency=?, image_url=?, status=?,
        updated_at=CURRENT_TIMESTAMP WHERE id=?`).bind(product.slug, product.name, product.series, product.description, product.finish, product.diameter, product.width, product.bolt_pattern, product.offset, product.centre_bore, product.load_rating, product.price_cents, product.currency, product.image_url, product.status, product.id).run();
      return json({ product });
    }
    if (productMatch && method === 'DELETE') {
      await env.DB.prepare('DELETE FROM products WHERE id = ?').bind(decodeURIComponent(productMatch[1])).run();
      return json({ deleted: true });
    }
    if (path === '/api/admin/orders' && method === 'GET') {
      const result = await env.DB.prepare(`SELECT o.*, COUNT(oi.id) AS item_count FROM orders o
        LEFT JOIN order_items oi ON oi.order_id = o.id GROUP BY o.id ORDER BY o.created_at DESC LIMIT 200`).all();
      return json({ orders: result.results ?? [] });
    }
    const orderMatch = path.match(/^\/api\/admin\/orders\/([^/]+)$/);
    if (orderMatch && method === 'PATCH') {
      const body = await request.json() as { status?: string; payment_status?: string };
      const statuses = ['pending', 'confirmed', 'processing', 'shipped', 'completed', 'cancelled'];
      const payments = ['unpaid', 'authorized', 'paid', 'refunded', 'failed'];
      if (body.status && !statuses.includes(body.status)) return fail('Invalid order status', 400);
      if (body.payment_status && !payments.includes(body.payment_status)) return fail('Invalid payment status', 400);
      await env.DB.prepare(`UPDATE orders SET status=COALESCE(?, status), payment_status=COALESCE(?, payment_status),
        updated_at=CURRENT_TIMESTAMP WHERE id=?`).bind(body.status ?? null, body.payment_status ?? null, decodeURIComponent(orderMatch[1])).run();
      return json({ updated: true });
    }
    if (path === '/api/admin/customers' && method === 'GET') {
      const result = await env.DB.prepare('SELECT id, email, full_name, phone, created_at FROM customers ORDER BY created_at DESC LIMIT 200').all();
      return json({ customers: result.results ?? [] });
    }
    if (path === '/api/admin/inventory' && method === 'GET') {
      const result = await env.DB.prepare(`SELECT i.*, p.name AS product_name FROM inventory i
        JOIN products p ON p.id = i.product_id ORDER BY p.name`).all();
      return json({ inventory: result.results ?? [] });
    }
    const inventoryMatch = path.match(/^\/api\/admin\/inventory\/([^/]+)$/);
    if (inventoryMatch && method === 'PATCH') {
      const body = await request.json() as { delta?: number; reason?: string };
      const delta = Number(body.delta);
      if (!Number.isInteger(delta) || delta === 0 || !String(body.reason ?? '').trim()) return fail('A non-zero integer delta and reason are required', 400);
      const productId = decodeURIComponent(inventoryMatch[1]);
      const results = await env.DB.batch([
        env.DB.prepare('INSERT OR IGNORE INTO inventory (product_id) VALUES (?)').bind(productId),
        env.DB.prepare('UPDATE inventory SET quantity_available = quantity_available + ?, updated_at=CURRENT_TIMESTAMP WHERE product_id=? AND quantity_available + ? >= 0').bind(delta, productId, delta),
        env.DB.prepare('INSERT INTO inventory_movements (product_id, delta, reason) SELECT ?, ?, ? WHERE changes() > 0').bind(productId, delta, String(body.reason).slice(0, 200)),
      ]);
      if ((results[1]?.meta?.changes ?? 0) === 0) return fail('Insufficient stock or inventory record not found', 409);
      return json({ updated: true });
    }
    return fail('Admin endpoint not found', 404);
  }
  return fail('Not found', 404);
}

const worker = {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname.startsWith('/api/')) {
      try { return await handleApi(request, env); }
      catch { return json({ error: 'Internal server error' }, 500); }
    }
    return env.ASSETS.fetch(request);
  },
};
export default worker;

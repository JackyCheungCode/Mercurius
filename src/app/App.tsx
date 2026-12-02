import {
  PButton,
  PButtonPure,
  PDivider,
  PFlyout,
  PHeading,
  PInput,
  PInputSearch,
  PSelect,
  PSelectOption,
  PText,
} from '@porsche-design-system/components-react';
import { useEffect, useMemo, useState } from 'react';

type Product = {
  id: string; name: string; series: string; finish: string; diameter: string;
  width: string; boltPattern: string; offset: string; price: number;
  status: 'Published' | 'Draft'; image: string;
};

const initialProducts: Product[] = [
  { id: 'MR-01', name: 'Aero Monoblock', series: 'Aero', finish: 'Satin Black', diameter: '20 in', width: '9.0J', boltPattern: '5×112', offset: 'ET35', price: 1280, status: 'Published', image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1000&q=85' },
  { id: 'MR-02', name: 'Vector Forged', series: 'Vector', finish: 'Brushed Titanium', diameter: '21 in', width: '10.0J', boltPattern: '5×120', offset: 'ET25', price: 1640, status: 'Published', image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1000&q=85' },
  { id: 'MR-03', name: 'Turbine Sport', series: 'Turbine', finish: 'Graphite Grey', diameter: '19 in', width: '8.5J', boltPattern: '5×112', offset: 'ET30', price: 1120, status: 'Published', image: 'https://images.unsplash.com/photo-1507136566006-cfc505b114fc?w=1000&q=85' },
  { id: 'MR-04', name: 'Apex Multi-Spoke', series: 'Apex', finish: 'Diamond Cut', diameter: '20 in', width: '9.5J', boltPattern: '5×114.3', offset: 'ET38', price: 1460, status: 'Draft', image: 'https://images.unsplash.com/photo-1485291571150-772bcfc10da5?w=1000&q=85' },
];
const money = (value: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value);
const fromRecord = (row: Record<string, unknown>): Product => ({ id: String(row.id ?? ''), name: String(row.name ?? ''), series: String(row.series ?? ''), finish: String(row.finish ?? ''), diameter: String(row.diameter ?? ''), width: String(row.width ?? ''), boltPattern: String(row.bolt_pattern ?? ''), offset: String(row.offset ?? ''), price: Number(row.price_cents ?? 0) / 100, status: row.status === 'published' ? 'Published' : 'Draft', image: String(row.image_url ?? '') });

export default function App() {
  const [section, setSection] = useState<'home' | 'collection' | 'fitment' | 'about' | 'admin'>('home');
  const [products, setProducts] = useState(initialProducts);
  const [query, setQuery] = useState('');
  const [series, setSeries] = useState('all');
  const [sort, setSort] = useState('featured');
  const [filterOpen, setFilterOpen] = useState(false);
  const [detail, setDetail] = useState<Product | null>(null);
  const [adminTab, setAdminTab] = useState('products');
  const [editing, setEditing] = useState<Product | null>(null);
  const [notice, setNotice] = useState('');
  const [adminToken, setAdminToken] = useState('');
  const [adminConnected, setAdminConnected] = useState(false);
  const [vehicleMake, setVehicleMake] = useState('Porsche');
  const [vehicleModel, setVehicleModel] = useState('911');
  const [vehicleYear, setVehicleYear] = useState('2024');

  const visibleProducts = useMemo(() => {
    const filtered = products.filter((product) => {
      const matchesQuery = [product.id, product.name, product.series, product.finish, product.boltPattern].join(' ').toLowerCase().includes(query.toLowerCase());
      return matchesQuery && (series === 'all' || product.series === series) && product.status === 'Published';
    });
    if (sort === 'price-low') filtered.sort((a, b) => a.price - b.price);
    if (sort === 'price-high') filtered.sort((a, b) => b.price - a.price);
    if (sort === 'name') filtered.sort((a, b) => a.name.localeCompare(b.name));
    return filtered;
  }, [products, query, series, sort]);

  useEffect(() => {
    let active = true;
    fetch('/api/products').then(async (response) => {
      if (!response.ok) return null;
      return await response.json() as { products?: Record<string, unknown>[] };
    }).then((data) => {
      if (active && data?.products) setProducts(data.products.map(fromRecord));
    }).catch(() => undefined);
    return () => { active = false; };
  }, []);

  const navigate = (next: typeof section) => { setSection(next); setNotice(''); };
  const connectAdmin = async () => {
    if (!adminToken.trim()) { setNotice('Enter the Worker ADMIN_API_TOKEN to connect.'); return; }
    try {
      const response = await fetch('/api/admin/products', { headers: { Authorization: 'Bearer ' + adminToken } });
      if (!response.ok) { setAdminConnected(false); setNotice(response.status === 503 ? 'ADMIN_API_TOKEN is not configured on the Worker.' : 'Admin authentication failed.'); return; }
      const data = await response.json() as { products?: Record<string, unknown>[] };
      setProducts((data.products ?? []).map(fromRecord));
      setAdminConnected(true);
      setNotice('Connected to the Mercurius D1 catalogue.');
    } catch { setNotice('Unable to reach the Mercurius API.'); }
  };
  const saveProduct = async () => {
    if (!editing) return;
    if (!adminConnected) { setNotice('Connect the admin API before saving persistent product changes.'); return; }
    const exists = products.some((item) => item.id === editing.id);
    const payload = { id: editing.id, name: editing.name, series: editing.series, finish: editing.finish, diameter: editing.diameter, width: editing.width, bolt_pattern: editing.boltPattern, offset: editing.offset, price_cents: Math.round(editing.price * 100), image_url: editing.image, status: editing.status.toLowerCase() };
    try {
      const response = await fetch(exists ? '/api/admin/products/' + encodeURIComponent(editing.id) : '/api/admin/products', {
        method: exists ? 'PUT' : 'POST',
        headers: { Authorization: 'Bearer ' + adminToken, 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!response.ok) { setNotice('Product save failed. Check required fields and API access.'); return; }
      const saved = fromRecord(payload as unknown as Record<string, unknown>);
      setProducts((current) => exists ? current.map((item) => item.id === saved.id ? saved : item) : [...current, saved]);
      setEditing(null);
      setNotice('Product saved to the Mercurius D1 database.');
    } catch { setNotice('Unable to reach the Mercurius API.'); }
  };
  const deleteProduct = async (id: string) => {
    if (!adminConnected) { setNotice('Connect the admin API before deleting persistent products.'); return; }
    try {
      const response = await fetch('/api/admin/products/' + encodeURIComponent(id), { method: 'DELETE', headers: { Authorization: 'Bearer ' + adminToken } });
      if (!response.ok) { setNotice('Product deletion failed.'); return; }
      setProducts((current) => current.filter((item) => item.id !== id));
      setNotice('Product deleted from D1.');
    } catch { setNotice('Unable to reach the Mercurius API.'); }
  };

  return (
    <div id="page-top" className="min-h-screen">
      <header className="sticky top-0 z-20">
        <div className="grid items-center gap-fluid-md px-fluid-md py-fluid-sm md:grid-cols-[1fr_auto_1fr]">
          <div className="flex items-center gap-fluid-sm">
            <PButtonPure icon="menu-lines" hideLabel onClick={() => setFilterOpen(true)}>Open navigation</PButtonPure>
            <PText size="xs">WHEEL DESIGN / ENGINEERING / PERFORMANCE</PText>
          </div>
          <button type="button" className="justify-self-center" onClick={() => navigate('home')} aria-label="Mercurius home"><PHeading tag="h2" size="lg">MERCURIUS</PHeading></button>
          <div className="flex justify-end gap-fluid-sm">
            <PButtonPure icon="search" hideLabel onClick={() => navigate('collection')}>Search products</PButtonPure>
            <PButtonPure icon="user" hideLabel onClick={() => navigate('admin')}>Admin workspace</PButtonPure>
          </div>
        </div>
        <PDivider />
        <nav aria-label="Main navigation" className="flex flex-wrap justify-center gap-fluid-md px-fluid-md py-fluid-sm">
          <PButtonPure onClick={() => navigate('home')}>Discover</PButtonPure>
          <PButtonPure onClick={() => navigate('collection')}>Wheels</PButtonPure>
          <PButtonPure onClick={() => navigate('fitment')}>Vehicle fitment</PButtonPure>
          <PButtonPure onClick={() => navigate('about')}>Our philosophy</PButtonPure>
        </nav>
        <PDivider />
      </header>

      {section === 'home' && <main>
        <section className="grid min-h-[70vh] items-end gap-fluid-lg px-fluid-lg py-fluid-xl md:grid-cols-2">
          <div className="grid content-end gap-fluid-md">
            <PText size="xs">MERCURIUS / THE WHEEL COLLECTION</PText>
            <PHeading tag="h1" size="2xl">FORM FOLLOWS<br />PERFORMANCE.</PHeading>
            <PText>Purposeful wheel design. Precision engineering. A considered balance of material, proportion and motion.</PText>
            <div className="flex flex-wrap gap-fluid-sm"><PButton onClick={() => navigate('collection')}>Explore the collection</PButton><PButton variant="secondary" onClick={() => navigate('fitment')}>Find your fitment</PButton></div>
          </div>
          <div className="grid content-end gap-fluid-sm">
            <img src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1400&q=90" alt="Performance sports car in a studio setting" className="w-full" />
            <PText size="xs" color="contrast-medium">DESIGN STUDY 01 — AERODYNAMIC PROPORTIONS</PText>
          </div>
        </section>
        <section className="grid gap-fluid-lg px-fluid-lg py-fluid-xl">
          <PDivider />
          <div className="grid gap-fluid-md md:grid-cols-[1fr_2fr]">
            <PText size="xs">01 / THE COLLECTION</PText>
            <div className="grid gap-fluid-md"><PHeading tag="h2" size="xl">A study in movement.</PHeading><PText>Each Mercurius wheel begins with a clear design intention: reduce visual mass, define the silhouette and make every spoke earn its place.</PText><PButton variant="secondary" onClick={() => navigate('collection')}>Discover all designs</PButton></div>
          </div>
          <div className="grid gap-fluid-md sm:grid-cols-2">
            {products.filter((product) => product.status === 'Published').slice(0, 2).map((product) => <article key={product.id} className="grid gap-fluid-sm">
              <button type="button" onClick={() => setDetail(product)} aria-label={'View ' + product.name}><img src={product.image} alt={product.name + ' product photography'} className="w-full" /></button>
              <PText size="xs">{product.series.toUpperCase()} SERIES / {product.id}</PText><PHeading tag="h3" size="lg">{product.name}</PHeading><PText>{product.finish} · From {money(product.price)}</PText><PButton variant="tertiary" onClick={() => setDetail(product)}>Explore design</PButton>
            </article>)}
          </div>
        </section>
        <section className="grid gap-fluid-lg px-fluid-lg py-fluid-xl">
          <PDivider /><div className="grid gap-fluid-md md:grid-cols-2">
            <div className="grid content-center gap-fluid-md"><PText size="xs">02 / ENGINEERED TO FIT</PText><PHeading tag="h2" size="xl">The right fit changes everything.</PHeading><PText>Start with your vehicle. Explore wheel dimensions and fitment details selected around your platform.</PText><PButton onClick={() => navigate('fitment')}>Find wheels for your vehicle</PButton></div>
            <img src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1200&q=85" alt="Performance vehicle detail" className="w-full" />
          </div>
        </section>
      </main>}

      {section === 'collection' && <main className="grid gap-fluid-lg px-fluid-lg py-fluid-xl">
        <div className="grid gap-fluid-sm"><PText size="xs">MERCURIUS / WHEEL COLLECTION</PText><PHeading tag="h1" size="2xl">The collection.</PHeading><PText>Explore the design language. Refine by series, then open a product to review its specification.</PText></div>
        <PDivider />
        <div className="flex flex-wrap items-center justify-between gap-fluid-md"><PButton variant="secondary" onClick={() => setFilterOpen(true)}>Filter{series !== 'all' ? ' · 1' : ''}</PButton>
          <PSelect name="sort" label="Sort by" value={sort} onChange={(event) => setSort(String(event.detail.value ?? 'featured'))}><PSelectOption value="featured">Featured</PSelectOption><PSelectOption value="price-low">Price: low to high</PSelectOption><PSelectOption value="price-high">Price: high to low</PSelectOption><PSelectOption value="name">Name</PSelectOption></PSelect>
        </div>
        <PInputSearch name="catalog-search" label="Search the collection" placeholder="Name, series, finish or product ID" value={query} clear onInput={(event) => setQuery((event.target as HTMLInputElement).value)} />
        <PText size="xs">{visibleProducts.length} DESIGNS</PText>
        <div className="grid gap-fluid-lg sm:grid-cols-2 lg:grid-cols-3">{visibleProducts.map((product) => <article key={product.id} className="grid content-start gap-fluid-sm">
          <button type="button" onClick={() => setDetail(product)} aria-label={'View ' + product.name}><img src={product.image} alt={product.name} className="w-full" /></button>
          <PText size="xs">{product.id} / {product.series.toUpperCase()}</PText><PHeading tag="h2" size="lg">{product.name}</PHeading><PText>{product.finish} · {product.diameter}</PText><PText>{money(product.price)} / wheel</PText><PButton variant="secondary" onClick={() => setDetail(product)}>View specification</PButton>
        </article>)}</div>
        {visibleProducts.length === 0 && <PText>No matching designs. Adjust your search or filters.</PText>}
      </main>}

      {section === 'fitment' && <main className="grid gap-fluid-lg px-fluid-lg py-fluid-xl">
        <PText size="xs">MERCURIUS / VEHICLE FITMENT</PText><PHeading tag="h1" size="2xl">Find your fitment.</PHeading><PText>Choose your vehicle to begin. Final compatibility must be confirmed against the vehicle specification and brake package.</PText><PDivider />
        <div className="grid gap-fluid-md md:grid-cols-3">
          <PSelect name="vehicle-make" label="Vehicle make" value={vehicleMake} onChange={(event) => setVehicleMake(String(event.detail.value ?? 'Porsche'))}><PSelectOption value="Porsche">Porsche</PSelectOption><PSelectOption value="BMW">BMW</PSelectOption><PSelectOption value="Mercedes-Benz">Mercedes-Benz</PSelectOption><PSelectOption value="Audi">Audi</PSelectOption></PSelect>
          <PSelect name="vehicle-model" label="Model" value={vehicleModel} onChange={(event) => setVehicleModel(String(event.detail.value ?? '911'))}><PSelectOption value="911">911</PSelectOption><PSelectOption value="Cayenne">Cayenne</PSelectOption><PSelectOption value="Taycan">Taycan</PSelectOption><PSelectOption value="M3">M3</PSelectOption></PSelect>
          <PSelect name="vehicle-year" label="Model year" value={vehicleYear} onChange={(event) => setVehicleYear(String(event.detail.value ?? '2024'))}>{['2026','2025','2024','2023','2022','2021'].map((year) => <PSelectOption key={year} value={year}>{year}</PSelectOption>)}</PSelect>
        </div>
        <PButton onClick={() => { setSection('collection'); setNotice('Showing the current collection. Vehicle-specific fitment data still requires a verified fitment catalogue.'); }}>Show compatible designs</PButton>
        <PText color="contrast-medium" size="xs">FITMENT DATA NOTICE — This preview does not certify vehicle compatibility. Confirm PCD, centre bore, offset, load rating and brake clearance before purchase.</PText>
      </main>}

      {section === 'about' && <main className="grid gap-fluid-xl px-fluid-lg py-fluid-xl">
        <PText size="xs">MERCURIUS / OUR PHILOSOPHY</PText><PHeading tag="h1" size="2xl">Precision is a design decision.</PHeading><PText>We believe a wheel is more than a component. It is the point where engineering, proportion and the character of a vehicle meet.</PText><PDivider />
        <div className="grid gap-fluid-md md:grid-cols-3"><div><PHeading tag="h2" size="lg">01 / Form</PHeading><PText>Clear geometry. Intentional surfaces. No detail without purpose.</PText></div><div><PHeading tag="h2" size="lg">02 / Material</PHeading><PText>Thoughtful finishes and manufacturing choices, specified for the application.</PText></div><div><PHeading tag="h2" size="lg">03 / Fit</PHeading><PText>Dimensions and compatibility treated as engineering requirements, not afterthoughts.</PText></div></div>
      </main>}

      {section === 'admin' && <main className="grid gap-fluid-lg px-fluid-lg py-fluid-xl">
        <div className="flex flex-wrap items-end justify-between gap-fluid-md"><div className="grid gap-fluid-sm"><PText size="xs">MERCURIUS / OPERATIONS</PText><PHeading tag="h1" size="2xl">Management workspace.</PHeading><PText>Catalog and commerce operations overview.</PText></div><PText size="xs" color="contrast-medium">D1 ADMIN API · {adminConnected ? 'CONNECTED' : 'TOKEN REQUIRED'}</PText></div>
        <PDivider />
        <div className="flex flex-wrap items-end gap-fluid-md"><PInput name="admin-token" label="Admin API token" type="password" value={adminToken} onInput={(event) => setAdminToken((event.target as HTMLInputElement).value)} /><PButton onClick={connectAdmin}>Connect admin API</PButton></div>
        <div className="grid gap-fluid-md sm:grid-cols-3"><article><PText size="xs">TOTAL PRODUCTS</PText><PHeading tag="h2" size="2xl">{products.length}</PHeading></article><article><PText size="xs">PUBLISHED</PText><PHeading tag="h2" size="2xl">{products.filter((p) => p.status === 'Published').length}</PHeading></article><article><PText size="xs">DRAFTS</PText><PHeading tag="h2" size="2xl">{products.filter((p) => p.status === 'Draft').length}</PHeading></article></div>
        <nav aria-label="Management sections" className="flex flex-wrap gap-fluid-sm"><PButton variant={adminTab === 'products' ? 'primary' : 'secondary'} onClick={() => setAdminTab('products')}>Products</PButton><PButton variant={adminTab === 'orders' ? 'primary' : 'secondary'} onClick={() => setAdminTab('orders')}>Orders</PButton><PButton variant={adminTab === 'customers' ? 'primary' : 'secondary'} onClick={() => setAdminTab('customers')}>Customers</PButton><PButton variant={adminTab === 'inventory' ? 'primary' : 'secondary'} onClick={() => setAdminTab('inventory')}>Inventory</PButton></nav>
        {notice && <PText>{notice}</PText>}
        {adminTab === 'products' && <section className="grid gap-fluid-md"><div className="flex flex-wrap items-center justify-between gap-fluid-md"><PHeading tag="h2" size="xl">Product catalogue</PHeading><PButton onClick={() => setEditing({ id: 'MR-' + String(Date.now()).slice(-4), name: '', series: 'New series', finish: '', diameter: '20 in', width: '9.0J', boltPattern: '5×112', offset: 'ET35', price: 0, status: 'Draft', image: initialProducts[0].image })}>Add product</PButton></div>
          {products.map((product) => <article key={product.id} className="grid gap-fluid-sm border-b py-fluid-md md:grid-cols-[1fr_auto_auto] md:items-center"><div><PHeading tag="h3" size="md">{product.name}</PHeading><PText size="xs">{product.id} · {product.series} · {product.diameter} · {product.status}</PText></div><PText>{money(product.price)}</PText><div className="flex gap-fluid-sm"><PButton variant="secondary" onClick={() => setEditing({ ...product })}>Edit</PButton><PButton variant="tertiary" onClick={() => deleteProduct(product.id)}>Delete</PButton></div></article>)}
        </section>}
        {adminTab === 'orders' && <section className="grid gap-fluid-md"><PHeading tag="h2" size="xl">Orders</PHeading><PText>No live order connection. Connect a commerce backend before accepting or processing customer orders.</PText></section>}
        {adminTab === 'customers' && <section className="grid gap-fluid-md"><PHeading tag="h2" size="xl">Customers</PHeading><PText>Customer records will appear after authentication and customer data services are connected.</PText></section>}
        {adminTab === 'inventory' && <section className="grid gap-fluid-md"><PHeading tag="h2" size="xl">Inventory</PHeading><PText>Stock levels, warehouse locations and reservations require a persistent inventory service.</PText></section>}
      </main>}

      <footer className="grid gap-fluid-lg px-fluid-lg py-fluid-xl"><PDivider />
        <div className="grid gap-fluid-md md:grid-cols-3"><div><PHeading tag="h2" size="lg">MERCURIUS</PHeading><PText size="xs">WHEEL DESIGN / ENGINEERING / PERFORMANCE</PText></div><div className="grid gap-fluid-sm"><PText size="xs">EXPLORE</PText><PButtonPure onClick={() => navigate('collection')}>Wheel collection</PButtonPure><PButtonPure onClick={() => navigate('fitment')}>Vehicle fitment</PButtonPure></div><div className="grid gap-fluid-sm"><PText size="xs">INFORMATION</PText><PButtonPure onClick={() => navigate('about')}>Our philosophy</PButtonPure><PButtonPure onClick={() => navigate('admin')}>Management</PButtonPure></div></div>
        <PDivider /><PText size="xs" color="contrast-medium">© 2026 MERCURIUS. ALL RIGHTS RESERVED.</PText>
      </footer>

      <PFlyout open={filterOpen} position="start" fullscreen={{ base: true, m: false }} footerBehavior="fixed" aria={{ 'aria-label': section === 'collection' ? 'Filter wheel collection' : 'Site navigation' }} onDismiss={() => setFilterOpen(false)}>
        <PHeading slot="header" tag="h2" size="xl">{section === 'collection' ? 'Filter collection' : 'Explore Mercurius'}</PHeading>
        {section === 'collection' ? <div className="grid gap-fluid-md"><PText>Series</PText>{['all','Aero','Vector','Turbine','Apex'].map((item) => <PButton key={item} variant={series === item ? 'primary' : 'secondary'} onClick={() => setSeries(item)}>{item === 'all' ? 'All series' : item}</PButton>)}</div> : <nav className="grid gap-fluid-md" aria-label="Site navigation"><PButton variant="tertiary" onClick={() => { setFilterOpen(false); navigate('home'); }}>Discover</PButton><PButton variant="tertiary" onClick={() => { setFilterOpen(false); navigate('collection'); }}>Wheel collection</PButton><PButton variant="tertiary" onClick={() => { setFilterOpen(false); navigate('fitment'); }}>Vehicle fitment</PButton><PButton variant="tertiary" onClick={() => { setFilterOpen(false); navigate('about'); }}>Our philosophy</PButton><PButton variant="tertiary" onClick={() => { setFilterOpen(false); navigate('admin'); }}>Management</PButton></nav>}
        <div slot="footer" className="flex justify-between gap-fluid-md"><PButton variant="secondary" onClick={() => { setSeries('all'); setFilterOpen(false); }}>Reset / Close</PButton><PButton onClick={() => setFilterOpen(false)}>Apply</PButton></div>
      </PFlyout>

      <PFlyout open={detail !== null} position="end" fullscreen={{ base: true, m: false }} aria={{ 'aria-label': 'Wheel product details' }} onDismiss={() => setDetail(null)}>
        {detail && <><PHeading slot="header" tag="h2" size="xl">{detail.name}</PHeading><div className="grid gap-fluid-md"><img src={detail.image} alt={detail.name} className="w-full" /><PText size="xs">{detail.id} / {detail.series.toUpperCase()}</PText><PHeading tag="h3" size="lg">{money(detail.price)} / wheel</PHeading><PText>{detail.finish}</PText><PDivider /><PHeading tag="h3" size="md">Technical specification</PHeading><PText>Diameter: {detail.diameter}</PText><PText>Width: {detail.width}</PText><PText>PCD: {detail.boltPattern}</PText><PText>Offset: {detail.offset}</PText><PText>Finish: {detail.finish}</PText><PText color="contrast-medium" size="xs">Illustrative catalogue data. Verify load rating, centre bore and brake clearance for the target vehicle.</PText></div><div slot="footer"><PButton onClick={() => { setDetail(null); navigate('fitment'); }}>Check vehicle fitment</PButton></div></>}
      </PFlyout>

      <PFlyout open={editing !== null} position="end" fullscreen={{ base: true, m: false }} aria={{ 'aria-label': 'Edit product' }} onDismiss={() => setEditing(null)}>
        {editing && <><PHeading slot="header" tag="h2" size="xl">{products.some((item) => item.id === editing.id) ? 'Edit product' : 'New product'}</PHeading><div className="grid gap-fluid-md">
          <PInput name="product-name" label="Product name" value={editing.name} onInput={(event) => setEditing({ ...editing, name: (event.target as HTMLInputElement).value })} />
          <PInput name="product-series" label="Series" value={editing.series} onInput={(event) => setEditing({ ...editing, series: (event.target as HTMLInputElement).value })} />
          <PInput name="product-finish" label="Finish" value={editing.finish} onInput={(event) => setEditing({ ...editing, finish: (event.target as HTMLInputElement).value })} />
          <PInput name="product-diameter" label="Diameter" value={editing.diameter} onInput={(event) => setEditing({ ...editing, diameter: (event.target as HTMLInputElement).value })} />
          <PInput name="product-width" label="Width" value={editing.width} onInput={(event) => setEditing({ ...editing, width: (event.target as HTMLInputElement).value })} />
          <PInput name="product-pcd" label="PCD" value={editing.boltPattern} onInput={(event) => setEditing({ ...editing, boltPattern: (event.target as HTMLInputElement).value })} />
          <PInput name="product-offset" label="Offset" value={editing.offset} onInput={(event) => setEditing({ ...editing, offset: (event.target as HTMLInputElement).value })} />
          <PInput name="product-price" label="Price per wheel (USD)" type="number" value={String(editing.price)} onInput={(event) => setEditing({ ...editing, price: Number((event.target as HTMLInputElement).value) })} />
          <PSelect name="product-status" label="Publication status" value={editing.status} onChange={(event) => setEditing({ ...editing, status: String(event.detail.value) as Product['status'] })}><PSelectOption value="Draft">Draft</PSelectOption><PSelectOption value="Published">Published</PSelectOption></PSelect>
        </div><div slot="footer" className="flex justify-between gap-fluid-md"><PButton variant="secondary" onClick={() => setEditing(null)}>Cancel</PButton><PButton onClick={saveProduct}>Save changes</PButton></div></>}
      </PFlyout>
    </div>
  );
}

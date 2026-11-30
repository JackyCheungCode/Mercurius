import { PButton } from '@porsche-design-system/components-react';
import { useState } from 'react';

const foundationItems = [
  {
    number: '01',
    title: 'Design system',
    description: 'PDS React components, design tokens, typography and Tailwind theme.',
    status: 'Integrated',
  },
  {
    number: '02',
    title: 'Application',
    description: 'React 19, TypeScript and Vite with a modular feature structure.',
    status: 'Scaffolded',
  },
  {
    number: '03',
    title: 'Edge runtime',
    description: 'Cloudflare Workers Static Assets with a dedicated API entry point.',
    status: 'Configured',
  },
];

export default function App() {
  const [showArchitecture, setShowArchitecture] = useState(false);

  return (
    <main className="min-h-screen bg-surface text-primary">
      <header className="border-b border-subtle">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
          <a className="text-lg font-semibold tracking-[0.18em]" href="/" aria-label="Mercurius home">
            MERCURIUS
          </a>
          <span className="text-xs font-medium uppercase tracking-[0.16em] text-secondary">
            Engineering foundation
          </span>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-6 pb-20 pt-16 lg:px-10 lg:pt-24">
        <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-secondary">
          Project workspace / 00
        </p>
        <div className="max-w-4xl">
          <h1 className="text-5xl font-semibold leading-[1.04] tracking-[-0.045em] sm:text-6xl lg:text-7xl">
            A precise foundation
            <br />
            for what comes next.
          </h1>
          <p className="mt-7 max-w-2xl text-base leading-7 text-secondary sm:text-lg">
            Mercurius is being prepared with a modular React architecture, the Porsche
            Design System component layer, and a Cloudflare edge delivery pipeline.
          </p>
          <div className="mt-9">
            <PButton
              onClick={() => setShowArchitecture((visible) => !visible)}
              aria-expanded={showArchitecture}
            >
              {showArchitecture ? 'Hide architecture' : 'View architecture'}
            </PButton>
          </div>
        </div>

        {showArchitecture && (
          <div className="mt-8 rounded-lg border border-subtle bg-surface-elevated p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-secondary">
              Request flow
            </p>
            <p className="mt-3 text-sm leading-6">
              Browser → Cloudflare Worker → Workers Static Assets (React app)
            </p>
            <p className="mt-2 text-sm leading-6 text-secondary">
              Requests under /api/* are routed to the Worker handler.
            </p>
          </div>
        )}

        <div className="mt-20 grid gap-px overflow-hidden rounded-lg border border-subtle bg-border-subtle md:grid-cols-3">
          {foundationItems.map((item) => (
            <article key={item.number} className="bg-surface p-7 lg:p-8">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold tracking-[0.14em] text-secondary">
                  {item.number}
                </span>
                <span className="rounded-full border border-subtle px-3 py-1 text-[11px] font-medium uppercase tracking-[0.1em]">
                  {item.status}
                </span>
              </div>
              <h2 className="mt-10 text-xl font-semibold tracking-tight">{item.title}</h2>
              <p className="mt-3 text-sm leading-6 text-secondary">{item.description}</p>
            </article>
          ))}
        </div>

        <footer className="mt-16 flex flex-col gap-2 border-t border-subtle pt-6 text-xs text-secondary sm:flex-row sm:items-center sm:justify-between">
          <span>Mercurius · Foundation branch</span>
          <span>React · TypeScript · Porsche Design System · Cloudflare</span>
        </footer>
      </section>
    </main>
  );
}

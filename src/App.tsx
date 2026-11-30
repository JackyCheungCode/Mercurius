import { PButton, PDivider, PHeading, PText } from '@porsche-design-system/components-react';
import { useState } from 'react';

const foundationItems = [
  {
    number: '01',
    title: 'Design system',
    description: 'Porsche Design System React components and documented design tokens.',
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
    <main>
      <header>
        <PHeading tag="h1" size="large">MERCURIUS</PHeading>
        <PText>Engineering foundation</PText>
      </header>

      <section aria-labelledby="welcome-heading">
        <PText>Project workspace / 00</PText>
        <PHeading tag="h2" size="xx-large">
          A precise foundation for what comes next.
        </PHeading>
        <PText>
          Mercurius is being prepared with a modular React architecture, the Porsche
          Design System component layer, and a Cloudflare edge delivery pipeline.
        </PText>
        <PButton
          onClick={() => setShowArchitecture((visible) => !visible)}
          aria-expanded={showArchitecture}
        >
          {showArchitecture ? 'Hide architecture' : 'View architecture'}
        </PButton>
      </section>

      {showArchitecture && (
        <section aria-labelledby="architecture-heading">
          <PHeading tag="h2" size="large">Request flow</PHeading>
          <PText>Browser → Cloudflare Worker → Workers Static Assets (React app)</PText>
          <PText>Requests under /api/* are routed to the Worker handler.</PText>
        </section>
      )}

      <PDivider />

      <section aria-label="Platform foundation">
        {foundationItems.map((item) => (
          <article key={item.number}>
            <PText>{item.number} · {item.status}</PText>
            <PHeading tag="h3" size="large">{item.title}</PHeading>
            <PText>{item.description}</PText>
          </article>
        ))}
      </section>

      <PDivider />

      <footer>
        <PText>Mercurius · Foundation branch</PText>
        <PText>React · TypeScript · Porsche Design System · Cloudflare</PText>
      </footer>
    </main>
  );
}

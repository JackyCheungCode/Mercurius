import { PButton, PDivider, PHeading, PText } from '@porsche-design-system/components-react';
import { useState } from 'react';
import { foundationItems } from '../data/foundationItems';

export default function FoundationOverview() {
  const [showArchitecture, setShowArchitecture] = useState(false);

  return (
    <main>
      <header>
        <PHeading tag="h1" size="lg">MERCURIUS</PHeading>
        <PText>Engineering foundation</PText>
      </header>

      <section aria-labelledby="welcome-heading">
        <PText>Project workspace / 00</PText>
        <PHeading tag="h2" size="2xl">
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
          <PHeading tag="h2" size="lg">Request flow</PHeading>
          <PText>Browser → Cloudflare Worker → Workers Static Assets (React app)</PText>
          <PText>Requests under /api/* are routed to the Worker handler.</PText>
        </section>
      )}

      <PDivider />

      <section aria-label="Platform foundation">
        {foundationItems.map((item) => (
          <article key={item.id}>
            <PText>{item.id} · {item.status}</PText>
            <PHeading tag="h3" size="lg">{item.title}</PHeading>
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

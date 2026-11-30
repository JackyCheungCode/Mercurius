import { PFlyout, PButton, PHeading, PLink, PText } from '@porsche-design-system/components-react';
import { useState } from 'react';

export default function SiteHeader() {
  const [navigationOpen, setNavigationOpen] = useState(false);
  const closeNavigation = () => setNavigationOpen(false);

  return (
    <>
      <header>
        <PText>MERCURIUS</PText>
        <PText>WHEEL DESIGN / PERFORMANCE</PText>
        <PButton type="button" variant="secondary" aria-expanded={navigationOpen} aria-controls="site-navigation" onClick={() => setNavigationOpen(true)}>
          Menu
        </PButton>
      </header>
      <PFlyout open={navigationOpen} position="start" aria={{ 'aria-label': 'Mercurius site navigation' }} onDismiss={closeNavigation}>
        <div slot="header">
          <PHeading tag="h2" size="lg">MERCURIUS</PHeading>
        </div>
        <nav id="site-navigation" aria-label="Main navigation">
          <PLink href="#experience" onClick={closeNavigation}>Racing experience</PLink>
          <PLink href="#wheel-catalog" onClick={closeNavigation}>Wheel product catalog</PLink>
        </nav>
      </PFlyout>
    </>
  );
}

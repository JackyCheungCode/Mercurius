import {
  PButton,
  PCanvas,
  PDivider,
  PHeading,
  PLink,
  PText,
  type CanvasSidebarStartUpdateEventDetail,
} from '@porsche-design-system/components-react';
import { useState, type PropsWithChildren } from 'react';

export default function SiteLayout({ children }: PropsWithChildren) {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const handleSidebarUpdate = (event: CustomEvent<CanvasSidebarStartUpdateEventDetail>) => {
    setSidebarOpen(event.detail.open);
  };

  return (
    <PCanvas
      background="canvas"
      sidebarStartOpen={sidebarOpen}
      onSidebarStartUpdate={handleSidebarUpdate}
    >
      <div slot="header-start">
        <PText>MERCURIUS</PText>
        <PText>WHEEL DESIGN / PERFORMANCE</PText>
      </div>

      <div slot="header-end">
        <PButton
          type="button"
          variant="secondary"
          aria-label="Toggle navigation sidebar"
          aria-expanded={sidebarOpen}
          onClick={() => setSidebarOpen((open) => !open)}
        >
          {sidebarOpen ? 'Hide navigation' : 'Show navigation'}
        </PButton>
        <PLink href="#experience">Racing experience</PLink>
        <PLink href="#wheel-catalog">Wheel catalog</PLink>
      </div>

      <PText slot="title">MERCURIUS</PText>

      <aside slot="sidebar-start" aria-label="Site navigation">
        <PHeading tag="h2" size="lg">Explore Mercurius</PHeading>
        <PDivider />
        <nav aria-label="Primary navigation">
          <PLink href="#experience">Racing experience</PLink>
          <PLink href="#wheel-catalog">Wheel product catalog</PLink>
        </nav>
        <PDivider />
        <PText>DESIGN / ENGINEERING / PERFORMANCE</PText>
      </aside>

      {children}

      <div slot="footer">
        <PDivider />
        <PText>MERCURIUS</PText>
        <PText>Wheel design and performance.</PText>
        <nav aria-label="Footer navigation">
          <PLink href="#experience">Racing experience</PLink>
          <PLink href="#wheel-catalog">Wheel catalog</PLink>
        </nav>
        <PText>© 2026 Mercurius. All rights reserved.</PText>
      </div>
    </PCanvas>
  );
}

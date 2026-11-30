import {
  PButtonPure,
  PDivider,
  PDrilldown,
  PDrilldownItem,
  PDrilldownLink,
  PHeading,
  PLinkPure,
  PSelect,
  PSelectOption,
  PText,
} from '@porsche-design-system/components-react';
import { useState, type PropsWithChildren } from 'react';

export default function SiteLayout({ children }: PropsWithChildren) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeIdentifier, setActiveIdentifier] = useState<string | undefined>();

  return (
    <>
      <header className="absolute inset-x-0 z-10 before:pointer-events-none before:absolute before:inset-[0_0_-60px_0] before:-z-10 before:bg-fade-to-b">
        <div className="col-wide grid min-h-[80px] grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-fluid-md">
          <nav aria-label="Main" className="scheme-dark flex items-center justify-start">
            <PButtonPure
              type="button"
              icon="menu-lines"
              hideLabel={{ base: true, s: false }}
              aria={{ 'aria-haspopup': 'dialog', 'aria-expanded': menuOpen }}
              onClick={() => setMenuOpen(true)}
            >
              Menu
            </PButtonPure>
            <PDrilldown
              open={menuOpen}
              activeIdentifier={activeIdentifier}
              onDismiss={() => setMenuOpen(false)}
              onUpdate={(event) => setActiveIdentifier(event.detail.activeIdentifier)}
            >
              <PDrilldownItem identifier="discover" label="Discover">
                <PDrilldownLink href="#experience">Racing experience</PDrilldownLink>
                <PDrilldownLink href="#wheel-catalog">Wheel catalog</PDrilldownLink>
              </PDrilldownItem>
              <PDrilldownItem identifier="wheels" label="Wheel collection">
                <PDrilldownLink href="#wheel-catalog">All wheels</PDrilldownLink>
                <PDrilldownLink href="#wheel-catalog">Structure</PDrilldownLink>
                <PDrilldownLink href="#wheel-catalog">Design style</PDrilldownLink>
                <PDrilldownLink href="#wheel-catalog">Application</PDrilldownLink>
              </PDrilldownItem>
              <PDrilldownItem identifier="company" label="Mercurius">
                <PDrilldownLink href="#about">About Mercurius</PDrilldownLink>
                <PDrilldownLink href="#contact">Contact</PDrilldownLink>
              </PDrilldownItem>
            </PDrilldown>
          </nav>

          <a href="#top" aria-label="Mercurius home" className="scheme-dark justify-self-center no-underline">
            <PHeading tag="h2" size="lg">MERCURIUS</PHeading>
          </a>

          <div className="scheme-dark flex flex-wrap items-center justify-end gap-static-md">
            <PLinkPure href="#wheel-catalog" icon="search" hideLabel>Search</PLinkPure>
            <PLinkPure href="#contact" icon="user" hideLabel>Contact</PLinkPure>
          </div>
        </div>
      </header>

      {children}

      <footer className="grid-template bg-surface py-fluid-lg">
        <div className="col-extended grid gap-fluid-md xs:grid-cols-2 md:grid-cols-3" aria-label="Regional settings">
          <PSelect name="region" label="Select your region" value="global">
            <PSelectOption value="global">Global</PSelectOption>
            <PSelectOption value="asia-pacific">Asia Pacific</PSelectOption>
            <PSelectOption value="europe">Europe</PSelectOption>
            <PSelectOption value="north-america">North America</PSelectOption>
          </PSelect>
        </div>

        <nav className="col-extended mb-fluid-lg mt-fluid-sm grid gap-x-fluid-md gap-y-fluid-lg xs:grid-cols-2 md:grid-cols-3" aria-label="Footer">
          <div className="flex flex-col gap-fluid-sm">
            <PHeading tag="h2" size="2xs" color="contrast-medium">Company</PHeading>
            <ul className="grid gap-fluid-sm">
              <li><PLinkPure href="#about" icon="none">About Mercurius</PLinkPure></li>
              <li><PLinkPure href="#experience" icon="none">Racing experience</PLinkPure></li>
              <li><PLinkPure href="#wheel-catalog" icon="none">Wheel catalog</PLinkPure></li>
            </ul>
          </div>
          <div className="flex flex-col gap-fluid-sm">
            <PHeading tag="h2" size="2xs" color="contrast-medium">Customer support</PHeading>
            <ul className="grid gap-fluid-sm">
              <li><PLinkPure href="#contact" icon="none">Contact</PLinkPure></li>
              <li><PLinkPure href="#wheel-catalog" icon="none">Product information</PLinkPure></li>
              <li><PLinkPure href="#contact" icon="none">Enquiries</PLinkPure></li>
            </ul>
          </div>
          <div className="flex flex-col gap-fluid-sm">
            <PHeading tag="h2" size="2xs" color="contrast-medium">Legal</PHeading>
            <ul className="grid gap-fluid-sm">
              <li><PLinkPure href="#legal" icon="none">Legal notice</PLinkPure></li>
              <li><PLinkPure href="#privacy" icon="none">Privacy notice</PLinkPure></li>
              <li><PLinkPure href="#accessibility" icon="none">Accessibility</PLinkPure></li>
            </ul>
          </div>
        </nav>

        <div className="col-extended grid gap-fluid-md">
          <PDivider />
          <div className="grid items-center gap-fluid-md sm:grid-cols-[auto_minmax(0,1fr)]">
            <div className="flex gap-fluid-md" aria-label="Social media">
              <PLinkPure href="#instagram" icon="logo-instagram" hideLabel>Instagram</PLinkPure>
              <PLinkPure href="#facebook" icon="logo-facebook" hideLabel>Facebook</PLinkPure>
              <PLinkPure href="#youtube" icon="logo-youtube" hideLabel>YouTube</PLinkPure>
            </div>
            <PText size="xs" color="contrast-medium">Wheel design / engineering / performance</PText>
          </div>
          <div className="grid justify-items-center gap-fluid-md">
            <PHeading tag="h2" size="lg">MERCURIUS</PHeading>
            <PText size="2xs" color="contrast-medium">© 2026 Mercurius. All rights reserved.</PText>
            <ul className="flex flex-wrap justify-center gap-fluid-md">
              <li><PLinkPure href="#legal" icon="none" size="xs" underline>Legal notice</PLinkPure></li>
              <li><PLinkPure href="#privacy" icon="none" size="xs" underline>Privacy notice</PLinkPure></li>
              <li><PLinkPure href="#accessibility" icon="none" size="xs" underline>Accessibility</PLinkPure></li>
            </ul>
          </div>
        </div>
      </footer>
    </>
  );
}

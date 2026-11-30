import { fireEvent, render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import App from './App';
import AppProviders from './providers/AppProviders';

describe('Mercurius landing page shell', () => {
  it('renders the PDS template header, drilldown navigation and footer', () => {
    const { container } = render(<AppProviders><App /></AppProviders>);
    expect(container.querySelector('header')).not.toBeNull();
    expect(container.querySelector('p-button-pure')).not.toBeNull();
    expect(container.querySelector('p-drilldown')).not.toBeNull();
    expect(container.querySelector('footer')).not.toBeNull();
    expect(container.querySelector('footer nav[aria-label="Footer"]')).not.toBeNull();
    expect(container.querySelector('footer')?.textContent).toContain('© 2026 Mercurius');
    expect(container.querySelector('#wheel-catalog')).not.toBeNull();
  });

  it('opens the navigation panel from the Menu control', () => {
    const { container } = render(<AppProviders><App /></AppProviders>);
    const menuButton = container.querySelector('p-button-pure') as HTMLElement;
    const drilldown = container.querySelector('p-drilldown') as HTMLElement;
    expect(menuButton).not.toBeNull();
    expect(drilldown).not.toBeNull();
    fireEvent.click(menuButton);
    expect((drilldown as HTMLElement & { open?: boolean }).open).toBe(true);
  });
});

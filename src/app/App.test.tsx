import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import App from './App';
import AppProviders from './providers/AppProviders';

describe('Mercurius application shell', () => {
  it('renders a PDS canvas with a top header, persistent sidebar, content and footer', () => {
    const { container } = render(
      <AppProviders>
        <App />
      </AppProviders>,
    );

    const canvas = container.querySelector('p-canvas');
    expect(canvas).not.toBeNull();
    expect(container.querySelector('[slot="header-start"]')?.textContent).toContain('MERCURIUS');
    expect(container.querySelector('[slot="header-end"]')).not.toBeNull();
    expect(container.querySelector('[slot="sidebar-start"] nav')).not.toBeNull();
    expect(container.querySelector('[slot="footer"] nav')).not.toBeNull();
    expect(container.querySelector('[slot="footer"]')?.textContent).toContain('© 2026 Mercurius');

    expect(container.querySelector('p-link-tile video')).not.toBeNull();
    expect(container.querySelector('video')?.getAttribute('src')).toContain(
      'pexels.com/download/video/',
    );
    expect(container.querySelector('main p-heading')?.textContent).toBe(
      'Wheel Product Catalog',
    );
    expect(container.querySelector('main p-input-search')).not.toBeNull();
    expect(container.querySelectorAll('main p-select')).toHaveLength(5);
    expect(screen.getByText('No published designs yet')).toBeInTheDocument();
  });

  it('allows the user to collapse and reopen the navigation sidebar', () => {
    const { container } = render(
      <AppProviders>
        <App />
      </AppProviders>,
    );

    const canvas = container.querySelector('p-canvas') as HTMLElement & {
      sidebarStartOpen?: boolean;
    };
    const toggle = screen.getByRole('button', { name: 'Toggle navigation sidebar' });

    fireEvent.click(toggle);
    expect(toggle.getAttribute('aria-expanded')).toBe('false');
    fireEvent.click(toggle);
    expect(toggle.getAttribute('aria-expanded')).toBe('true');
    expect(canvas).not.toBeNull();
  });
});

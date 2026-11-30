import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import App from './App';
import AppProviders from './providers/AppProviders';

describe('Mercurius application shell', () => {
  it('renders the public header, racing hero, and wheel catalog', () => {
    const { container } = render(
      <AppProviders>
        <App />
      </AppProviders>,
    );

    expect(container.querySelector('header p-text')?.textContent).toBe('MERCURIUS');
    expect(container.querySelector('header p-button')?.textContent).toContain('Menu');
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

  it('opens the PDS navigation flyout', () => {
    const { container } = render(
      <AppProviders>
        <App />
      </AppProviders>,
    );

    const menuButton = container.querySelector('header p-button');
    expect(menuButton).not.toBeNull();
    fireEvent.click(menuButton!);

    expect(screen.getAllByText('Racing experience').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Wheel product catalog').length).toBeGreaterThan(0);
  });
});

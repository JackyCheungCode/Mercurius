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

    expect(screen.getByText('MERCURIUS')).toBeInTheDocument();
    expect(screen.getByText('Menu')).toBeInTheDocument();
    expect(container.querySelector('p-link-tile video')).not.toBeNull();
    expect(container.querySelector('video')?.getAttribute('src')).toContain(
      'pexels.com/download/video/',
    );
    expect(screen.getByText('Wheel Product Catalog')).toBeInTheDocument();
    expect(screen.getByText('No published designs yet')).toBeInTheDocument();
  });

  it('opens the PDS navigation flyout', () => {
    render(
      <AppProviders>
        <App />
      </AppProviders>,
    );

    fireEvent.click(screen.getByText('Menu'));

    expect(screen.getByText('Racing experience')).toBeInTheDocument();
    expect(screen.getByText('Wheel product catalog')).toBeInTheDocument();
  });
});

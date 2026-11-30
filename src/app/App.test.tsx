import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import App from './App';
import AppProviders from './providers/AppProviders';

describe('Wheel product catalog', () => {
  it('renders the category menu and PDS filter controls', () => {
    const { container } = render(
      <AppProviders>
        <App />
      </AppProviders>,
    );

    expect(screen.getByText('Wheel Product Catalog')).toBeInTheDocument();
    expect(screen.getByText('All Wheels')).toBeInTheDocument();
    expect(screen.getByText('Design Style')).toBeInTheDocument();
    expect(container.querySelector('p-input-search')).not.toBeNull();
    expect(container.querySelectorAll('p-select')).toHaveLength(5);
    expect(screen.getByText('No published designs yet')).toBeInTheDocument();
  });
});

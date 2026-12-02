import { fireEvent, render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import App from './App';
import AppProviders from './providers/AppProviders';

describe('Mercurius commerce experience', () => {
  it('renders the PDS-powered brand storefront and navigation', () => {
    const { container, getByText } = render(<AppProviders><App /></AppProviders>);
    expect(container.querySelector('header')).not.toBeNull();
    expect(container.querySelector('footer')).not.toBeNull();
    expect(container.querySelector('p-heading')?.textContent).toContain('MERCURIUS');
    expect(getByText(/FORM FOLLOWS/i)).toBeDefined();
    expect(container.querySelector('nav[aria-label="Main navigation"]')).not.toBeNull();
  });

  it('navigates to the wheel collection and renders product discovery controls', () => {
    const { container, getByText } = render(<AppProviders><App /></AppProviders>);
    fireEvent.click(getByText('Wheels'));
    expect(getByText('The collection.')).toBeDefined();
    expect(container.querySelector('p-input-search')).not.toBeNull();
    expect(container.querySelector('p-select')).not.toBeNull();
    expect(getByText('Aero Monoblock')).toBeDefined();
  });

  it('opens a product specification panel', () => {
    const { container, getByText, getAllByText } = render(<AppProviders><App /></AppProviders>);
    fireEvent.click(getByText('Wheels'));
    fireEvent.click(getAllByText('View specification')[0]);
    expect(container.querySelector('p-flyout')).not.toBeNull();
    expect(getByText('Technical specification')).toBeDefined();
  });

  it('provides a product management workspace', () => {
    const { getByText } = render(<AppProviders><App /></AppProviders>);
    fireEvent.click(getByText('Admin workspace'));
    expect(getByText('Management workspace.')).toBeDefined();
    expect(getByText('D1 ADMIN API · TOKEN REQUIRED')).toBeDefined();
    expect(getByText('Product catalogue')).toBeDefined();
    expect(getByText('Connect admin API')).toBeDefined();
  });

  it('provides a vehicle fitment selection flow', () => {
    const { getByText } = render(<AppProviders><App /></AppProviders>);
    fireEvent.click(getByText('Vehicle fitment'));
    expect(getByText('Find your fitment.')).toBeDefined();
    expect(getByText('Show compatible designs')).toBeDefined();
  });
});

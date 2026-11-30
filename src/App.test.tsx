import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import App from './App';

describe('Mercurius application shell', () => {
  it('renders the project foundation using PDS components', () => {
    render(<App />);

    expect(
      screen.getByRole('heading', { name: /a precise foundation/i }),
    ).toBeInTheDocument();
    expect(screen.getByText('Design system')).toBeInTheDocument();
  });

  it('reveals the edge request architecture', () => {
    render(<App />);

    fireEvent.click(screen.getByRole('button', { name: /view architecture/i }));

    expect(screen.getByText(/Browser → Cloudflare Worker/i)).toBeInTheDocument();
  });
});

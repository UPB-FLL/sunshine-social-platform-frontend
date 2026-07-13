import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the Sunshine Social brand on the landing page', () => {
  render(<App />);
  const brand = screen.getAllByText(/sunshine social/i);
  expect(brand.length).toBeGreaterThan(0);
});

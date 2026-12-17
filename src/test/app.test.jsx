import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { afterEach, expect, test, vi } from 'vitest';
import AuthForm from '../components/AuthForm.jsx';
import { ProductsProvider, useProducts } from '../context/ProductsContext.jsx';
import { api } from '../api/client.js';

afterEach(() => { cleanup(); vi.unstubAllGlobals(); });

// 1. Submitting an empty login form shows an error
test('shows validation errors', () => {
  const { container } = render(
    <AuthForm label="Login" fields={[['phone', 'tel', 'Phone Number']]} />
  );
  fireEvent.submit(container.querySelector('form'));
  expect(screen.getByText('Please complete all required fields.')).toBeTruthy();
});

// 2. Products from db.json are shared through ProductsContext
function Probe() {
  const { data } = useProducts();
  return <p>{data[0].title}</p>;
}

test('loads products from context', () => {
  render(<ProductsProvider><Probe /></ProductsProvider>);
  expect(screen.getByText('Tailored Blazer')).toBeTruthy();
});

// 3. The api() helper throws an error when the request fails
test('reports API errors', async () => {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 500 }));
  await expect(api('/reviews.json')).rejects.toThrow('Request failed (500)');
});

import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { afterEach, expect, test, vi } from 'vitest';
import AuthForm from '../components/AuthForm.jsx';
import { ProductsProvider, useProducts } from '../context/ProductsContext.jsx';

afterEach(() => { cleanup(); vi.unstubAllGlobals(); });

test('shows validation errors', () => {
  render(<AuthForm label="Sign In" fields={[['email', 'email', 'Email']]} />);
  fireEvent.click(screen.getByText('Sign In'));
  expect(screen.getByText('Email is required')).toBeTruthy();
});

function Probe() {
  const { loading, error, data } = useProducts();
  return <p>{loading ? 'loading' : error || data[0].title}</p>;
}
const show = (response) => {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue(response));
  render(<ProductsProvider><Probe /></ProductsProvider>);
};

test('loads products from the API', async () => {
  show({ ok: true, json: async () => [{ title: 'Blazer' }] });
  expect(await screen.findByText('Blazer')).toBeTruthy();
});

test('reports API errors', async () => {
  show({ ok: false, status: 500 });
  expect(await screen.findByText('Request failed (500)')).toBeTruthy();
});

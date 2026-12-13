
const BASE = (import.meta.env.VITE_API_URL || '').replace(/\/+$/, '');

export async function api(path, options = {}) {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const url = `${BASE}${normalizedPath}`;

  const res = await fetch(url, {
    ...options,
    headers: {
      ...options.headers
    }
  });

  if (!res.ok) {
    throw new Error(`Request failed (${res.status}): ${url}`);
  }

  const contentType = res.headers.get('content-type') || '';

  if (!contentType.includes('application/json')) {
    throw new Error(
      `Expected JSON but received HTML or another response from ${url}. Check your products.json file.`
    );
  }

  return res.json();
}

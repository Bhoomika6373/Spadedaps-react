// Demo stock levels (a real site would ask a database)
export function stockStatus(seed) {
  let h = 0;
  for (const c of seed) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const n = h % 10;
  if (n < 2) return { label: 'Out of stock', cls: 'out', available: false };
  if (n < 5) return { label: 'Low stock', cls: 'low', available: true };
  return { label: 'In stock', cls: 'in', available: true };
}
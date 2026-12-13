import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useProducts } from '../context/ProductsContext.jsx';
import { useCart } from '../context/CartContext.jsx';

export default function SearchBar() {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const { addToCart } = useCart();
  const { data, loading, error } = useProducts();
  const boxRef = useRef(null);

  // close when clicking outside or pressing Escape
  useEffect(() => {
    const onClick = (e) => {
      if (boxRef.current && !boxRef.current.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('mousedown', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  const q = query.trim().toLowerCase();
  const results = useMemo(
    () => (q ? data.filter((p) => `${p.title} ${p.alt} ${p.category}`.toLowerCase().includes(q)) : []),
    [data, q]
  );

  const clear = () => {
    setQuery('');
    setOpen(false);
  };

  return (
    <div className="header-search" ref={boxRef}>
      <input
        type="text"
        placeholder="Search products..."
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        aria-label="Search products"
      />
      {query && (
        <button className="search-clear" onClick={clear} aria-label="Clear search">✕</button>
      )}

      {open && q && (
        <div className="search-results">
          {results.length === 0 ? (
            <p className="search-none">{loading ? 'Loading…' : error ? 'Search is unavailable right now.' : `No products found for "${query}"`}</p>
          ) : (
            results.map((item) => (
              <div className="search-item" key={item.id}>
                <img src={item.img} alt={item.alt} />
                <div className="search-info">
                  <Link to={`/${item.category}/${item.id}`} onClick={clear}>{item.title}</Link>
                  <span>{item.category} · ₹{item.price}</span>
                </div>
                <button
                  className="search-add"
                  onClick={() => addToCart(item.cartName || item.title, item.price)}
                >
                  Add
                </button>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
import { useEffect, useState } from 'react';
import { stockStatus } from '../utils/stock.js';

const stores = [
  'Kharar · 123 Fashion Avenue',
  'Chandigarh · Sector 17 Plaza',
  'Mohali · Phase 7 Market',
  'Ludhiana · Model Town',
];

export default function AvailabilityModal({ item, size, mode, onClose }) {
  const [pin, setPin] = useState('');
  const [result, setResult] = useState(null);
    // freeze the page behind the popup while it is open
  useEffect(() => {
    document.body.classList.add('modal-open');
    return () => document.body.classList.remove('modal-open');
  }, []);

  const check = (e) => {
    e.preventDefault();
    if (!/^\d{6}$/.test(pin)) {
      setResult({ error: 'Enter a valid 6-digit pincode.' });
      return;
    }
    setResult(stockStatus(item.title + size + pin));
  };

  return (
    <div className="avail-overlay" onClick={onClose}>
      <div className="avail-box" onClick={(e) => e.stopPropagation()}>
        <button className="avail-close" onClick={onClose} aria-label="Close">&times;</button>
        <h3>{mode === 'store' ? 'Find in store' : 'Check availability'}</h3>
        <p className="avail-sub">
          {item.title}{size ? ` · Size ${size}` : ''}
        </p>

        {mode === 'store' ? (
          <ul className="store-list">
            {stores.map((s) => {
              const st = stockStatus(item.title + size + s);
              return (
                <li key={s}>
                  <span>{s}</span>
                  <span className={`badge ${st.cls}`}>{st.label}</span>
                </li>
              );
            })}
          </ul>
        ) : (
          <form onSubmit={check} className="avail-form">
            <input
              type="text"
              inputMode="numeric"
              maxLength={6}
              placeholder="Enter your pincode"
              value={pin}
              onChange={(e) => setPin(e.target.value)}
            />
            <button type="submit" className="btn-cart">Check</button>
            {result && (
              <p className="avail-result">
                {result.error ? (
                  result.error
                ) : result.available ? (
                  <>
                    <span className={`badge ${result.cls}`}>{result.label}</span>
                    {' '}Delivery in 3–5 days.
                  </>
                ) : (
                  <>
                    <span className="badge out">Out of stock</span>
                    {' '}Not available for this pincode right now.
                  </>
                )}
              </p>
            )}
          </form>
        )}
      </div>
    </div>
  );
}
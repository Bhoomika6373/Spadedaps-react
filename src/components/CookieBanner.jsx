import { useState } from 'react';

const KEY = 'spadedaps_cookies';

export default function CookieBanner() {
  const [choice, setChoice] = useState(() => localStorage.getItem(KEY));
  if (choice) return null;

  const save = (value) => {
    localStorage.setItem(KEY, value);
    setChoice(value);
  };

  return (
    <div className="cookie-banner" role="dialog" aria-label="Cookie consent">
      <div className="cookie-text">
        <h4>We value your privacy</h4>
        <p>
          We use cookies to remember your cart, wishlist and preferences, and to improve your
          shopping experience.
        </p>
      </div>
      <div className="cookie-actions">
        <button className="cookie-reject" onClick={() => save('rejected')}>Reject</button>
        <button className="cookie-accept" onClick={() => save('accepted')}>Accept All</button>
      </div>
    </div>
  );
}
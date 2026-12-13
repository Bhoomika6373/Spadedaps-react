import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import { useWishlist } from '../context/WishlistContext.jsx';
import SearchBar from './SearchBar.jsx';
const links = [
  ['/home', 'Home'],
  ['/men', 'Men'],
  ['/women', 'Women'],
  ['/accessories', 'Accessories'],
  ['/collections', 'Collections'],
  ['/quiz', 'Style Quiz'],
  ['/about', 'About'],
  ['/contact', 'Contact'],
];

export default function Header() {
  const { count } = useCart();
  const { count: wishlistCount } = useWishlist();
  const [light, setLight] = useState(() => localStorage.getItem('theme') === 'light');

  useEffect(() => {
    document.body.classList.toggle('light-theme', light);
    localStorage.setItem('theme', light ? 'light' : 'dark');
  }, [light]);

  return (
    <header className="site-header">
      <div className="announce-bar">
        <p>&#10022; Free Shipping On All Orders Over &#8377;2500 &#10022;</p>
      </div>
      <div className="header-main">
         <SearchBar />
        <Link className="brand-logo" to="/home">
          <span className="brand-tiny">Contemporary</span>
          <span className="brand-main">SpadedapS</span>
          <span className="brand-tagline">Premium Fashion House</span>
        </Link>
        <div className="header-actions">
          <a href="#signin">Login</a>
          <a href="#signup">Sign Up</a>
       
          <Link to="/wishlist" className="icon-btn" aria-label="Wishlist">
  ♡
  <span className="cart-count" style={{ display: wishlistCount > 0 ? 'flex' : 'none' }}>{wishlistCount}</span>
</Link>
          <a href="#cart" className="icon-btn" aria-label="Cart">
            &#128717;
            <span className="cart-count" style={{ display: count > 0 ? 'flex' : 'none' }}>{count}</span>
          </a>
          <button className="icon-btn" aria-label="Toggle theme" onClick={() => setLight(!light)}>
            {light ? '🌙' : '☀️'}
          </button>
        </div>
      </div>
      <nav>
        <ul className="nav-links">
          {links.map(([to, label]) => (
            <li key={to}><NavLink to={to}>{label}</NavLink></li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

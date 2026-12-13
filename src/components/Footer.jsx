import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="site-footer-big">
      <div className="footer-grid">
        <div className="footer-brand">
          <p className="footer-logo">SpadedapS</p>
          <p>Timeless craftsmanship meets modern style. Curated fashion for every story you wear.</p>
          <div className="socials">
            <a href="#" aria-label="Instagram">IG</a>
            <a href="#" aria-label="Facebook">FB</a>
            <a href="#" aria-label="Pinterest">PT</a>
          </div>
        </div>
        <div className="footer-links">
          <h3>Shop</h3>
          <Link to="/men">Men</Link>
          <Link to="/women">Women</Link>
          <Link to="/accessories">Accessories</Link>
          <Link to="/collections">Collections</Link>
        </div>
        <div className="footer-links">
          <h3>Account</h3>
          <a href="#signin">Sign In</a>
          <a href="#signup">Sign Up</a>
          <a href="#signout">Sign Out</a>
        </div>
        <div className="footer-cta">
          <h3>Know More</h3>
          <p>Learn about our story or reach out with any questions.</p>
          <div className="footer-cta-buttons">
            <Link to="/about" className="btn-outline">About Us</Link>
            <Link to="/contact" className="btn-primary">Contact Us</Link>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2026 SpadedapS. All Rights Reserved.</p>
      </div>
    </footer>
  );
}

import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import Modals from './Modals.jsx';
import { useCart } from '../context/CartContext.jsx';

export default function Layout() {
  const { toast } = useCart();
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <Header />
      <Outlet />
      <Footer />
      <Modals />
      <div className={`cart-toast ${toast ? 'show' : ''}`}>{toast}</div>
    </>
  );
}

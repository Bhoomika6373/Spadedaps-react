
import { Routes, Route } from 'react-router-dom';

import Layout from './components/Layout.jsx';

import Loading from './pages/Loading.jsx';
import Home from './pages/Home.jsx';
import ProductPage from './pages/ProductPage.jsx';
import About from './pages/About.jsx';
import Contact from './pages/Contact.jsx';
import Wishlist from './pages/Wishlist.jsx';
import CategoryLayout from './pages/CategoryLayout.jsx';
import ProductDetail from './pages/ProductDetail.jsx';
import NotFound from './pages/NotFound.jsx';
import Quiz from './pages/Quiz.jsx';
import Checkout from './pages/Checkout.jsx';

export default function App() {
  return (
    <Routes>

      {/* LOADING PAGE */}
      <Route path="/" element={<Loading />} />

      {/* MAIN WEBSITE LAYOUT */}
      <Route element={<Layout />}>

        {/* MAIN PAGES */}
        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/quiz" element={<Quiz />} />

        {/* CHECKOUT PAGE */}
        <Route path="/checkout" element={<Checkout />} />

        {/* CATEGORY AND PRODUCT PAGES */}
        <Route path="/:pageKey" element={<CategoryLayout />}>
          <Route index element={<ProductPage />} />
          <Route path=":productId" element={<ProductDetail />} />
        </Route>

        {/* 404 PAGE */}
        <Route path="*" element={<NotFound />} />

      </Route>
    </Routes>
  );
}

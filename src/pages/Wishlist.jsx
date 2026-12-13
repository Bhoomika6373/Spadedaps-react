import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero.jsx';
import { useWishlist } from '../context/WishlistContext.jsx';
import { useCart } from '../context/CartContext.jsx';

export default function Wishlist() {
  const { items, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  return (
    <>
      <PageHero title="My Wishlist" subtitle="Pieces you've saved for later." />
      <main>
        {items.length === 0 ? (
          <p className="wish-empty">
            Your wishlist is empty. <Link to="/men">Start browsing</Link>
          </p>
        ) : (
          <section className="grid">
            {items.map((item) => (
              <article className="card" key={item.title}>
                <img src={item.img} alt={item.alt} />
                <h3>{item.title}</h3>
                <p>&#8377;{item.price}</p>
                <button
                  className="btn-cart"
                  onClick={() => addToCart(item.cartName || item.title, item.price)}
                >
                  Add to Cart
                </button>
                <button className="btn-cart wish-remove" onClick={() => removeFromWishlist(item.title)}>
                  Remove
                </button>
              </article>
            ))}
          </section>
        )}
      </main>
    </>
  );
}
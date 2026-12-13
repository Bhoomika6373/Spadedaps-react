
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import { useWishlist } from '../context/WishlistContext.jsx';
import AvailabilityModal from './AvailabilityModal.jsx';

const clothingSizes = ['XS', 'S', 'M', 'L', 'XL'];
const shoeSizes = ['6', '7', '8', '9', '10'];

export default function ProductCard({ item, clothing = false }) {
  const { addToCart } = useCart();
  const { isWished, toggleWishlist } = useWishlist();

  const [size, setSize] = useState('');
  const [error, setError] = useState('');
  const [modal, setModal] = useState(null);

  const isShoe = /loafers|heels/i.test(item.title);
  const sizes = clothing ? (isShoe ? shoeSizes : clothingSizes) : [];
  const wished = isWished(item.title);

  const missingSize = () => {
    if (sizes.length > 0 && !size) {
      setError('Please select a size');
      return true;
    }

    setError('');
    return false;
  };

  // Add complete product details to cart
  const add = () => {
    if (missingSize()) return;

    addToCart({
      id: item.id,
      name: item.cartName || item.title,
      price: item.price,
      image: item.img,
      size: size,
      color: item.color || ''
    });
  };

  const open = (mode) => {
    if (missingSize()) return;
    setModal(mode);
  };

  return (
    <article className="card">
      <button
        className={`wish-btn ${wished ? 'active' : ''}`}
        aria-label={wished ? 'Remove from wishlist' : 'Add to wishlist'}
        onClick={() => toggleWishlist(item)}
      >
        {wished ? '♥' : '♡'}
      </button>

      <img src={item.img} alt={item.alt || item.title} />

      <h3>
        <Link to={`/${item.category}/${item.id}`}>
          {item.title}
        </Link>
      </h3>

      <p>&#8377;{item.price}</p>

      {sizes.length > 0 && (
        <>
          <div className="size-row">
            {sizes.map((s) => (
              <button
                key={s}
                type="button"
                className={`size-btn ${size === s ? 'on' : ''}`}
                onClick={() => {
                  setSize(s);
                  setError('');
                }}
              >
                {s}
              </button>
            ))}
          </div>

          {error && <p className="size-error">{error}</p>}
        </>
      )}

      <button className="btn-cart" onClick={add}>
        Add to Cart
      </button>

      {clothing && (
        <div className="card-links">
          <button onClick={() => open('availability')}>
            Check availability
          </button>

          <button onClick={() => open('store')}>
            Find in store
          </button>
        </div>
      )}

      {modal && (
        <AvailabilityModal
          item={item}
          size={size}
          mode={modal}
          onClose={() => setModal(null)}
        />
      )}
    </article>
  );
}

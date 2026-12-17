
import {
  createContext,
  useContext,
  useEffect,
  useState,
  useRef,
  useCallback,
  useMemo
} from 'react';

import database from '../../db.json';

const CART_KEY = 'spadedaps_cart';
const CartContext = createContext(null);

function getItemKey(item) {
  return [
    item.id || item.name,
    item.size || '',
    item.color || ''
  ].join('-');
}

// Find a product's photo by id or name (also matches old names like "Tailored Blazer (M)")
function findImage(item) {
  const name = (item.name || '').replace(/\s*\([^)]*\)$/, '').toLowerCase();

  const product = database.products.find(
    (p) =>
      p.id === item.id ||
      p.title.toLowerCase() === name ||
      p.cartName?.toLowerCase() === name
  );

  return product?.img || '';
}

function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(CART_KEY)) || [];

    return saved.map((item) => ({
      ...item,
      cartKey: item.cartKey || getItemKey(item),
      image: item.image || item.img || findImage(item),
      qty: Number(item.qty) || 1
    }));
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [cart, setCart] = useState(loadCart);
  const [toast, setToast] = useState('');
  const timer = useRef(null);

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }, [cart]);

  const addToCart = useCallback((productOrName, oldPrice) => {
    const product =
      typeof productOrName === 'object'
        ? productOrName
        : { name: productOrName, price: oldPrice };

    const newItem = {
      id: product.id || product.name,
      name: product.name,
      price: Number(product.price) || 0,
      image: product.image || product.img || findImage(product),
      size: product.size || '',
      color: product.color || '',
      qty: 1
    };

    newItem.cartKey = getItemKey(newItem);

    setCart((previousCart) => {
      const existing = previousCart.find(
        (item) => (item.cartKey || getItemKey(item)) === newItem.cartKey
      );

      if (existing) {
        return previousCart.map((item) =>
          (item.cartKey || getItemKey(item)) === newItem.cartKey
            ? { ...item, qty: item.qty + 1 }
            : item
        );
      }

      return [...previousCart, newItem];
    });

    setToast(`${newItem.name} added to cart`);

    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(''), 1800);
  }, []);

  const changeQty = useCallback((item, delta) => {
    const key = typeof item === 'object'
      ? (item.cartKey || getItemKey(item))
      : item;

    setCart((previousCart) =>
      previousCart
        .map((product) => {
          const productKey = product.cartKey || getItemKey(product);

          return productKey === key
            ? { ...product, qty: product.qty + delta }
            : product;
        })
        .filter((product) => product.qty > 0)
    );
  }, []);

  const removeFromCart = useCallback((item) => {
    const key = typeof item === 'object'
      ? (item.cartKey || getItemKey(item))
      : item;

    setCart((previousCart) =>
      previousCart.filter(
        (product) => (product.cartKey || getItemKey(product)) !== key
      )
    );
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const count = useMemo(
    () => cart.reduce((sum, item) => sum + item.qty, 0),
    [cart]
  );

  const total = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.qty, 0),
    [cart]
  );

  return (
    <CartContext.Provider
      value={{
        cart,
        count,
        total,
        toast,
        addToCart,
        changeQty,
        removeFromCart,
        clearCart
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);

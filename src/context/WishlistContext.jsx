import { createContext, useContext, useEffect, useState } from 'react';

const KEY = 'spadedaps_wishlist';
const WishlistContext = createContext(null);

function load() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || [];
  } catch {
    return [];
  }
}

export function WishlistProvider({ children }) {
  const [items, setItems] = useState(load);

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(items));
  }, [items]);

  const isWished = (title) => items.some((i) => i.title === title);

  const toggleWishlist = (item) =>
    setItems((prev) =>
      prev.some((i) => i.title === item.title)
        ? prev.filter((i) => i.title !== item.title)
        : [...prev, item]
    );

  const removeFromWishlist = (title) =>
    setItems((prev) => prev.filter((i) => i.title !== title));

  return (
    <WishlistContext.Provider
      value={{ items, count: items.length, isWished, toggleWishlist, removeFromWishlist }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export const useWishlist = () => useContext(WishlistContext);
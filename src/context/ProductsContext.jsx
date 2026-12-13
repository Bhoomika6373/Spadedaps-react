
import {
  createContext,
  useContext,
  useState,
  useCallback
} from 'react';

import database from '../../db.json';

const ProductsContext = createContext(null);

const initialProducts = Array.isArray(database.products)
  ? database.products
  : [];

export function ProductsProvider({ children }) {
  const [data, setDataState] = useState(initialProducts);

  const retry = useCallback(() => {
    setDataState(initialProducts);
  }, []);

  const setData = useCallback((updater) => {
    setDataState((current) => updater(current));
  }, []);

  const value = {
    data,
    loading: false,
    error: '',
    retry,
    setData
  };

  return (
    <ProductsContext.Provider value={value}>
      {children}
    </ProductsContext.Provider>
  );
}

export const useProducts = () => useContext(ProductsContext);

import { useMemo } from 'react';
import { Link, useOutletContext, useParams, useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard.jsx';

const filters = {
  winter: ['Tailored Blazer', 'Bomber Jacket', 'Wool Sweater', 'Wool Coat'],
  summer: ['Silk Blouse', 'Pleated Skirt', 'Top', 'Evening Dress'],
  jewellery: ['Statement Earrings', 'Layered Necklace'],
};

export default function ProductPage() {
  const products = useOutletContext();
  const { pageKey } = useParams();
  const [params] = useSearchParams();
  const filter = params.get('filter');

  const items = useMemo(
    () => (filters[filter] ? products.filter((p) => filters[filter].includes(p.title)) : products),
    [products, filter]
  );

  return (
    <>
      {filters[filter] && (
        <p className="filter-note">
          Showing: <strong>{filter}</strong> · <Link to={`/${pageKey}`}>Show all</Link>
        </p>
      )}
      {items.length === 0 ? (
        <p className="wish-empty">No products here yet.</p>
      ) : (
        <section className="grid">
          {items.map((item) => (
            <ProductCard key={item.id} item={item} clothing={pageKey === 'men' || pageKey === 'women'} />
          ))}
        </section>
      )}
    </>
  );
}

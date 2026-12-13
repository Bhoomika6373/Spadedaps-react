import { Link, useOutletContext, useParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard.jsx';

export default function ProductDetail() {
  const { pageKey, productId } = useParams();
  const item = useOutletContext().find((p) => p.id === productId);

  return (
    <>
      <p className="filter-note"><Link to={`/${pageKey}`}>Back to all products</Link></p>
      {item ? (
        <section className="grid">
          <ProductCard key={item.id} item={item} clothing={pageKey === 'men' || pageKey === 'women'} />
        </section>
      ) : (
        <p className="wish-empty">Product not found.</p>
      )}
    </>
  );
}

import { Outlet, useParams } from 'react-router-dom';
import PageHero from '../components/PageHero.jsx';
import { useProducts } from '../context/ProductsContext.jsx';
import NotFound from './NotFound.jsx';

const meta = {
  men: ['Menswear', 'Sharp tailoring and everyday essentials, built to last.'],
  women: ['Womenswear', 'Elegant silhouettes and versatile pieces for every moment.'],
  accessories: ['Accessories', 'The finishing touches that make every outfit complete.'],
  collections: ['Seasonal Collections', 'Curated edits built around a single mood, season, or story.'],
};

export default function CategoryLayout() {
  const { pageKey } = useParams();
  const { data, loading, error, retry } = useProducts();
  if (!meta[pageKey]) return <NotFound />;
  const [title, subtitle] = meta[pageKey];

  return (
    <>
      <PageHero title={title} subtitle={subtitle} />
      <main>
        {loading ? (
          <p className="wish-empty" role="status">Loading products…</p>
        ) : error ? (
          <p className="wish-empty" role="alert">
            Could not load products. {error} <button className="btn-outline" onClick={retry}>Try again</button>
          </p>
        ) : (
          <Outlet context={data.filter((p) => p.category === pageKey)} />
        )}
      </main>
    </>
  );
}

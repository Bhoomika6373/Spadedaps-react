import CookieBanner from '../components/CookieBanner.jsx';
import { Link, useNavigate } from 'react-router-dom';
import ReviewForm from '../components/ReviewForm.jsx';

const categories = [
  ['/winter.jpg', 'Winter couture', 'Winter Couture', '/men?filter=winter'],
  ['/accessories.jpg', 'Accessories', 'Accessories', '/accessories'],
  ['/summer.jpg', 'Summer couture', 'Summer Couture', '/women?filter=summer'],
  ['/jewellry.jpg', 'Jewelry', 'Jewelry', '/accessories?filter=jewellery'],
];

const brands = ['The Edit', 'Moda Daily', 'Lookbook', 'Elevate Mag', 'Style Co.'];

const reviews = [
  { stars: '★★★★★', text: 'The quality is far beyond what I expected for the price. My winter coat still looks brand new after months of wear.', name: 'Ananya Sharma' },
  { stars: '★★★★★', text: 'Fast shipping, beautiful packaging, and the fit was exactly true to size. SpadedapS is now my go-to for everyday essentials.', name: 'Rohit Malhotra' },
  { stars: '★★★★☆', text: 'Loved the accessories collection especially. The earrings I ordered get compliments every single time I wear them.', name: 'Priya Nair' },
];

export default function Home() {
  const navigate = useNavigate();

  return (
    <main>
       <CookieBanner />
      <section className="hero-collage">
        <div className="collage-grid">
          <img src="/homepage1.jpg" alt="Winter look one" />
          <img src="/spade.jpg" alt="Winter collection feature" />
          <img src="/homepage.jpg" alt="Winter look two" />
          <div className="collage-shade"></div>
          <div className="collage-overlay fade-up">
            <span className="script">New</span>
            <h1>WINTER<br />COLLECTION</h1>
            <p className="tagline">Classic Winter Fits</p><br />
            <Link to="/collections" className="btn-shop">Shop Now</Link>
          </div>
        </div>
      </section>

      <section className="category-strip">
        <h2>Shop Categories</h2>
        <div className="section-divider left"></div>
        <div className="category-grid">
          {categories.map(([src, alt, label, to]) => (
            <article
              key={label}
              className="cat-clickable"
              role="link"
              tabIndex={0}
              onClick={() => navigate(to)}
              onKeyDown={(e) => e.key === 'Enter' && navigate(to)}
            >
              <figure><img src={src} alt={alt} /></figure>
              <figcaption>{label}</figcaption>
            </article>
          ))}
        </div>
      </section>

      <section className="video-section">
        <div className="video-text fade-up">
          <h2>Our Story In Motion</h2>
          <div className="section-divider"></div>
          <p>A behind-the-scenes look at how every SpadedapS piece comes to life — from fabric to finished look.</p>
        </div>
        <video className="brand-video" controls>
          <source src="/video.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </section>

      <section className="brand-ticker">
        <div className="ticker-track">
          {[...brands, ...brands].map((b, i) => <span key={i}>{b}</span>)}
        </div>
      </section>

      <section className="about-split">
        <div className="about-collage">
          <img className="about-img-main" src="/studio.jpg" alt="Our studio" />
          <img className="about-img-accent" src="/brand.jpg" alt="Craftsmanship detail" />
        </div>
        <div className="about-content fade-up">
          <h2>About Us</h2>
          <p>Welcome to our boutique clothing brand, where fashion meets individuality.</p>
          <p>We curate a meticulously crafted collection that celebrates unique styles, embraces diversity, and empowers individuals to express their true selves through fashion. Discover garments that effortlessly blend quality, comfort, and trendsetting design, allowing you to make a bold statement with every step you take.</p>
          <Link to="/contact" className="btn-outline">Contact Us</Link>
        </div>
      </section>

      <section className="reviews-section">
        <div className="reviews-heading fade-up">
          <h2>What Our Customers Say</h2>
          <div className="section-divider"></div>
        </div>
        <div className="reviews-grid">
          {reviews.map((r) => (
            <article className="review-card" key={r.name}>
              <p className="review-stars">{r.stars}</p>
              <p className="review-text">"{r.text}"</p>
              <p className="review-name">{r.name}</p>
              <p className="review-role">Verified Buyer</p>
            </article>
          ))}
        </div>

        <ReviewForm />
      </section>
    </main>
  );
}
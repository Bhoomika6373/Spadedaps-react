import PageHero from '../components/PageHero.jsx';

const values = [
  ['Quality First', 'Every piece is checked for stitching, fabric, and finish before it reaches you.'],
  ['Honest Pricing', 'No inflated markups — just fair prices for genuinely well-made clothing.'],
  ['Made to Last', 'Timeless design over fast trends, so your wardrobe stays relevant for years.'],
];

export default function About() {
  return (
    <>
      <PageHero title="About SpadedapS" subtitle="Where craftsmanship meets everyday confidence." />
      <main>
        <section className="about-text">
          <h2>Our Story</h2>
          <p>
            SpadedapS started as a small idea: fashion should be simple to shop for, and it should feel
            personal. We bring together everyday essentials and statement pieces for men, women, and every
            occasion in between, without compromising on quality or price.
          </p>
          <p>
            Our team hand-picks every collection, working with makers who care about good fabric and honest
            craftsmanship. Whether you're here for a wardrobe refresh or a single standout piece, we're glad
            you stopped by.
          </p>
        </section>
        <section className="values-grid">
          {values.map(([title, text]) => (
            <article className="value-card" key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </section>
      </main>
    </>
  );
}

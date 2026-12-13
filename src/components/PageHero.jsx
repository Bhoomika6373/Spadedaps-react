export default function PageHero({ title, subtitle }) {
  return (
    <header className="page-hero">
      <h1 className="fade-up">{title}</h1>
      <p className="fade-up">{subtitle}</p>
    </header>
  );
}

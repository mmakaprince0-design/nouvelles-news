import Dateline from "./Dateline.jsx";
import Nav from "./Nav.jsx";
import Footer from "./Footer.jsx";

export default function PageShell({ label, title, intro, children }) {
  return (
    <div className="page">
      <Nav dark />
      <section className="category-hero">
        <Nav />
        <div className="category-hero-content">
          <Dateline label={label} dark />
          <h1>{title}</h1>
          {intro && <p>{intro}</p>}
        </div>
      </section>
      <section className="section-light">
        <div className="prose">{children}</div>
      </section>
      <Footer />
    </div>
  );
}
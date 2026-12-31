import Dateline from "@/components/Dateline";
import Nav from "@/components/Nav";
import ArticleCard from "@/components/ArticleCard";
import Footer from "@/components/Footer";
import { getArticles } from "@/lib/articles";
import { CATEGORIES } from "@/data";

export function generateStaticParams() {
  return CATEGORIES.map((name) => ({ name }));
}

export async function generateMetadata({ params }) {
  const { name } = await params;
  return { title: `${decodeURIComponent(name)} | Nouvelles` };
}

export default async function CategoryPage({ params }) {
  const { name } = await params;
  const category = decodeURIComponent(name);
  const articles = await getArticles();
  const items = articles.filter((a) => a.category === category);
  const display = items.length ? items : articles;

  return (
    <div className="page">
      <Nav dark />
      <section className="category-hero">
        <Nav current={category} dark />
        <div className="category-hero-content">
          <Dateline label="SECTION" dark />
          <h1>{category}</h1>
          <p>
            {items.length} {items.length === 1 ? "story" : "stories"} this week
          </p>
        </div>
      </section>

      <section className="section-light">
        <div className="category-grid">
          {display.map((a) => (
            <ArticleCard key={a.id} article={a} variant="featured" />
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
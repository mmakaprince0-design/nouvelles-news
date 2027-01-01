import Dateline from "@/components/Dateline";
import Nav from "@/components/Nav";
import ArticleCard from "@/components/ArticleCard";
import Footer from "@/components/Footer";
import { getArticles, normalizeCategory } from "@/lib/articles";
import { CATEGORIES } from "@/data";

export function generateStaticParams() {
  return CATEGORIES.map((name) => ({ name }));
}

export async function generateMetadata({ params }) {
  const { name } = await params;
  const category = normalizeCategory(decodeURIComponent(name));
  return {
    title: `${category} | Nouvelles News`,
    description: `Latest ${category} stories and explainers from Nouvelles News.`,
    alternates: { canonical: `/category/${category}/` },
  };
}

export default async function CategoryPage({ params }) {
  const { name } = await params;
  const category = normalizeCategory(decodeURIComponent(name));
  const articles = await getArticles();
  const items = articles
    .filter((a) => a.category === category)
    .sort((a, b) => new Date(b.publishedAt || 0) - new Date(a.publishedAt || 0));

  return (
    <div className="page">
      <Nav dark />
      <section className="category-hero">
        <div className="category-hero-content">
          <Dateline label="SECTION" dark />
          <h1>{category}</h1>
          <p>{items.length} {items.length === 1 ? "story" : "stories"}, newest first</p>
        </div>
      </section>
      <section className="section-light">
        {items.length ? (
          <div className="category-grid">
            {items.map((a) => <ArticleCard key={a.id} article={a} variant="featured" />)}
          </div>
        ) : (
          <p>No {category} stories yet. Check back soon or <a href="/search/">search all stories</a>.</p>
        )}
      </section>
      <Footer />
    </div>
  );
}

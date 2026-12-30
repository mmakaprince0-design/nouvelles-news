import ShareButtons from "@/components/ShareButtons";
import { SITE } from "@/lib/site";
import { notFound } from "next/navigation";
import Dateline from "@/components/Dateline";
import Nav from "@/components/Nav";
import CategoryTag from "@/components/CategoryTag";
import ArticleCard from "@/components/ArticleCard";
import Footer from "@/components/Footer";
import { getArticles, getArticleBySlug } from "@/lib/articles";

export async function generateStaticParams() {
  const articles = await getArticles();
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const a = await getArticleBySlug(slug);
  if (!a) return {};
  return {
    title: `${a.headline} | Nouvelles`,
    description: a.dek,
    alternates: { canonical: `/article/${a.slug}/` },
    openGraph: {
      type: "article",
      title: a.headline,
      description: a.dek,
      images: [a.image],
      publishedTime: a.publishedAt,
    },
    twitter: { card: "summary_large_image", title: a.headline, description: a.dek, images: [a.image] },
  };
}

export default async function ArticlePage({ params }) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) notFound();

  const articles = await getArticles();
  const related = articles
    .filter((a) => a.id !== article.id && a.category === article.category)
    .slice(0, 3);
  const fallback = articles
    .filter((a) => a.id !== article.id && !related.includes(a))
    .slice(0, 3 - related.length);
  const relatedFinal = [...related, ...fallback].slice(0, 3);

    const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: article.headline,
    description: article.dek,
    image: [article.image],
    datePublished: article.publishedAt,
    dateModified: article.publishedAt,
    mainEntityOfPage: `${SITE.url}/article/${article.slug}/`,
    author: { "@type": "Organization", name: "Nouvelles News" },
    publisher: {
      "@type": "Organization",
      name: "Nouvelles News",
      logo: { "@type": "ImageObject", url: `${SITE.url}/logo-round.png` },
    },
  };

  return (
    <div className="page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="section-light article-body-section">
        <div className="article-body">
          {article.body.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
           <ShareButtons
            url={`${SITE.url}/article/${article.slug}/`}
            title={article.headline}
          />
          {article.sourceUrl && (
            <p className="article-source-link">
              Read the full story at{" "}
              <a href={article.sourceUrl} target="_blank" rel="noopener noreferrer">
                {article.sourceName || "the original source"}
              </a>
            </p>
          )}
        </div>

        <div className="article-byline-card">
          <div className="byline-avatar">{article.author.charAt(0)}</div>
          <div>
            <strong>{article.author}</strong>
            <p>Staff writer covering {article.category.toLowerCase()} for Nouvelles.</p>
          </div>
        </div>
      </section>

      <section className="section-dark">
        <Dateline label="CONTINUE READING" dark />
        <h2 className="section-title">More in {article.category}</h2>
        <div className="row-grid">
          {relatedFinal.map((a) => (
            <ArticleCard key={a.id} article={a} />
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
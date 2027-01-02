import Link from "next/link";
import { SITE } from "@/lib/site";
import { notFound } from "next/navigation";
import Dateline from "@/components/Dateline";
import Nav from "@/components/Nav";
import CategoryTag from "@/components/CategoryTag";
import ArticleCard from "@/components/ArticleCard";
import Footer from "@/components/Footer";
import ShareButtons from "@/components/ShareButtons";
import { getArticles, getArticleBySlug } from "@/lib/articles";
import { AUTHORS, getAuthor } from "@/lib/authors";
import { articleImageAlt, authorImageAlt } from "@/lib/image-alt";

export async function generateStaticParams() {
  const articles = await getArticles();
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const a = await getArticleBySlug(slug);
  if (!a) return {};
  return {
    title: `${a.headline} | Nouvelles News`,
    description: a.dek,
    alternates: { canonical: `/article/${a.slug}/` },
    openGraph: {
      type: "article",
      title: a.headline,
      description: a.dek,
      url: `${SITE.url}/article/${a.slug}/`,
      images: [{ url: a.image, alt: articleImageAlt(a) }],
      publishedTime: a.publishedAt,
      modifiedTime: a.updatedAt || a.publishedAt,
      authors: [a.author],
      section: a.category,
      tags: a.tags || [],
    },
    twitter: { card: "summary_large_image", title: a.headline, description: a.dek, images: [a.image] },
  };
}

export default async function ArticlePage({ params }) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) notFound();

  const articles = await getArticles();
  const related = articles.filter((a) => a.slug !== article.slug && a.category === article.category).slice(0, 3);
  const fallback = articles.filter((a) => a.slug !== article.slug && !related.some((r) => r.slug === a.slug)).slice(0, 3 - related.length);
  const relatedFinal = [...related, ...fallback].slice(0, 3);
  const url = `${SITE.url}/article/${article.slug}/`;

  /* Author box mapping: resolve by authorSlug first, then exact name.
     Never default to Prince's photo for another author. */
  const authorProfile =
    getAuthor(article.authorSlug) ||
    AUTHORS.find((a) => a.name === article.author) ||
    null;
  const authorName = authorProfile ? authorProfile.name : article.author;
  const authorPhoto = authorProfile ? authorProfile.photo : "/logo-round.png";
  const authorRole = authorProfile
    ? authorProfile.role
    : article.isOriginal
      ? "Author at Nouvelles News"
      : `Covering ${article.category.toLowerCase()} for Nouvelles News`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: article.headline,
    description: article.dek,
    image: [article.image.startsWith("http") ? article.image : `${SITE.url}${article.image}`],
    datePublished: article.publishedAt,
    dateModified: article.updatedAt || article.publishedAt,
    mainEntityOfPage: url,
    articleSection: article.category,
    author: authorProfile
      ? { "@type": "Person", name: authorProfile.name, url: `${SITE.url}/authors/${authorProfile.slug}/` }
      : { "@type": "Organization", name: article.author || "Nouvelles News" },
    publisher: {
      "@type": "Organization",
      name: "Nouvelles News",
      logo: { "@type": "ImageObject", url: `${SITE.url}/logo-round.png` },
    },
  };

  return (
    <div className="page">
      <Nav dark />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="section-light article-body-section">
        <div style={{ maxWidth: 900, margin: "0 auto", padding: "0 1.25rem" }}>
          <p style={{ textTransform: "uppercase", letterSpacing: ".08em" }}>
            <Link href="/">Home</Link> &gt; <Link href={`/category/${article.category}/`}>{article.category}</Link>
          </p>
          <CategoryTag category={article.category} accent={article.accent} />
          <h1 style={{ fontSize: "clamp(2.2rem,6vw,4rem)", lineHeight: 1.05, color: "#0a1f4d" }}>{article.headline}</h1>
          {article.dek && <p style={{ fontSize: "1.25rem", lineHeight: 1.5 }}>{article.dek}</p>}
          <p>
            By{" "}
            {authorProfile ? (
              <Link href={`/authors/${authorProfile.slug}/`}><strong>{authorName}</strong></Link>
            ) : (
              <strong>{authorName}</strong>
            )}{" "}
            · Published {article.date}
            {article.updatedDate && article.updatedDate !== article.date ? ` · Updated ${article.updatedDate}` : ""} · {article.readTime}
          </p>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={article.image} alt={articleImageAlt(article)} style={{ width: "100%", maxHeight: 520, objectFit: "cover", borderRadius: 16, background: "#0a1f4d" }} />
          <p style={{ fontSize: ".9rem", opacity: .8 }}>Image: {article.imageCredit || "Nouvelles News"}</p>
          <ShareButtons url={url} title={article.headline} />
        </div>
        <div className="article-body">
          {article.body.map((p, i) => <p key={i}>{p}</p>)}
        </div>
        <div style={{ maxWidth: 900, margin: "2rem auto", padding: "0 1.25rem" }}>
          {article.sourceName && (
            <p>
              Source: {article.sourceName}
              {article.sourceUrl ? <> · <a href={article.sourceUrl} target="_blank" rel="noopener noreferrer">Read original</a></> : null}
            </p>
          )}
          <p>{article.isOriginal ? "Original Nouvelles News explainer." : "Summary with source attribution. Read the full story from the original publisher."} Spot an error? <Link href="/corrections/">Request a correction</Link>.</p>
          <div className="article-byline-card">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={authorPhoto} alt={authorProfile ? authorImageAlt(authorProfile) : "Nouvelles News logo"} className="byline-avatar byline-avatar-img" />
            <div>
              <strong>
                {authorProfile ? <Link href={`/authors/${authorProfile.slug}/`}>{authorName}</Link> : authorName}
              </strong>
              <p>{authorRole} at Nouvelles News.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="section-dark">
        <Dateline label="CONTINUE READING" dark />
        <h2 className="section-title">More in {article.category}</h2>
        <div className="row-grid">
          {relatedFinal.map((a) => <ArticleCard key={a.id} article={a} />)}
        </div>
      </section>
      <Footer />
    </div>
  );
}

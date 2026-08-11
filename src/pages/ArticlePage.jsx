import React from "react";
import Dateline from "../components/Dateline.jsx";
import Nav from "../components/Nav.jsx";
import CategoryTag from "../components/CategoryTag.jsx";
import ArticleCard from "../components/ArticleCard.jsx";
import Footer from "../components/Footer.jsx";

export default function ArticlePage({ articles, article, onOpen, onNav, theme, onToggleTheme }) {
  const related = articles.filter((a) => a.id !== article.id && a.category === article.category).slice(0, 3);
  const fallback = articles.filter((a) => a.id !== article.id).slice(0, 3 - related.length);
  const relatedFinal = [...related, ...fallback].slice(0, 3);

  return (
    <div className="page">
      <section className="article-hero">
        <div className="article-hero-bg" style={{ backgroundImage: `url(${article.image})` }} />
        <div className="hero-scrim" />
        <Nav onNav={onNav} dark theme={theme} onToggleTheme={onToggleTheme} />
        <div className="article-hero-content">
          <Dateline label={`${article.location} · ${article.date.toUpperCase()}`} dark />
          <CategoryTag category={article.category} accent={article.accent} />
          <h1>{article.headline}</h1>
          <p className="article-dek">{article.dek}</p>
          <div className="card-meta on-dark">
            <span>{article.author}</span>
            <span className="meta-dot">·</span>
            <span>{article.date}</span>
            <span className="meta-dot">·</span>
            <span>{article.readTime}</span>
          </div>
        </div>
      </section>

      <section className="section-light article-body-section">
        <div className="article-body">
          {article.body.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>

        {article.sourceUrl && (
          <p className="article-source-link">
            Read the full story at{" "}
            <a href={article.sourceUrl} target="_blank" rel="noopener noreferrer">
              {article.sourceName || "the original source"}
            </a>
          </p>
        )}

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
            <ArticleCard key={a.id} article={a} onOpen={onOpen} />
          ))}
        </div>
      </section>

      <Footer onNav={onNav} />
    </div>
  );
}
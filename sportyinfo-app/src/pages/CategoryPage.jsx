import React from "react";
import Dateline from "../components/Dateline.jsx";
import Nav from "../components/Nav.jsx";
import ArticleCard from "../components/ArticleCard.jsx";
import Footer from "../components/Footer.jsx";
import { ARTICLES } from "../data.js";

export default function CategoryPage({ category, onOpen, onNav, theme, onToggleTheme }) {
  const items = ARTICLES.filter((a) => a.category === category);
  const display = items.length ? items : ARTICLES;

  return (
    <div className="page">
      <section className="category-hero">
        <Nav onNav={onNav} current={category} dark theme={theme} onToggleTheme={onToggleTheme} />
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
            <ArticleCard key={a.id} article={a} onOpen={onOpen} variant="featured" />
          ))}
        </div>
      </section>

      <Footer onNav={onNav} />
    </div>
  );
}
import React, { useState } from "react";
import GlobalStyles from "./GlobalStyles.jsx";
import Home from "./pages/Home.jsx";
import ArticlePage from "./pages/ArticlePage.jsx";
import CategoryPage from "./pages/CategoryPage.jsx";
import StreamPage from "./pages/StreamPage.jsx";
import { useNews } from "./useNews.js";

export default function NouvellesApp() {
  const [view, setView] = useState("home");
  const [activeArticle, setActiveArticle] = useState(null);
  const [activeCategory, setActiveCategory] = useState(null);
  const [theme, setTheme] = useState("night");

  const { articles, loading, error } = useNews({});

  function handleNav(target, param) {
    if (target === "home") setView("home");
    else if (target === "category") { setActiveCategory(param); setView("category"); }
    else if (target === "stream") setView("stream");
    window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
  }

  function handleOpen(article) {
    setActiveArticle(article);
    setView("article");
    window.scrollTo(0, 0);
  }

  function toggleTheme() {
    setTheme((t) => (t === "night" ? "day" : "night"));
  }

  if (loading) return <div className="nouvelles-root"><GlobalStyles />Loading latest news…</div>;
  if (error) return <div className="nouvelles-root"><GlobalStyles />Couldn't load news: {error}</div>;

  return (
    <div className={`nouvelles-root ${theme === "day" ? "day-mode" : "night-mode"}`}>
      <GlobalStyles />
      {view === "home" && (
        <Home articles={articles} onOpen={handleOpen} onNav={handleNav} theme={theme} onToggleTheme={toggleTheme} />
      )}
      {view === "article" && activeArticle && (
        <ArticlePage articles={articles} article={activeArticle} onOpen={handleOpen} onNav={handleNav} theme={theme} onToggleTheme={toggleTheme} />
      )}
      {view === "category" && (
        <CategoryPage articles={articles} category={activeCategory} onOpen={handleOpen} onNav={handleNav} theme={theme} onToggleTheme={toggleTheme} />
      )}
      {view === "stream" && (
        <StreamPage onNav={handleNav} theme={theme} onToggleTheme={toggleTheme} />
      )}
    </div>
  );
}
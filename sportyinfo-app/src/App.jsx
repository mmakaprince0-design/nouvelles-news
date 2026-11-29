import React, { useState } from "react";
import GlobalStyles from "./GlobalStyles.jsx";
import Home from "./pages/Home.jsx";
import ArticlePage from "./pages/ArticlePage.jsx";
import CategoryPage from "./pages/CategoryPage.jsx";
import StreamPage from "./pages/StreamPage.jsx";

export default function NouvellesApp() {
  const [view, setView] = useState("home");
  const [activeArticle, setActiveArticle] = useState(null);
  const [activeCategory, setActiveCategory] = useState(null);
  const [theme, setTheme] = useState("night"); // "night" | "day"

  function handleNav(target, param) {
    if (target === "home") {
      setView("home");
    } else if (target === "category") {
      setActiveCategory(param);
      setView("category");
    } else if (target === "stream") {
      setView("stream");
    }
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

  return (
    <div className={`nouvelles-root ${theme === "day" ? "day-mode" : "night-mode"}`}>
      <GlobalStyles />

      {view === "home" && (
        <Home onOpen={handleOpen} onNav={handleNav} theme={theme} onToggleTheme={toggleTheme} />
      )}
      {view === "article" && activeArticle && (
        <ArticlePage
          article={activeArticle}
          onOpen={handleOpen}
          onNav={handleNav}
          theme={theme}
          onToggleTheme={toggleTheme}
        />
      )}
      {view === "category" && (
        <CategoryPage
          category={activeCategory}
          onOpen={handleOpen}
          onNav={handleNav}
          theme={theme}
          onToggleTheme={toggleTheme}
        />
      )}
      {view === "stream" && (
        <StreamPage onNav={handleNav} theme={theme} onToggleTheme={toggleTheme} />
      )}
    </div>
  );
}
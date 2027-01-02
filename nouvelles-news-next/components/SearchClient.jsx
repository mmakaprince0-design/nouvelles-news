"use client";
import { useMemo, useState } from "react";
import ArticleCard from "./ArticleCard.jsx";

export default function SearchClient({ articles }) {
  const [query, setQuery] = useState("");
  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return articles.slice(0, 60);
    return articles.filter((a) =>
      [a.headline, a.dek, a.category, a.author, ...(a.tags || [])].join(" ").toLowerCase().includes(q)
    );
  }, [articles, query]);
  return (
    <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 1.25rem" }}>
      <label htmlFor="site-search" style={{ fontWeight: 800 }}>Search stories</label>
      <input id="site-search" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="PVC, Lassa, digital skills, football..." style={{ width: "100%", padding: "1rem", borderRadius: 12, border: "2px solid #0a1f4d", margin: ".75rem 0 1.5rem", fontSize: "1rem" }} />
      <p>{results.length} {results.length === 1 ? "story" : "stories"}</p>
      {results.length ? (
        <div className="row-grid">{results.map((a) => <ArticleCard key={a.id} article={a} variant="featured" />)}</div>
      ) : (
        <p>No stories found. Try another keyword.</p>
      )}
    </div>
  );
}

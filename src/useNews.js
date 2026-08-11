import { useState, useEffect } from "react";

const CATEGORY_QUERIES = {
  Politics: "nigeria politics OR tinubu OR senate OR assembly",
  Business: "nigeria economy OR naira OR business OR market",
  Sports: "nigeria football OR super eagles OR sports",
  Entertainment: "nigeria afrobeats OR music OR nollywood OR movie",
  Lifestyle: "nigeria lifestyle OR culture OR fashion",
};

export function useNews({ pageSize = 20} = {}) {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const entries = Object.entries(CATEGORY_QUERIES);

        const results = await Promise.all(
          entries.map(([category, q]) =>
            fetch(`/api/news/search?q=${encodeURIComponent(q)}&pageSize=${pageSize}`)
              .then((res) => res.json().then((data) => ({ category, res, data })))
          )
        );

        const mapped = [];
        for (const { category, res, data } of results) {
          if (!res.ok) continue; // skip a failed category rather than failing the whole page
          (data.articles || []).forEach((a, i) => {
            mapped.push({
              id: a.url || `${category}-${i}`,
              category,
              accent: mapped.length % 2 === 0 ? "brass" : "wine",
              headline: a.title,
              dek: a.description || "",
              image: a.urlToImage || "https://placehold.co/900x600?text=Nouvelles",
              author: a.author || a.source?.name || "Staff Reporter",
              date: a.publishedAt
                ? new Date(a.publishedAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
                : "",
              readTime: "4 min read",
              location: "NIGERIA",
              sourceUrl: a.url, // the real, full article — link out to this
              sourceName: a.source?.name || "",
              body: a.content
                ? [a.content.replace(/\[\+\d+ chars\]$/, "").trim(), a.description].filter(Boolean)
                : [a.description || "Full story available at the source."],
            });
          });
        }

        // De-dupe by url in case the same story surfaces under two category queries
        const seen = new Set();
        const deduped = mapped.filter((a) => (seen.has(a.id) ? false : (seen.add(a.id), true)));

        if (!cancelled) setArticles(deduped);
      } catch (err) {
        if (!cancelled) setError(err.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => { cancelled = true; };
  }, [pageSize]);

  return { articles, loading, error };
}
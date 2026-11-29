"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

const TAGS = {
  Sports: { text: "SPORT", cls: "ticker-tag-sport" },
  Entertainment: { text: "ENTERTAINMENT", cls: "ticker-tag-afro" },
  Business: { text: "BUSINESS", cls: "ticker-tag-tech" },
  Lifestyle: { text: "LIFESTYLE", cls: "ticker-tag-movies" },
  Politics: { text: "POLITICS", cls: "" },
};

const COUNT = 12;
const REFRESH_MS = 5 * 60 * 1000;

export default function NewsTicker({ articles = [] }) {
  const [items, setItems] = useState(() =>
    articles.slice(0, COUNT).map((a) => ({
      slug: a.slug,
      title: a.headline,
      category: a.category,
      url: a.sourceUrl,
    }))
  );

  // stories that have their own page in the current build
  const known = useMemo(() => new Set(articles.map((a) => a.slug)), [articles]);

  useEffect(() => {
    let cancelled = false;

    async function refresh() {
      try {
        const { data, error } = await supabase
          .from("articles")
          .select("slug,title,category,url")
          .order("published_at", { ascending: false })
          .limit(COUNT);
        if (!error && data && data.length && !cancelled) setItems(data);
      } catch {}
    }

    refresh();
    const id = setInterval(refresh, REFRESH_MS);
    return () => {
      cancelled = true;
      clearInterval(id);
    };
  }, []);

  if (!items.length) return null;

  const totalChars = items.reduce((n, it) => n + it.title.length, 0);
  const seconds = Math.max(40, Math.round(totalChars * 0.12));

  return (
    <div className="news-ticker" aria-label="Latest news">
      <div className="news-ticker-label">LATEST</div>
      <div className="news-ticker-track-wrap">
        <div className="news-ticker-track" style={{ animationDuration: `${seconds}s` }}>
          {[...items, ...items].map((it, i) => {
            const tag = TAGS[it.category] || { text: (it.category || "NEWS").toUpperCase(), cls: "" };
            const inner = (
              <>
                <span className={`ticker-tag ${tag.cls}`}>{tag.text}</span>
                <span>{it.title}</span>
              </>
            );
            const hidden = i >= items.length; // the second copy only makes the loop seamless

            return known.has(it.slug) ? (
              <Link
                key={i}
                href={`/article/${it.slug}/`}
                className="news-ticker-item"
                aria-hidden={hidden}
                tabIndex={hidden ? -1 : undefined}
              >
                {inner}
              </Link>
            ) : (
              <a
                key={i}
                href={it.url}
                target="_blank"
                rel="noopener noreferrer"
                className="news-ticker-item"
                aria-hidden={hidden}
                tabIndex={hidden ? -1 : undefined}
              >
                {inner}
              </a>
            );
          })}
        </div>
      </div>
    </div>
  );
}
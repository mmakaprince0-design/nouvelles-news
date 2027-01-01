"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

const TAGS = {
  Sports: { text: "SPORTS", cls: "ticker-tag-sport" },
  Sport: { text: "SPORTS", cls: "ticker-tag-sport" },
  Entertainment: { text: "ENTERTAINMENT", cls: "ticker-tag-afro" },
  Business: { text: "BUSINESS", cls: "ticker-tag-tech" },
  Lifestyle: { text: "LIFESTYLE", cls: "ticker-tag-movies" },
  Politics: { text: "POLITICS", cls: "" },
  Health: { text: "HEALTH", cls: "" },
  Technology: { text: "TECHNOLOGY", cls: "ticker-tag-tech" },
};
const COUNT = 12;
const REFRESH_MS = 5 * 60 * 1000;

function dedupe(items) {
  const seen = new Set();
  return items.filter((it) => {
    const key = String(it.slug || it.title || "").toLowerCase();
    if (!key || seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

export default function NewsTicker({ articles = [] }) {
  const [items, setItems] = useState(() => dedupe(articles.slice(0, COUNT).map((a) => ({ slug: a.slug, title: a.headline, category: a.category, url: a.sourceUrl }))));
  const known = useMemo(() => new Set(articles.map((a) => a.slug)), [articles]);
  useEffect(() => {
    let cancelled = false;
    async function refresh() {
      try {
        const { data, error } = await supabase.from("articles").select("slug,title,category,url").order("published_at", { ascending: false }).limit(COUNT);
        if (!error && data && data.length && !cancelled) {
          const originals = articles.filter((a) => a.isOriginal).map((a) => ({ slug: a.slug, title: a.headline, category: a.category, url: a.sourceUrl }));
          setItems(dedupe([...originals, ...data]).slice(0, COUNT));
        }
      } catch {}
    }
    refresh();
    const id = setInterval(refresh, REFRESH_MS);
    return () => { cancelled = true; clearInterval(id); };
  }, [articles]);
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
            const inner = (<><span className={`ticker-tag ${tag.cls}`}>{tag.text}</span><span>{it.title}</span></>);
            const hidden = i >= items.length;
            return known.has(it.slug) ? (
              <Link key={i} href={`/article/${it.slug}/`} className="news-ticker-item" aria-hidden={hidden} tabIndex={hidden ? -1 : undefined}>{inner}</Link>
            ) : (
              <a key={i} href={it.url} target="_blank" rel="noopener noreferrer" className="news-ticker-item" aria-hidden={hidden} tabIndex={hidden ? -1 : undefined}>{inner}</a>
            );
          })}
        </div>
      </div>
    </div>
  );
}

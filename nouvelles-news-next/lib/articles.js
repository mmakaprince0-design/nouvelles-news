import { supabase } from "./supabase";
import { getOriginalArticles, getOriginalArticleBySlug } from "./original-articles";
import { ensureArticleImage } from "./article-images";
import { articleImageAlt } from "./image-alt";

export function normalizeCategory(category) {
  const value = String(category || "News").trim();
  if (/^sport$/i.test(value)) return "Sports";
  return value;
}

function format(row, index = 0) {
  const body = String(row.content || row.description || "")
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);
  return {
    id: row.id,
    slug: row.slug,
    publishedAt: row.published_at,
    updatedAt: row.updated_at || row.published_at,
    category: normalizeCategory(row.category),
    accent: index % 2 === 0 ? "brass" : "wine",
    headline: row.title,
    dek: row.description || "",
    ...ensureArticleImage({
      image: row.image_url,
      imageCredit: row.image_credit || (row.source ? `File photo via ${row.source}` : ""),
      category: normalizeCategory(row.category),
    }),
    imageAlt: articleImageAlt({
      imageAlt: row.image_alt,
      headline: row.title,
      category: normalizeCategory(row.category),
      author:
        row.author && row.author.trim().toLowerCase() !== "admin"
          ? row.author
          : row.source || "Nouvelles News Desk",
      dek: row.description,
      image: row.image_url,
      imageCredit: row.image_credit,
    }),
    author:
      row.author && row.author.trim().toLowerCase() !== "admin"
        ? row.author
        : row.source || "Nouvelles News Desk",
    authorSlug: "",
    date: row.published_at
      ? new Date(row.published_at).toLocaleDateString("en-US", {
          month: "short", day: "numeric", year: "numeric",
        })
      : "",
    updatedDate: row.updated_at || row.published_at
      ? new Date(row.updated_at || row.published_at).toLocaleDateString("en-US", {
          month: "short", day: "numeric", year: "numeric",
        })
      : "",
    readTime: `${Math.max(1, Math.ceil(body.join(" ").split(/\s+/).length / 200))} min read`,
    location: "NIGERIA",
    sourceUrl: row.url || "",
    sourceName: row.source || "",
    tags: row.tags || [],
    body,
    isOriginal: false,
  };
}

export function dedupeArticles(articles) {
  const seen = new Set();
  return articles.filter((a) => {
    const key = String(a.slug || a.headline || "").trim().toLowerCase();
    const headlineKey = String(a.headline || "").trim().toLowerCase();
    if (!key || seen.has(key) || seen.has(headlineKey)) return false;
    seen.add(key);
    if (headlineKey) seen.add(headlineKey);
    return true;
  });
}

export async function getArticles() {
  const originals = getOriginalArticles();
  try {
    const { data, error } = await supabase
      .from("articles")
      .select("*")
      .order("published_at", { ascending: false })
      .limit(500);
    if (error) throw new Error(error.message);
    return dedupeArticles([...originals, ...(data || []).map(format)]).sort(
      (a, b) => new Date(b.publishedAt || 0) - new Date(a.publishedAt || 0)
    );
  } catch {
    // Original explainers must still publish if the aggregation backend is down.
    return originals;
  }
}

export async function getArticleBySlug(slug) {
  const original = getOriginalArticleBySlug(slug);
  if (original) return original;
  const { data } = await supabase
    .from("articles")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();
  return data ? format(data) : null;
}

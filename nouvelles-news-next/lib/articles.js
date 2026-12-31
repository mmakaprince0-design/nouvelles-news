import { supabase } from "./supabase";

function format(row, index = 0) {
  return {
    id: row.id,
    slug: row.slug,
    publishedAt: row.published_at,
    category: row.category,
    accent: index % 2 === 0 ? "brass" : "wine",
    headline: row.title,
    dek: row.description || "",
    image: row.image_url || "https://placehold.co/900x600?text=Nouvelles",
        author:
      row.author && row.author.trim().toLowerCase() !== "admin"
        ? row.author
        : row.source || "Staff Reporter",
    date: row.published_at
      ? new Date(row.published_at).toLocaleDateString("en-US", {
          month: "short", day: "numeric", year: "numeric",
        })
      : "",
    readTime: "4 min read",
    location: "NIGERIA",
    sourceUrl: row.url,
    sourceName: row.source || "",
    body: String(row.content || row.description || "")
      .split(/\n{2,}/)
      .map((p) => p.trim())
      .filter(Boolean),
  };
}

export async function getArticles() {
  const { data, error } = await supabase
    .from("articles")
    .select("*")
    .order("published_at", { ascending: false })
    .limit(500);
  if (error) throw new Error(error.message);
  return data.map(format);
}

export async function getArticleBySlug(slug) {
  const { data } = await supabase
    .from("articles")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();
  return data ? format(data) : null;
}
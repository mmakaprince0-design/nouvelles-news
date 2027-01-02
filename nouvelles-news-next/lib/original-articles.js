import originalArticles from "../content/original-articles.json";
import { ensureArticleImage } from "./article-images";
import { articleImageAlt } from "./image-alt";

function formatDate(value) {
  return value
    ? new Date(value).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : "";
}

export function getOriginalArticles() {
  return originalArticles
    .filter((a) => a.status === "published")
    .map((a, index) => ({
      id: `original-${a.slug}`,
      slug: a.slug,
      publishedAt: a.publishedAt,
      updatedAt: a.updatedAt || a.publishedAt,
      category: a.category,
      accent: index % 2 === 0 ? "brass" : "wine",
      headline: a.title,
      dek: a.summary || "",
      ...ensureArticleImage({ image: a.imageUrl, imageCredit: a.imageCredit, category: a.category }),
      imageAlt: articleImageAlt({
        ...a,
        headline: a.title,
        dek: a.summary,
        image: a.imageUrl,
        isOriginal: true,
      }),
      author: a.author || "Prince Mmaka",
      authorSlug: a.authorSlug || "editor",
      date: formatDate(a.publishedAt),
      updatedDate: formatDate(a.updatedAt || a.publishedAt),
      readTime: `${Math.max(1, Math.ceil((a.body || []).join(" ").split(/\s+/).length / 200))} min read`,
      location: "NIGERIA",
      sourceUrl: a.sourceUrl || "",
      sourceName: a.sourceName || "",
      tags: a.tags || [],
      body: a.body || [],
      isOriginal: true,
    }))
    .sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt));
}

export function getOriginalArticleBySlug(slug) {
  return getOriginalArticles().find((a) => a.slug === slug) || null;
}

import { getArticles } from "@/lib/articles";
import { CATEGORIES } from "@/data";
import { AUTHORS } from "@/lib/authors";

export const dynamic = "force-static";

const SITE = "https://nouvelles-news.web.app";

export default async function sitemap() {
  const articles = await getArticles();

  return [
    { url: `${SITE}/`, lastModified: new Date(), changeFrequency: "hourly", priority: 1 },
    { url: `${SITE}/stream/`, lastModified: new Date(), changeFrequency: "daily", priority: 0.6 },
    { url: `${SITE}/about/`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.4 },
    { url: `${SITE}/contact/`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.4 },
    { url: `${SITE}/privacy-policy/`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.4 },
    { url: `${SITE}/editorial-policy/`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.4 },
    { url: `${SITE}/terms/`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.3 },
    { url: `${SITE}/authors/`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.4 },
    ...AUTHORS.map((a) => ({
      url: `${SITE}/authors/${a.slug}/`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.4,
    })),
    ...CATEGORIES.map((c) => ({
      url: `${SITE}/category/${c}/`,
      lastModified: new Date(),
      changeFrequency: "hourly",
      priority: 0.8,
    })),
    ...articles.map((a) => ({
      url: `${SITE}/article/${a.slug}/`,
      lastModified: a.publishedAt ? new Date(a.publishedAt) : new Date(),
      changeFrequency: "weekly",
      priority: 0.5,
    })),
  ];
}
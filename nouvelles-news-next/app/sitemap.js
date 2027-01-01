import { getArticles } from "@/lib/articles";
import { CATEGORIES } from "@/data";
import { AUTHORS } from "@/lib/authors";

export const dynamic = "force-static";
const SITE = "https://nouvelles-news.com";

export default async function sitemap() {
  const articles = await getArticles();
  const pages = [
    ["/", "hourly", 1],
    ["/stream/", "daily", 0.6],
    ["/search/", "daily", 0.5],
    ["/about/", "monthly", 0.4],
    ["/contact/", "monthly", 0.4],
    ["/editorial-policy/", "monthly", 0.4],
    ["/corrections/", "monthly", 0.4],
    ["/advertise/", "monthly", 0.4],
    ["/privacy-policy/", "monthly", 0.3],
    ["/terms/", "monthly", 0.3],
    ["/authors/", "monthly", 0.4],
  ];
  return [
    ...pages.map(([path, changeFrequency, priority]) => ({
      url: `${SITE}${path}`,
      lastModified: new Date(),
      changeFrequency,
      priority,
    })),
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
      lastModified: a.updatedAt || a.publishedAt ? new Date(a.updatedAt || a.publishedAt) : new Date(),
      changeFrequency: "weekly",
      priority: 0.5,
    })),
  ];
}

import { getArticles } from "@/lib/articles";

export const dynamic = "force-static";

const SITE = "https://nouvelles-news.com";
const esc = (s = "") => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export async function GET() {
  const cutoff = Date.now() - 48 * 60 * 60 * 1000;
  const articles = (await getArticles())
    .filter((a) => a.publishedAt && new Date(a.publishedAt).getTime() >= cutoff)
    .slice(0, 1000);
  const urls = articles.map((a) => `<url><loc>${SITE}/article/${a.slug}/</loc><news:news><news:publication><news:name>Nouvelles News</news:name><news:language>en</news:language></news:publication><news:publication_date>${new Date(a.publishedAt).toISOString()}</news:publication_date><news:title>${esc(a.headline)}</news:title></news:news></url>`).join("");
  const xml = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">${urls}</urlset>`;
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
}

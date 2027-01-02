import { getArticles } from "@/lib/articles";

export const dynamic = "force-static";

const SITE = "https://nouvelles-news.com";
const esc = (s = "") => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export async function GET() {
  const articles = (await getArticles()).slice(0, 100);
  const items = articles.map((a) => {
    const link = `${SITE}/article/${a.slug}/`;
    const image = a.image?.startsWith("http") ? a.image : `${SITE}${a.image || "/fallbacks/news.svg"}`;
    return `<item><title>${esc(a.headline)}</title><link>${link}</link><guid isPermaLink="true">${link}</guid><pubDate>${new Date(a.publishedAt || Date.now()).toUTCString()}</pubDate><author>${esc(a.author)}</author><category>${esc(a.category)}</category><description>${esc(a.dek)}</description><content:encoded><![CDATA[${(a.body || []).map((p) => `<p>${esc(p)}</p>`).join("")}${a.sourceName ? `<p>Source: ${esc(a.sourceName)}${a.sourceUrl ? ` - <a href="${esc(a.sourceUrl)}">Read original</a>` : ""}</p>` : ""}]]></content:encoded><media:content url="${esc(image)}" medium="image" /><media:credit>${esc(a.imageCredit || "Nouvelles News")}</media:credit><enclosure url="${esc(image)}" type="image/svg+xml" /></item>`;
  }).join("");
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:media="http://search.yahoo.com/mrss/"><channel><title>Nouvelles News</title><link>${SITE}/</link><description>Nigeria's biggest stories, explained fast. Politics, Business, Sports, Entertainment, Health and Digital Skills.</description><language>en-ng</language><lastBuildDate>${new Date().toUTCString()}</lastBuildDate>${items}</channel></rss>`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}

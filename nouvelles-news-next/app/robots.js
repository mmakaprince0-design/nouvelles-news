export const dynamic = "force-static";

export default function robots() {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: "Googlebot-News", allow: "/" },
    ],
    sitemap: [
      "https://nouvelles-news.com/sitemap.xml",
      "https://nouvelles-news.com/news-sitemap.xml",
    ],
  };
}

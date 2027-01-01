import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import SearchClient from "@/components/SearchClient";
import { getArticles } from "@/lib/articles";
export const metadata = { title: "Search | Nouvelles News", description: "Search Nouvelles News stories.", alternates: { canonical: "/search/" } };
export default async function Page() {
  const articles = await getArticles();
  return (
    <div className="page">
      <Nav dark />
      <section style={{ background: "#0a1f4d", color: "#fff", padding: "3rem 1.25rem" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <p>HOME &gt; SEARCH</p>
          <h1 style={{ fontSize: "clamp(2.4rem,7vw,4rem)", margin: 0 }}>Search</h1>
        </div>
      </section>
      <section className="section-light"><SearchClient articles={articles} /></section>
      <Footer />
    </div>
  );
}

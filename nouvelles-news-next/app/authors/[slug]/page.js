import Link from "next/link";
import { notFound } from "next/navigation";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import ArticleCard from "@/components/ArticleCard";
import { AUTHORS, getAuthor } from "@/lib/authors";
import { getArticles } from "@/lib/articles";

export function generateStaticParams() {
  return AUTHORS.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const a = getAuthor(slug);
  if (!a) return {};
  return {
    title: `${a.name} | Nouvelles News`,
    description: `${a.name}, ${a.role} at Nouvelles News. Articles on ${a.topics.join(", ")}.`,
    alternates: { canonical: `/authors/${a.slug}/` },
    openGraph: { type: "profile", title: a.name, description: a.role, images: [a.photo] },
  };
}

export default async function AuthorPage({ params }) {
  const { slug } = await params;
  const author = getAuthor(slug);
  if (!author) notFound();
  const articles = (await getArticles()).filter(
    (a) => a.authorSlug === author.slug || a.author === author.name
  );

  return (
    <div className="page">
      <Nav dark />
      <section style={{ background: "#001048", color: "#fff", padding: "2.5rem 1.25rem 0", borderTop: "4px solid #D00000" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <p style={{ letterSpacing: ".08em", fontSize: ".9rem", textTransform: "uppercase" }}>
            <Link href="/" style={{ color: "#fff" }}>Home</Link> &gt; Archives for {author.name}
          </p>
          <h1 style={{ fontSize: "clamp(2.6rem,8vw,5rem)", lineHeight: 1, margin: "1rem 0 .5rem", fontWeight: 900 }}>{author.name}</h1>
          <p style={{ fontSize: "1.4rem", margin: "0 0 1.25rem" }}>{author.role}</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: ".5rem" }}>
            {author.topics.map((t) => (
              <span key={t} style={{ background: "#fff", color: "#001048", border: "1px solid #D7DEEE", borderLeft: "4px solid #D00000", borderRadius: 8, padding: ".45rem .8rem", fontWeight: 800, textTransform: "uppercase", fontSize: ".85rem" }}>{t}</span>
            ))}
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={author.photo} alt={author.name} style={{ width: "min(72vw,420px)", aspectRatio: "1", borderRadius: "50%", objectFit: "cover", objectPosition: "center 30%", display: "block", margin: "2.5rem auto -90px", position: "relative", zIndex: 2, border: "8px solid #fff", boxShadow: "0 0 0 2px #D00000, 0 18px 40px rgba(0,16,72,.18)", background: "#EEF2FA" }} />
        </div>
      </section>
      <section style={{ background: "#fff", padding: "120px 1.25rem 3rem" }}>
        <div style={{ maxWidth: 900, margin: "0 auto", color: "#001048" }}>
          <h2 style={{ fontSize: "clamp(2rem,6vw,3.2rem)", margin: "0 0 1rem", color: "#001048" }}>About the author</h2>
          {author.bio.map((p) => (
            <p key={p} style={{ fontSize: "1.2rem", lineHeight: 1.6 }}>{p}</p>
          ))}
          <div style={{ display: "flex", flexWrap: "wrap", gap: ".75rem", marginTop: "1.5rem" }}>
            {author.links.filter((l) => l.url).map((l) => (
              <a key={l.label} href={l.url} target="_blank" rel="noopener noreferrer" style={{ border: "2px solid #001048", borderRadius: 999, padding: ".5rem 1rem", fontWeight: 700, color: "#001048", textDecoration: "none" }}>{l.label}</a>
            ))}
            <Link href="/contact/" style={{ border: "2px solid #D00000", borderRadius: 999, padding: ".5rem 1rem", fontWeight: 700, color: "#D00000", textDecoration: "none" }}>Contact</Link>
          </div>
        </div>
      </section>
      <section className="section-light">
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 1.25rem" }}>
          <h2 className="section-title">Articles by {author.name}</h2>
          {articles.length ? (
            <div className="row-grid">
              {articles.map((a) => <ArticleCard key={a.id} article={a} variant="featured" />)}
            </div>
          ) : (
            <p>No articles published under this author yet.</p>
          )}
        </div>
      </section>
      <Footer />
    </div>
  );
}

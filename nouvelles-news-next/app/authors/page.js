import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { AUTHORS } from "@/lib/authors";

export const metadata = {
  title: "Our Team | Nouvelles News",
  description: "Meet the Nouvelles News team and read articles by each author.",
  alternates: { canonical: "/authors/" },
};

export default function AuthorsPage() {
  return (
    <div className="page">
      <Nav dark />
      <section style={{ background: "#001048", color: "#fff", padding: "3rem 1.25rem 4rem", borderTop: "4px solid #D00000" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <p style={{ letterSpacing: ".12em", fontSize: ".85rem" }}>HOME &gt; OUR TEAM</p>
          <h1 style={{ fontSize: "clamp(2.4rem,7vw,4.5rem)", lineHeight: 1, margin: ".5rem 0" }}>Our Team</h1>
          <p style={{ fontSize: "1.15rem", maxWidth: 720 }}>Named authors, clear roles and article archives. More team profiles will be added as names, roles and photos are confirmed.</p>
        </div>
      </section>
      <section className="section-light">
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: "1.25rem", padding: "0 1.25rem" }}>
          {AUTHORS.map((a) => (
            <Link key={a.slug} href={`/authors/${a.slug}/`} style={{ textDecoration: "none", color: "inherit", border: "1px solid #D7DEEE", borderTop: "4px solid #D00000", borderRadius: 20, padding: "1.5rem", background: "#fff", boxShadow: "0 12px 32px rgba(0,16,72,.08)" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={a.photo} alt={a.name} style={{ width: 120, height: 120, borderRadius: "50%", objectFit: "cover", objectPosition: "center 30%", display: "block", border: "4px solid #fff", boxShadow: "0 0 0 2px #D00000" }} />
              <h2 style={{ color: "#001048", margin: "1rem 0 .25rem" }}>{a.name}</h2>
              <p style={{ margin: 0, color: "#3B4766" }}>{a.role}</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: ".4rem", marginTop: "1rem" }}>
                {a.topics.map((t) => (
                  <span key={t} style={{ background: "#EEF2FA", color: "#001048", border: "1px solid #D7DEEE", borderLeft: "3px solid #D00000", borderRadius: 8, padding: ".3rem .6rem", fontWeight: 700, fontSize: ".75rem", textTransform: "uppercase" }}>{t}</span>
                ))}
              </div>
              <p style={{ fontWeight: 700, color: "#D00000" }}>View profile and articles →</p>
            </Link>
          ))}
        </div>
      </section>
      <Footer />
    </div>
  );
}

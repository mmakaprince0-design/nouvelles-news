import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
export const metadata = { title: "Page not found | Nouvelles News" };
export default function NotFound() {
  return (
    <div className="page">
      <Nav dark />
      <section style={{ background: "#0a1f4d", color: "#fff", padding: "4rem 1.25rem" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <p>404</p>
          <h1 style={{ fontSize: "clamp(2.4rem,7vw,4rem)" }}>Page not found</h1>
          <p>The story may have moved. Search Nouvelles News or return home.</p>
          <p><Link href="/search/" style={{ color: "#fff", fontWeight: 800 }}>Search stories →</Link>{" "}<Link href="/" style={{ color: "#fff", fontWeight: 800 }}>Home →</Link></p>
        </div>
      </section>
      <Footer />
    </div>
  );
}

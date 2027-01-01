import Link from "next/link";
export const metadata = { title: "Privacy Policy | Nouvelles News", alternates: { canonical: "/privacy-policy/" } };
export default function Page() {
  return (
    <main style={{ maxWidth: 800, margin: "4rem auto", padding: "0 1.25rem" }}>
      <meta httpEquiv="refresh" content="0; url=/privacy-policy/" />
      <h1>Privacy Policy</h1>
      <p>Our Privacy Policy has moved. <Link href="/privacy-policy/">Read it here</Link>.</p>
    </main>
  );
}

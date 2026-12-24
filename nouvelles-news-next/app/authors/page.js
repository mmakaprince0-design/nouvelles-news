import Link from "next/link";
import PageShell from "@/components/PageShell";
import { AUTHORS } from "@/lib/authors";

export const metadata = {
  title: "Our Team | Nouvelles News",
  description: "The people behind Nouvelles News.",
  alternates: { canonical: "/authors/" },
};

export default function AuthorsPage() {
  return (
    <PageShell label="TEAM" title="Our Team" intro="The people behind Nouvelles News.">
      <div className="author-list">
        {AUTHORS.map((a) => (
          <Link key={a.slug} href={`/authors/${a.slug}/`} className="author-list-item">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={a.photo}
              alt={`Portrait of ${a.name}`}
              className="author-photo-sm"
              width="72"
              height="72"
            />
            <div>
              <strong>{a.name}</strong>
              <p>{a.role}</p>
            </div>
          </Link>
        ))}
      </div>
    </PageShell>
  );
}
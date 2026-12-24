import Link from "next/link";
import { notFound } from "next/navigation";
import PageShell from "@/components/PageShell";
import { AUTHORS, getAuthor } from "@/lib/authors";
import { SITE } from "@/lib/site";

export function generateStaticParams() {
  return AUTHORS.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const a = getAuthor(slug);
  if (!a) return {};
  return {
    title: `${a.name}, ${a.role} | Nouvelles News`,
    description: a.bio[0],
    alternates: { canonical: `/authors/${a.slug}/` },
    openGraph: { type: "profile", title: a.name, description: a.bio[0], images: [a.photo] },
  };
}

export default async function AuthorPage({ params }) {
  const { slug } = await params;
  const author = getAuthor(slug);
  if (!author) notFound();

  const links = (author.links || []).filter((l) => l.url && l.url.startsWith("http"));
  const hasEmail = SITE.email.includes("@");

  const ld = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: author.name,
    jobTitle: author.role,
    url: `${SITE.url}/authors/${author.slug}/`,
    image: `${SITE.url}${author.photo}`,
    worksFor: { "@type": "Organization", name: SITE.name, url: SITE.url },
    sameAs: links.map((l) => l.url),
  };

  return (
    <PageShell label="AUTHOR" title={author.name} intro={author.role}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }}
      />

      <div className="author-card">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={author.photo}
          alt={`Portrait of ${author.name}`}
          className="author-photo"
          width="220"
          height="220"
        />
        <div>
          {author.bio.map((p, i) => (
            <p key={i}>{p}</p>
          ))}

          {author.topics?.length > 0 && (
            <div className="author-topics">
              {author.topics.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
          )}

          {links.length > 0 && (
            <div className="social-links social-pills">
              {links.map((l) => (
                <a key={l.label} href={l.url} target="_blank" rel="noopener noreferrer me">
                  {l.label}
                </a>
              ))}
            </div>
          )}

          {hasEmail && (
            <p>
              Contact: <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            </p>
          )}
        </div>
      </div>

      <h2>Articles</h2>
      <p>
        Original articles by {author.name} will appear here as they are published. Read how
        we work in our <Link href="/editorial-policy/">Editorial Policy</Link>.
      </p>
    </PageShell>
  );
}
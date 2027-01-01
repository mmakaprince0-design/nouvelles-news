import Link from "next/link";
import PageShell from "@/components/PageShell";
import { SITE } from "@/lib/site";

export const metadata = {
  title: "About Nouvelles News",
  description: "Who we are, what Nouvelles News covers, and how original explainers and credited summaries work.",
  alternates: { canonical: "/about/" },
};

export default function AboutPage() {
  return (
    <PageShell label="ABOUT" title="About Nouvelles News" intro="Your world. Your news.">
      <p>
        Nouvelles News is an independent Nigerian digital news platform founded by{" "}
        <strong>{SITE.founder}</strong> and based in {SITE.location}. We explain Nigeria&apos;s
        biggest stories fast across politics, business, sports, entertainment, lifestyle,
        health and technology.
      </p>
      <h2>How our stories work</h2>
      <p>
        We publish <strong>original explainers by named authors</strong> and{" "}
        <strong>clearly credited summaries</strong> that link to original publishers. We do not
        present aggregated stories as our own reporting. Every article shows its author or desk,
        date, category and source where reporting is derived from another publisher.
      </p>
      <p>
        Meet our <Link href="/authors/">team</Link>, read our{" "}
        <Link href="/editorial-policy/">Editorial Policy</Link>, or request a{" "}
        <Link href="/corrections/">correction</Link>.
      </p>
      <h2>What you will find here</h2>
      <ul>
        <li><strong>Original explainers</strong> on health, digital skills, money, deadlines and public life.</li>
        <li><strong>Headlines from across Nigeria</strong> with source attribution and links to full stories.</li>
        <li><strong>Weather</strong> for all 36 states and the FCT.</li>
        <li><strong>NouvellesPlay</strong>, entertainment and Afrobeats music videos from YouTube, separate from news reporting.</li>
      </ul>
      <h2>Corrections and removal requests</h2>
      <p>
        If you find an error, or you are a publisher or rights holder and would like content
        removed, email <a href={`mailto:${SITE.email}`}>{SITE.email}</a> or visit{" "}
        <Link href="/corrections/">Corrections</Link>.
      </p>
      <h2>Your privacy</h2>
      <p>Read our <Link href="/privacy-policy/">Privacy Policy</Link>.</p>
    </PageShell>
  );
}

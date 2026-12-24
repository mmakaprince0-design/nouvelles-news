import PageShell from "@/components/PageShell";
import { SITE } from "@/lib/site";

export const metadata = {
  title: "About Nouvelles News",
  description:
    "Who we are, what Nouvelles News covers, and how our headlines, weather and videos work.",
  alternates: { canonical: "/about/" },
};

export default function AboutPage() {
  const hasEmail = SITE.email.includes("@");

  return (
    <PageShell label="ABOUT" title="About Nouvelles News" intro="Your world. Your news.">
      <p>
        Nouvelles News is a Nigerian news and information site. We bring the day’s main
        stories into one clean place, so you can see what is happening in politics,
        business, sports, entertainment and lifestyle without searching across many
        websites.
      </p>

      <h2>What you will find here</h2>
      <ul>
        <li>
          <strong>Headlines from across Nigeria</strong> in five sections: Politics,
          Business, Sports, Entertainment and Lifestyle.
        </li>
        <li>
          <strong>Live weather</strong> for all 36 states and the Federal Capital
          Territory, including the weekend outlook.
        </li>
        <li>
          <strong>NouvellesPlay</strong>, a selection of recent Afrobeats music videos
          that play directly from YouTube.
        </li>
      </ul>

      <h2>How our stories work</h2>
      <p>
        Read our <a href="/editorial-policy/">Editorial Policy</a> to see how we check facts,
        use AI tools and handle corrections, and meet our <a href="/authors/">team</a>.
      </p>
      <p>
        Most stories on Nouvelles News are headlines and short summaries supplied by
        other news publishers and news services. Each one shows its source and links to
        the full article on the publisher’s own website. We do not own that content, and
        all rights remain with the original publishers. Please visit the source to read
        the complete story.
      </p>
      <p>
        Stories are collected automatically and sorted into sections by topic.
        Automatic sorting is not perfect, so an occasional story may appear in the wrong
        section. If you spot one, please tell us.
      </p>

      <h2>Corrections and removal requests</h2>
      <p>
        If you find an error, or you are a publisher or rights holder and would like a
        story, image or video removed, contact us and we will look into it promptly.
      </p>
      <p>
        {hasEmail ? (
          <>
            Email us at <a href={`mailto:${SITE.email}`}>{SITE.email}</a>, or visit our{" "}
            <a href="/contact/">Contact page</a>.
          </>
        ) : (
          <>
            Visit our <a href="/contact/">Contact page</a>.
          </>
        )}
      </p>

      <h2>Your privacy</h2>
      <p>
        We use basic analytics to understand how the site is used. You can read how in
        our <a href="/privacy-policy/">Privacy Policy</a>.
      </p>
    </PageShell>
  );
}
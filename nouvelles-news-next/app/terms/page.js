import Link from "next/link";
import PageShell from "@/components/PageShell";
import { SITE } from "@/lib/site";

export const metadata = {
  title: "Terms of Use | Nouvelles News",
  description:
    "The rules for using Nouvelles News: our content, stories from other publishers, acceptable use, advertising and liability.",
  alternates: { canonical: "/terms/" },
};

export default function TermsPage() {
  const hasEmail = SITE.email.includes("@");

  return (
    <PageShell label="LEGAL" title="Terms of Use" intro={`Last updated ${SITE.updated}`}>
      <p>
        These terms explain the rules for using {SITE.url} (“Nouvelles News”, “we”, “us”). By
        using the site you agree to them. If you do not agree, please do not use the site.
      </p>

      <h2>What Nouvelles News provides</h2>
      <p>
        Nouvelles News provides news headlines, original articles, weather forecasts and
        music videos for general information and entertainment.
      </p>

      <h2>Stories from other publishers</h2>
      <p>
        Many stories on the site are headlines and short summaries supplied by other news
        publishers and services. Each one names its source and links to the full article on
        the publisher’s own website. All rights in that content belong to the original
        publishers. We do not claim ownership of it, and the opinions in it are not
        necessarily ours.
      </p>

      <h2>Our own content</h2>
      <p>
        Original articles, graphics, the site design and the Nouvelles News name and logo
        belong to us or to the credited author. You may share links to our pages and quote
        short excerpts if you credit Nouvelles News and link back to the page. You may not
        copy full articles, republish our content in bulk, or present our work as your own
        without written permission.
      </p>

      <h2>Information only, not advice</h2>
      <p>
        News, weather, health, financial and other information on the site is general and
        may be incomplete or out of date. It is not professional advice. Weather forecasts
        come from third-party services and can be wrong, so check official sources before
        you make important decisions.
      </p>
      <h2>Accuracy and corrections</h2>
      <p>
        We work to be accurate, but mistakes can happen. If you find one, please tell us
        through our <Link href="/contact/">Contact page</Link> and we will correct it.
      </p>
      <h2>Acceptable use</h2>
      <p>When you use the site, you agree not to:</p>
      <ul>
        <li>break the law or infringe anyone’s rights;</li>
        <li>try to gain unauthorised access to the site or its systems, or disrupt them;</li>
        <li>use bots, scrapers or other automated tools to copy our content at scale without permission;</li>
        <li>submit someone else’s email address to our newsletter, or send us harmful code.</li>
      </ul>

      <h2>Third-party services and links</h2>
      <p>
        Videos in Watch Nouvelles News are played by YouTube, which has its own terms and privacy
        policy. The site also links to other websites. We do not control those services or
        sites and are not responsible for their content or practices.
      </p>

      <h2>Newsletter</h2>
      <p>
        If you enter your email address in the newsletter form, you agree to receive our
        newsletter emails. You can ask to be removed at any time. See our{" "}
        <Link href="/privacy-policy/">Privacy Policy</Link> for how we handle your data.
      </p>

      <h2>Advertising and sponsored content</h2>
      <p>
        The site shows advertising served by Google AdSense and may show other third-party advertising or affiliate links. Adverts are labelled by the ad network and are separate from our reporting.
        Advertisers and sponsors have no control over what we report. Sponsored content,
        where we publish it, is clearly labelled.
      </p>

      <h2>Copyright complaints and removal requests</h2>
      <p>
        If you are a publisher or rights holder and believe content on the site infringes
        your rights, contact us with the page address, a description of the content and
        proof that you own it. We will look into it promptly and remove content where
        appropriate.
      </p>

      <h2>No warranties</h2>
      <p>
        The site is provided “as is” and “as available”. We do not promise that it will be
        uninterrupted, error-free or always up to date.
      </p>

      <h2>Limit of our liability</h2>
      <p>
        To the extent the law allows, we are not liable for any loss or damage arising from
        your use of, or inability to use, the site, or from relying on information on it.
        Nothing in these terms limits any liability that cannot be limited by law.
      </p>

      <h2>Changes to these terms</h2>
      <p>
        We may update these terms from time to time. The date at the top shows the latest
        version. Using the site after a change means you accept the updated terms.
      </p>

      <h2>Governing law</h2>
      <p>These terms are governed by the laws of the Federal Republic of Nigeria.</p>

      <h2>Contact us</h2>
      <p>
        {hasEmail ? (
          <>
            Questions about these terms? Email{" "}
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>, or visit our{" "}
            <Link href="/contact/">Contact page</Link>.
          </>
        ) : (
          <>
            Questions about these terms? Visit our <Link href="/contact/">Contact page</Link>.
          </>
        )}
      </p>
    </PageShell>
  );
}
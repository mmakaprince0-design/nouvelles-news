import PageShell from "@/components/PageShell";
import { SITE } from "@/lib/site";

export const metadata = {
  title: "Privacy Policy | Nouvelles News",
  description:
    "How Nouvelles News collects, uses and protects information, including analytics, advertising, cookies and newsletter sign-ups.",
  alternates: { canonical: "/privacy-policy/" },
};

export default function PrivacyPage() {
  const hasEmail = SITE.email.includes("@");

  return (
    <PageShell
      label="LEGAL"
      title="Privacy Policy"
      intro={`Last updated ${SITE.updated}`}
    >
      <p>
        This policy explains what information Nouvelles News (“we”, “us”) collects when
        you use {SITE.url}, how we use it, and the choices you have.
      </p>

      <h2>Information we collect</h2>
      <ul>
        <li>
          <strong>Usage data.</strong> We use Google Analytics 4 (and Google Tag
          Manager) to count visits and see which pages are read. This can include your
          approximate location, device and browser type, pages viewed, and identifiers
          stored in cookies.
        </li>
        <li>
          <strong>Advertising data.</strong> We show ads through Google AdSense.
          Google and its partners may use cookies and similar identifiers to serve
          and measure ads, including personalised ads based on your visits to this
          and other websites, and to limit how often you see the same ad.
        </li>
        <li>
          <strong>Your email address,</strong> only if you join our newsletter list.
        </li>
        <li>
          <strong>Information stored in your browser,</strong> such as the weather state
          you choose and recently loaded forecasts, so the page loads faster.
        </li>
        <li>
          <strong>Technical logs</strong> kept by our hosting provider, such as your IP
          address and browser details, for security and reliability.
        </li>
      </ul>
      <p>We do not ask you to create an account, and we do not sell your information.</p>

      <h2>How we use information</h2>
      <ul>
        <li>To understand how the site is used and improve it.</li>
        <li>To show and measure advertising that helps fund the site.</li>
        <li>To send you the newsletter, if you signed up for it.</li>
        <li>To keep the site secure and working.</li>
      </ul>

      <h2>Services we use</h2>
      <p>
        Other companies process some information on our behalf or when you use features
        of the site. They have their own privacy policies.
      </p>
      <ul>
        <li>
          <strong>Google</strong> for Analytics, Tag Manager, AdSense advertising, Search
          Console, Fonts and
          Firebase Hosting.
        </li>
        <li>
          <strong>Supabase,</strong> which stores our article data and newsletter email
          addresses.
        </li>
        <li>
          <strong>YouTube,</strong> which plays the videos on NouvellesPlay and supplies
          their thumbnails. When you play a video, YouTube may set cookies.
        </li>
        <li>
          <strong>Open-Meteo,</strong> which provides the weather forecasts. Your browser
          requests them directly, so Open-Meteo can see your IP address.
        </li>
        <li>
          <strong>Publishers and image providers.</strong> Story images may load from the
          publisher’s own servers, and the links to full articles lead to their
          websites, which have their own policies.
        </li>
      </ul>

      <h2>Cookies and similar technologies</h2>
      <p>
        When you first visit, a banner asks whether you accept or reject
        analytics and advertising cookies, and we remember your choice in your
        browser. Until you accept, Google Consent Mode keeps advertising and
        analytics storage switched off. If you reject, those cookies stay off
        and any ads you see are not personalised. You can change your mind at
        any time with the “Cookie settings” button on the site.
      </p>
      <ul>
        <li>
          <strong>Essential storage</strong> remembers your cookie choice and
          weather state so the site works properly. This is always on.
        </li>
        <li>
          <strong>Analytics cookies</strong> (Google Analytics 4) count visits
          and show which stories are read. Only set if you accept.
        </li>
        <li>
          <strong>Advertising cookies</strong> (Google AdSense and its
          partners) serve and measure ads, limit how often you see the same
          ad, and — only if you accept — personalise ads based on your visits
          to this and other websites.
        </li>
      </ul>
      <p>
        You can also block or delete cookies in your browser settings, install
        Google’s Analytics opt-out browser add-on, or turn off personalised
        ads in <a href="https://adssettings.google.com">Google Ad Settings</a> or{" "}
        <a href="https://optout.aboutads.info">AboutAds opt-out</a>. How Google
        uses data from sites that use its services is explained at{" "}
        <a href="https://policies.google.com/technologies/partner-sites">
          policies.google.com/technologies/partner-sites
        </a>.
        Some features, such as saving your chosen weather state, may stop
        working if you block essential storage.
      </p>

      <h2>How long we keep information</h2>
      <p>
        Analytics data is kept for the period set in our analytics account. Newsletter
        email addresses are kept until you ask us to remove them.
      </p>

      <h2>Your rights</h2>
      <p>
        Under the Nigeria Data Protection Act 2023, and similar laws elsewhere, you may
        ask to see the personal data we hold about you, correct it, delete it, or object
        to how we use it. You can also withdraw consent for the newsletter at any time.
        To do any of this, contact us using the details below.
      </p>

      <h2>Children</h2>
      <p>
        Nouvelles News is not directed at children under 13, and we do not knowingly
        collect their personal information.
      </p>

      <h2>Security</h2>
      <p>
        We take reasonable steps to protect the information we hold, but no method of
        storage or transmission over the internet is completely secure.
      </p>

      <h2>Changes to this policy</h2>
      <p>
        We may update this policy from time to time. The date at the top shows when it
        was last changed.
      </p>

      <h2>Contact us</h2>
      <p>
        {hasEmail ? (
          <>
            Questions about this policy? Email{" "}
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
          </>
        ) : (
          <>
            Questions about this policy? Visit our <a href="/contact/">Contact page</a>.
          </>
        )}
      </p>
    </PageShell>
  );
}
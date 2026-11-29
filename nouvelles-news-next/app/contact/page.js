import PageShell from "@/components/PageShell";
import SocialLinks from "@/components/SocialLinks";
import { SITE, activeSocial } from "@/lib/site";

export const metadata = {
  title: "Contact Nouvelles News",
  description:
    "Get in touch with Nouvelles News about corrections, removal requests, partnerships and general questions.",
  alternates: { canonical: "/contact/" },
};

export default function ContactPage() {
  const hasEmail = SITE.email.includes("@");

  return (
    <PageShell
      label="CONTACT"
      title="Contact us"
      intro="We would like to hear from you."
    >
      <p>
        Use the details on this page to reach Nouvelles News. We aim to reply within a few
        working days.
      </p>

      <h2>Email</h2>
      {hasEmail ? (
        <p>
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
        </p>
      ) : (
        <p>Our contact email is being set up. Please check back soon.</p>
      )}

      <h2>What to contact us about</h2>
      <ul>
        <li>
          <strong>Corrections:</strong> tell us the story address and what is wrong.
        </li>
        <li>
          <strong>Removal requests:</strong> publishers and rights holders can ask for
          content to be taken down. Please include the page address and proof of
          ownership.
        </li>
        <li>
          <strong>Partnerships and advertising:</strong> tell us about your organisation
          and what you have in mind.
        </li>
        <li>
          <strong>Feedback and bug reports:</strong> tell us what is not working and on
          which device.
        </li>
      </ul>

      {activeSocial().length > 0 && (
        <>
          <h2>Follow us</h2>
          <SocialLinks />
        </>
      )}
    </PageShell>
  );
}
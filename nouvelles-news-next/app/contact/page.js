import PageShell from "@/components/PageShell";
import SocialLinks from "@/components/SocialLinks";
import { SITE, activeSocial } from "@/lib/site";

export const metadata = {
  title: "Contact Nouvelles News",
  description: "Contact Nouvelles News about corrections, removal requests, advertising and partnerships.",
  alternates: { canonical: "/contact/" },
};

export default function ContactPage() {
  return (
    <PageShell label="CONTACT" title="Contact us" intro="We would like to hear from you.">
      <p>
        Nouvelles News was founded by <strong>{SITE.founder}</strong> and is based in{" "}
        {SITE.location}. We aim to reply within a few working days.
      </p>
      <h2>Email</h2>
      <p><a href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
      <h2>What to contact us about</h2>
      <ul>
        <li><strong>Corrections:</strong> use the <a href="/corrections/">Corrections page</a> and include the story link.</li>
        <li><strong>Removal requests:</strong> publishers and rights holders should include the page address and proof of ownership.</li>
        <li><strong>Advertising and partnerships:</strong> see <a href="/advertise/">Advertise</a>.</li>
        <li><strong>Feedback and bug reports:</strong> tell us what is not working and on which device.</li>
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

import PageShell from "@/components/PageShell";
import { SITE } from "@/lib/site";
export const metadata = { title: "Advertise | Nouvelles News", description: "Advertise and partner with Nouvelles News.", alternates: { canonical: "/advertise/" } };
export default function Page() {
  return (
    <PageShell label="ADVERTISE" title="Advertise with Nouvelles News" intro="Reach Nigerian readers across news, health, business, sports, entertainment and digital skills.">
      <p>For sponsorships, partnerships and media enquiries, email <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.</p>
      <h2>What to include</h2>
      <ul><li>Your organisation and website</li><li>Campaign goal and dates</li><li>Budget range</li><li>Creative or story idea</li></ul>
      <p>Sponsored content is labelled. We do not sell editorial coverage or guarantee traffic, sales or income.</p>
    </PageShell>
  );
}

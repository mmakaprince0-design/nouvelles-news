import PageShell from "@/components/PageShell";
import { SITE } from "@/lib/site";
export const metadata = { title: "Corrections | Nouvelles News", description: "How to request a correction or removal from Nouvelles News.", alternates: { canonical: "/corrections/" } };
export default function Page() {
  return (
    <PageShell label="CORRECTIONS" title="Corrections" intro="Tell us what is wrong. We will check and fix it openly.">
      <p>Email <a href={`mailto:${SITE.email}`}>{SITE.email}</a> with the article link, the error, and the correct information or source.</p>
      <h2>What happens next</h2>
      <ul><li>We review the claim against the source.</li><li>Material errors are corrected and the article updated date changes.</li><li>Rights holders can request removal with proof of ownership.</li></ul>
      <p>For general contact, visit <a href="/contact/">Contact</a>. For standards, see <a href="/editorial-policy/">Editorial Policy</a>.</p>
    </PageShell>
  );
}

import PageShell from "@/components/PageShell";
export const metadata = { title: "Editorial Policy | Nouvelles News", description: "How Nouvelles News reports, attributes, corrects and labels content.", alternates: { canonical: "/editorial-policy/" } };
export default function Page() {
  return (
    <PageShell label="EDITORIAL" title="Editorial Policy" intro="Original explainers, credited summaries, clear corrections.">
      <h2>What we publish</h2>
      <p>Nouvelles News publishes original explainers by named authors and clearly credited summaries that link to original publishers. We do not present aggregated stories as our own reporting.</p>
      <h2>Attribution</h2>
      <p>Every article shows its author or desk, publication date, category and source where reporting is derived from another publisher. Images carry credits; file photos and illustrations are labelled honestly.</p>
      <h2>Accuracy</h2>
      <p>Headlines must match the story. Developing claims are attributed. Health content is prevention and early-care guidance, not diagnosis or cure claims. Money and skills content must not promise guaranteed income.</p>
      <h2>Corrections</h2>
      <p>Errors are corrected openly. See our <a href="/corrections/">Corrections page</a> to report a mistake.</p>
      <h2>Advertising</h2>
      <p>Sponsored content, when published, will be labelled. Advertising does not decide editorial coverage. See <a href="/advertise/">Advertise</a>.</p>
    </PageShell>
  );
}

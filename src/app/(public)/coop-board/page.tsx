import PublicSiteShell from "@/components/PublicSiteShell";
import CoopCardSample from "@/components/CoopCardSample";
import { CAMPAIGN_PLANNER_URL } from "@/lib/campaignPlanner";

export const metadata = {
  title: "North Salinas Co-op Postcard | CaliforniaMailer",
  description: "Plan a nonbinding inquiry for the current North Salinas 6 × 11 shared postcard: $199 per advertiser, about 2,443 homes. Larger mailings are planned only.",
  alternates: { canonical: "/coop-board" },
};

export default function Coop() {
  return (
    <PublicSiteShell>
      <section className="cm-section">
        <p className="cm-eyebrow">SHARED POSTCARD · CURRENT NORTH SALINAS PILOT</p>
        <h1>North Salinas co-op postcard</h1>
        <p><strong>$199 per advertiser</strong> for one equal slot on the 16-slot, 6 × 11 shared card, planned to reach about 2,443 homes.</p>
        <p>One advertiser per industry per card, subject to category review. Basic ad design and offer help, one revision, and written proof approval are included.</p>
        <p>Planning is nonbinding and does not reserve a slot. The pilot does not collect payment, take deposits, or create a contract. Final routes, scope, and total cost must be confirmed in writing.</p>
        <a className="cm-button" href={CAMPAIGN_PLANNER_URL}>Plan my mailing</a>
      </section>
      <section className="cm-section cm-split">
        <div>
          <p className="cm-eyebrow">LARGER SHARED MAILINGS · PLANNED ONLY</p>
          <h2>9 × 12 postcard concept</h2>
          <p>Indicative prices for a later mailing are $499 per advertiser for about 5,000 homes or $799 for about 10,000 homes. These are not offers available to buy today.</p>
          <p>The illustration shows the larger card concept, not the current North Salinas pilot or available inventory. Exact routes, final fees, and inclusions would require written confirmation.</p>
        </div>
        <CoopCardSample />
      </section>
    </PublicSiteShell>
  );
}

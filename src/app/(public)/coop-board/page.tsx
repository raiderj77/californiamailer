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
      <section className="cm-hero cm-interior-hero">
        <div>
          <p className="cm-eyebrow">SHARED POSTCARD · CURRENT NORTH SALINAS PILOT</p>
          <h1>North Salinas co-op postcard</h1>
          <p className="cm-lead"><strong>$199 per advertiser</strong> for one equal slot on the 16-slot, 6 × 11 shared card, planned to reach about 2,443 homes.</p>
          <p>One advertiser per industry per card, subject to category review. Basic ad design and offer help, one revision, and written proof approval are included.</p>
          <p>Planning is nonbinding and does not reserve a slot. The pilot does not collect payment, take deposits, or create a contract. Final routes, scope, and total cost must be confirmed in writing.</p>
        </div>
        <aside className="cm-panel cm-featured">
          <p className="cm-eyebrow">START HERE · CHOOSE YOUR AREA</p>
          <h2>Where do you want to reach?</h2>
          <p>
            <strong>North Salinas:</strong> the current card forming, $199 per
            advertiser. Express interest in the planner.
          </p>
          <a className="cm-button" href={CAMPAIGN_PLANNER_URL}>Plan my mailing</a>
          <p>
            <strong>Somewhere else in Monterey County:</strong> planning is
            open countywide and records interest only. The $199 price belongs
            to the North Salinas card alone, and no route, date, price, or
            reservation is promised for any other area until we confirm in
            writing.
          </p>
          <a className="cm-button" href={CAMPAIGN_PLANNER_URL}>Plan a Monterey County shared postcard</a>
          <p className="cm-fine">No payment or reservation, either way.</p>
        </aside>
      </section>
      <section className="cm-section cm-tinted">
        <p className="cm-eyebrow">SHARED POSTCARD PLANNING · ALL OF MONTEREY COUNTY</p>
        <h2>Somewhere else in Monterey County?</h2>
        <p>Shared-card planning is open countywide. Enter your city, ZIP, or neighborhood in the planner and we will record your interest. North Salinas is the only card forming today, and its $199 price belongs to that card alone. For every other area, no route, date, price, or reservation is promised until we confirm in writing.</p>
        <a className="cm-button" href={CAMPAIGN_PLANNER_URL}>Plan a Monterey County shared postcard</a>
      </section>
      <section className="cm-section cm-split">
        <div>
          <p className="cm-eyebrow">LARGER SHARED MAILINGS · PLANNED ONLY</p>
          <h2>9 × 12 postcard concept</h2>
          <p>Indicative prices for a later mailing are $499 per advertiser for about 5,000 homes or $799 per advertiser for about 10,000 homes. These are not offers available to buy today.</p>
          <p>The illustration shows the larger card concept, not the current North Salinas pilot or available inventory. Exact routes, final fees, and inclusions would require written confirmation.</p>
        </div>
        <CoopCardSample />
      </section>
      <section className="cm-final">
        <p className="cm-eyebrow">YOUR BUSINESS. YOUR NEIGHBORHOOD.</p>
        <h2>Put your offer on the shared card.</h2>
        <div className="cm-actions" style={{ justifyContent: "center" }}>
          <a className="cm-button" href={CAMPAIGN_PLANNER_URL}>Plan a shared postcard</a>
          <a className="cm-text-link" href="/quote?service=eddm">Get a dedicated mail quote</a>
        </div>
        <p className="cm-fine cm-final-note">No payment or reservation.</p>
      </section>
    </PublicSiteShell>
  );
}

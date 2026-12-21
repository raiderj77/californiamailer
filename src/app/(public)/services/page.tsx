import { CAMPAIGN_PLANNER_URL } from "@/lib/campaignPlanner";
import PublicSiteShell from "@/components/PublicSiteShell";
export const metadata = {
  title: "EDDM, Design & Mailing Services | CaliforniaMailer",
  description:
    "Choose EDDM campaign planning, design and print support, or a custom direct-mail quote.",
  alternates: { canonical: "/services" },
};
export default function Services() {
  return (
    <PublicSiteShell>
      <section className="cm-hero cm-interior-hero">
        <div>
          <p className="cm-eyebrow">LOCAL MAILING, CLEAR SCOPE</p>
          <h1>
            Make the next mailing
            <br />a well-planned one.
          </h1>
          <p className="cm-lead">
            Two mailing offers, compared side by side below: share one
            postcard with other Monterey County businesses, or send a
            postcard that features only yours anywhere in California. Tell
            us what you have and where you want to reach. Your written quote
            confirms the services available for your campaign.
          </p>
          <div className="cm-actions">
            <a className="cm-button" href={CAMPAIGN_PLANNER_URL}>Plan a shared postcard</a>
            <a className="cm-text-link" href="/quote?service=eddm">Get a dedicated mail quote</a>
          </div>
        </div>
        <aside className="cm-panel cm-featured">
          <p className="cm-eyebrow">THE TWO OFFERS AT A GLANCE</p>
          <h2>Shared or dedicated?</h2>
          <p>
            <strong>Shared co-op card:</strong> $199 per advertiser on the
            current North Salinas card only. Every other shared area is
            interest only.
          </p>
          <p>
            <strong>Dedicated EDDM:</strong> your business alone, quoted
            separately on actual household count, printing, postage, design,
            preparation, and fees. Shared-card prices do not apply.
          </p>
          <p className="cm-fine">
            No payment or reservation on either offer. Final details are
            confirmed in writing before any purchase.
          </p>
        </aside>
      </section>
      <section className="cm-section cm-tinted">
        <p className="cm-eyebrow">COMPARE THE TWO OFFERS</p>
        <h2>Share a card. Or make it all yours.</h2>
        <div className="cm-grid cm-compare-grid">
          <article className="cm-panel cm-featured">
            <p className="cm-eyebrow">SHARED CO-OP POSTCARD</p>
            <h3>One card, shared with local businesses</h3>
            <p><strong>Price:</strong> $199 per advertiser for the current 6 × 11 North Salinas card, about 2,443 homes. Planning is open across Monterey County; every other area is interest only, with no route, date, price, or reservation promised until confirmed in writing.</p>
            <p><strong>Who is on it:</strong> your business shares the card with other local businesses, one advertiser per defined industry per card, subject to review.</p>
            <p><strong>What is included:</strong> one equal ad slot, basic ad design and offer help, one revision, and written proof approval.</p>
            <p><strong>What you enter:</strong> Tell us your name, business, email, target area and a one-line offer. Phone is optional.</p>
            <p><strong>What happens next:</strong> we record your interest, review category fit, and confirm any plan in writing. Registering interest does not reserve an ad slot.</p>
            <a className="cm-button" href={CAMPAIGN_PLANNER_URL}>Plan a co-op mailing</a>
          </article>
          <article className="cm-panel">
            <p className="cm-eyebrow">DEDICATED SOLO EDDM</p>
            <h3>One card, only your business</h3>
            <p><strong>Price:</strong> a separate custom quote. Individually quoted using actual household count, printing, postage, design, preparation, and fees. Shared-card prices do not apply.</p>
            <p><strong>Who is on it:</strong> your business alone on a postcard mailed to selected carrier routes throughout California.</p>
            <p><strong>What is included:</strong> the scope, design, and production work set out in your written quote.</p>
            <p><strong>What you enter:</strong> your audience requirements, mailing method, and production needs in the quote form.</p>
            <p><strong>What happens next:</strong> we review the scope, send a written estimate, and require written proof approval before production.</p>
            <a className="cm-button" href="/quote?service=eddm">Request a dedicated EDDM quote</a>
          </article>
        </div>
      </section>
      <section className="cm-section">
        <p className="cm-eyebrow">SERVICES IN DETAIL</p>
        <h2>What to include in your request.</h2>
        <div className="cm-grid">
          {[
            [
              "coop",
              "Shared co-op postcard, Monterey County",
              "$199 per advertiser on the current card forming in North Salinas (6 × 11, about 2,443 homes). Planning is open across Monterey County; every other area is interest only. Registering interest does not reserve an ad slot.",
              "Your business category, target community, offer, proposed household reach, and design needs. Co-op planning covers all of Monterey County. Outside North Salinas, interest only: no route, date, price, or reservation is promised until confirmed in writing. Exact local routes and availability are unconfirmed.",
            ],
            [
              "design",
              "Design & print support",
              "For businesses starting with an idea or existing artwork.",
              "Artwork requirements; design or file-preparation needs; stock, size, quantity, and proof review.",
            ],
            [
              "solo",
              "Dedicated EDDM",
              "Your business alone on a postcard mailed to selected carrier routes throughout California. Individually quoted using actual household count, printing, postage, design, preparation, and fees. Shared-card prices do not apply.",
              "Audience requirements; mailing method; production needs; a separately reviewed scope and estimate.",
            ],
          ].map(([id, title, body, scope]) => (
            <article id={id} className="cm-panel" key={id}>
              <h2>{title}</h2>
              <p>{body}</p>
              <h3>Include in your request</h3>
              <p>{scope}</p>
              <a
                className="cm-button"
                href={
                  id === "design"
                    ? "/quote?service=design"
                    : id === "solo"
                      ? "/quote?service=eddm"
                      : CAMPAIGN_PLANNER_URL
                }
              >
                {id === "design"
                  ? "Request design & print support"
                  : id === "solo"
                    ? "Request a dedicated EDDM quote"
                    : "Plan a co-op mailing"}
              </a>
            </article>
          ))}
        </div>
      </section>
      <section className="cm-section cm-tinted">
        <h2>What your quote should make clear.</h2>
        <div className="cm-grid">
          <article className="cm-panel">
            <h3>What is included</h3>
            <p>
              Design, printing, preparation, delivery to the postal entry point,
              and any work you will handle yourself.
            </p>
          </article>
          <article className="cm-panel">
            <h3>What it costs</h3>
            <p>
              Quantity, print specifications, postage assumptions, service
              charges, and applicable taxes or shipping.
            </p>
          </article>
          <article className="cm-panel">
            <h3>What happens next</h3>
            <p>
              Proof review, written approval, payment terms, and the planned
              production and postal-entry schedule.
            </p>
          </article>
        </div>
        <p>
          Quote requests are free. Checkout remains disabled; no order is placed
          until a separate agreement is reviewed and accepted.
        </p>
      </section>
      <section className="cm-final">
        <p className="cm-eyebrow">READY WHEN YOU ARE</p>
        <h2>Tell us where you want to reach.</h2>
        <div className="cm-actions" style={{ justifyContent: "center" }}>
          <a className="cm-button" href={CAMPAIGN_PLANNER_URL}>Plan a shared postcard</a>
          <a className="cm-text-link" href="/quote?service=eddm">Get a dedicated mail quote</a>
        </div>
        <p className="cm-fine cm-final-note">Quote requests are free. No payment or reservation.</p>
      </section>
    </PublicSiteShell>
  );
}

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
      <section className="cm-section">
        <p className="cm-eyebrow">LOCAL MAILING, CLEAR SCOPE</p>
        <h1>
          Make the next mailing
          <br />a well-planned one.
        </h1>
        <p className="cm-lead">
          Tell us what you have and where you want to reach. Your written quote
          confirms the services available for your campaign.
        </p>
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

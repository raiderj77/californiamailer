import PublicSiteShell from "@/components/PublicSiteShell";
import Image from "next/image";
import { CAMPAIGN_PLANNER_URL } from "@/lib/campaignPlanner";

export const metadata = {
  title: "Your Own Postcard or a Shared Local Mailing | CaliforniaMailer",
  description: "Get a written quote for a postcard that features only your business on selected carrier routes anywhere in California, or share the current North Salinas 6 x 11 postcard for $199 per advertiser. No payment or reservation.",
  alternates: { canonical: "/" },
};

const steps = [
  ["01", "Choose the neighborhood", "Start with your service area, your business category, and a useful offer. The interactive planner helps you shape a starting plan."],
  ["02", "Make the offer easy to act on", "A clear headline, a reason to respond, and one simple next step. The shared package includes basic ad design and offer help, one revision, and written proof approval."],
  ["03", "Review the details together", "Before a purchase, review the routes, household count, final price, scope, refund terms, and schedule. Nothing prints without artwork approval."],
];
const questions = [
  ["What is a co-op postcard?", "Local businesses share one oversized postcard and the printing and mailing costs. Our current 6 × 11 card has 16 equal ad slots total: eight on the front and eight on the back. A bigger 9 × 12 card is planned as a later mailing."],
  ["Will a competitor be on my card?", "The shared-card plan allows one advertiser per defined industry per card, subject to review of overlapping services. Category fit is confirmed before any placement. Starting a plan does not hold a category."],
  ["Are the prices final?", "$199 per advertiser is the price for the current 6 × 11 North Salinas card (about 2,443 homes). For the bigger planned mailings, $499 for approximately 5,000 homes and $799 for approximately 10,000 homes are indicative planning prices per advertiser for one shared mailing. Final routes, household counts, inclusions, fees, and total cost must be confirmed in writing. Dedicated EDDM is quoted separately."],
  ["What is included in the shared package?", "Basic ad design and offer help, one revision, written proof approval, one advertiser per defined industry subject to overlap review, a static QR link or offer code, a reusable approved digital ad, a route summary, and actual mailing-acceptance evidence after mailing. Your written agreement confirms the scope before purchase. A static QR link does not include automatic scan analytics."],
  ["When would the mailing happen?", "No mailing date is confirmed. Timing depends on sufficient funding, approved artwork, vendor capacity, and the postal schedule. Arrival dates, response, and sales are not guaranteed."],
  ["Am I reserving a spot or paying today?", "No. This is a nonbinding interest page. The planner does not reserve a slot, create a contract, or collect payment. No purchase opens until costs and refund terms are approved. If you later purchase, full payment is required upfront; there are no deposits."],
  ["What if the shared mailing cannot go ahead?", "The written cancellation and refund terms must be approved and shared before any purchase. We are gathering interest now; we are not collecting funds or promising a launch date."],
  ["Can I have a postcard just for my business?", "Yes, ask for a dedicated EDDM plan anywhere in California. Your business has its own postcard on selected carrier routes. The individual quote uses actual household count, printing, postage, design, preparation, and fees; shared-card prices do not apply."],
];

export default function HomePage() {
  return <PublicSiteShell>
    <section className="cm-hero cm-advertiser-hero">
      <div>
        <p className="cm-eyebrow">LOCAL CO-OP · CALIFORNIA DEDICATED MAIL</p>
        <h1>Your own postcard or a shared local mailing.</h1>
        <p className="cm-lead">Share a postcard with other businesses in Monterey County, starting in North Salinas, or get a quote for your own postcard on selected carrier routes anywhere in California.</p>
        <div className="cm-actions">
          <a className="cm-button" href="/quote?service=eddm">Get a dedicated mail quote</a>
          <a className="cm-text-link" href={CAMPAIGN_PLANNER_URL}>Plan a shared postcard</a>
        </div>
        <p className="cm-fine">North Salinas shared card: $199 per advertiser. No payment or reservation. <a href="#sample">See the planned 9 × 12 card sample.</a></p><p className="cm-fine">Questions? Call <a href="tel:+18317896052">(831) 789-6052</a> or email <a href="mailto:hello@californiamailer.com">hello@californiamailer.com</a>.</p>
        <div className="cm-hero-facts"><span><strong>16</strong> equal ad slots total</span><span><strong>1</strong> advertiser per industry per card</span></div>
      </div>
      <div id="sample" tabIndex={-1}>
        <p className="cm-fine">This is a mockup of the larger, planned 9 × 12 card. The current $199 North Salinas offer is a separate 6 × 11 card.</p>
        <figure className="cm-print-proof">
          <a href="/images/co-op-postcard-hero.webp">
            <Image src="/images/co-op-postcard-hero.webp" width={1260} height={945} sizes="(max-width: 760px) 90vw, 620px" alt="Photo-style mockup of two cream postcard proofs on a tabletop, with miniature fictional local ads and two sample openings." />
          </a>
          <details>
            <summary>See the front and back up close</summary>
            <a href="/images/co-op-postcard-front.webp">
              <Image src="/images/co-op-postcard-front.webp" width={1200} height={900} sizes="(max-width: 760px) 90vw, 620px" alt="Enlarge the front of the planned co-op postcard. Six fictional ads surround two example openings." />
            </a>
            <a href="/images/co-op-postcard-back.webp">
              <Image src="/images/co-op-postcard-back.webp" width={1200} height={900} sizes="(max-width: 760px) 90vw, 620px" alt="Enlarge the back, with six fictional ads, two example openings, and a placeholder mailing area." />
            </a>
          </details>
          <figcaption>
            <strong>Planned 9 × 12 co-op card.</strong> Photo-style mockup. Example ads and openings, not bookings or live availability. Planning prices per advertiser: $499 for about 5,000 homes or $799 for about 10,000 homes. Final details and postal layout must be confirmed. No payment or reservation.
          </figcaption>
        </figure>
      </div>
    </section>
    <div className="cm-strip"><span>One useful offer</span><span>Your chosen neighborhoods</span><span>Your proof approval before print</span></div>
    <section className="cm-section" id="mailing-options">
      <p className="cm-eyebrow">TWO WAYS TO REACH YOUR NEIGHBORS</p><h2>Share a card. Or make it all yours.</h2>
      <p className="cm-lead">Start with a planning budget. Final routes, household counts, inclusions, fees, and total price are confirmed in writing before any purchase.</p>
      <div className="cm-grid cm-price-grid">
        <article className="cm-panel cm-featured"><p className="cm-eyebrow">SHARED · CURRENT CARD</p><h3>North Salinas · about 2,443 homes</h3><p className="cm-price">$199 <span>per advertiser</span></p><p>One equal ad slot on the current 16-slot 6 × 11 co-op postcard. The focused starting point for the neighborhoods closest to your business.</p><a className="cm-text-link" href={CAMPAIGN_PLANNER_URL}>Plan my mailing</a></article>
        <article className="cm-panel"><p className="cm-eyebrow">SHARED · BIGGER MAILINGS · PLANNED</p><h3>About 5,000 to 10,000 homes</h3><p className="cm-price">$499–$799 <span>per advertiser</span></p><p>The same equal-slot format on the bigger planned 9 × 12 card, with a larger proposed reach. Route availability and the mailing plan determine the final count. These are indicative planning prices.</p><a className="cm-text-link" href={CAMPAIGN_PLANNER_URL}>Plan my mailing</a></article>
        <article className="cm-panel"><p className="cm-eyebrow">DEDICATED EDDM</p><h3>Your business only</h3><p className="cm-price cm-price-quote">Custom quote</p><p>Your own postcard on selected carrier routes throughout California. Individually quoted using actual household count, printing, postage, design, and fees.</p><a className="cm-text-link" href="/quote?service=eddm">Request a dedicated EDDM quote</a></article>
      </div>
      <p><strong>Included with a shared package:</strong> basic ad design and offer help, one revision, written proof approval, a static QR link or offer code, a reusable approved digital ad, a route summary, and actual mailing-acceptance evidence after mailing.</p>
      <p className="cm-fine">The $199 price is for the current 6 × 11 North Salinas card. Bigger-mailing prices are indicative planning figures, not checkout prices. One advertiser per industry per card; category fit requires review.</p>
    </section>
    <section className="cm-section cm-tinted" id="how-it-works"><p className="cm-eyebrow">A SIMPLE START</p><h2>You know your business.<br />Start with the offer.</h2><div className="cm-grid">{steps.map(([number,title,body])=><article key={number}><span className="cm-step">{number}</span><h3>{title}</h3><p>{body}</p></article>)}</div></section>
    <section className="cm-section cm-split" id="areas"><div><p className="cm-eyebrow">WHO SHOULD SEE YOUR OFFER?</p><h2>Start where your customers live.</h2><p>Initial co-op interest is for Salinas, Castroville, and nearby Monterey County neighborhoods. Exact routes are unconfirmed. Each shared card serves its selected local routes, not the whole state. Dedicated single-business EDDM can be quoted throughout California.</p><p>EDDM uses selected carrier routes rather than a list of named customers. Exact routes and current residential counts must be reviewed before a mailing is confirmed.</p><div className="cm-actions"><a className="cm-text-link" href={CAMPAIGN_PLANNER_URL}>Plan a co-op mailing</a><a className="cm-text-link" href="/quote?service=eddm">Request a dedicated EDDM quote</a></div></div><aside className="cm-panel cm-season"><p className="cm-eyebrow">SHARED MAILING · GATHERING INTEREST</p><h3>Mailing date to be confirmed.</h3><p>Bring a seasonal offer worth keeping: a useful service, a neighborhood visit, or an easy next step.</p><p>Timing depends on sufficient funding, approved artwork, vendor capacity, and the postal schedule. Arrival, response, and sales are not guaranteed.</p><p className="cm-fine">No confirmed launch or sold-slot count is represented here.</p></aside></section>
    <section className="cm-section cm-faq"><p className="cm-eyebrow">BEFORE YOU DECIDE</p><h2>Good questions. Clear answers.</h2>{questions.map(([question,answer])=><details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</section>
    <section className="cm-final"><p className="cm-eyebrow">YOUR BUSINESS. YOUR NEIGHBORHOOD.</p><h2>Give your next mailing<br />a clear starting point.</h2><div className="cm-actions" style={{ justifyContent: "center" }}><a className="cm-button" href={CAMPAIGN_PLANNER_URL}>Plan a shared postcard</a><a className="cm-text-link" href="/quote?service=eddm">Get a dedicated mail quote</a></div><p className="cm-fine cm-final-note">No payment or reservation.</p><p className="cm-fine">Questions? Call <a href="tel:+18317896052">(831) 789-6052</a> or email <a href="mailto:hello@californiamailer.com">hello@californiamailer.com</a>.</p></section>
  </PublicSiteShell>;
}

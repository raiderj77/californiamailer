import Link from "next/link";
import PublicSiteShell from "@/components/PublicSiteShell";

const title = "EDDM vs the Community Card for Monterey County Businesses | CaliforniaMailer";
const description = "Compare a DIY EDDM postage example with the planned North Salinas shared postcard, listed at $199 per advertiser. Final scope and cost require written confirmation.";
const articleUrl = "/blog/eddm-vs-community-card-monterey-county";

export const metadata = {
  title,
  description,
  alternates: { canonical: articleUrl },
  openGraph: {
    title,
    description,
    type: "article",
    url: articleUrl,
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "CaliforniaMailer" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og-image.png"] },
};

// Checklist: 1 keyword congruent (slug, title, H1 all "EDDM vs the Community Card for Monterey County Businesses"),
// 2 real author + dates, 3 answer first, 4 definition, 5 methodology, 6 best-for / not-for framing,
// 7 quantitative HTML comparison table, 8 original evidence (worked 2,443-home cost example from same-day
// verified inputs), 9 how to choose, 10 objection handled in body, 12 FAQ H2/H3, 13 internal links,
// 14 three intent-matched CTAs.
// Dropped: 11 proof section omitted, no customer results exist to cite truthfully.
// Proof sources: USPS EDDM page (usps.com/business/every-door-direct-mail.htm, read live 2026-11-30) and the
// CaliforniaMailer homepage offer read live 2026-11-30. Record: task-queue source verification 2026-11-30.

export default function EddmVsCommunityCard() {
  return (
    <PublicSiteShell>
      <div className="cm-article">
      <section className="cm-section">
        <p className="cm-eyebrow">ADVERTISER GUIDE</p>
        <h1>EDDM vs the Community Card for Monterey County Businesses</h1>
        <p>
          By Jason Ramirez, CaliforniaMailer. Published November 30, 2026.
          Updated November 30, 2026.
        </p>
        <p className="cm-lead">
          The North Salinas pilot lists $199 per advertiser for one slot on a
          shared 6 × 11 postcard planned for about 2,443 homes. Final routes,
          scope and total cost must be confirmed in writing. Planning takes no
          payment and does not reserve a slot.
        </p>
        <p>
          For comparison, a DIY EDDM Retail example for 2,443 addresses at
          $0.26 per piece comes to $635.18 in postage alone, before printing
          and design. Recheck the rate and route counts before mailing.
        </p>
        <p>
          <Link className="cm-button" href="/coop-board">
            See the planned North Salinas card
          </Link>
        </p>
      </section>

      <section className="cm-section cm-tinted">
        <h2>What EDDM is, and what the Community Card is</h2>
        <p>
          Every Door Direct Mail, or EDDM, is a USPS product. You pick postal
          routes, print your own card, bundle it to USPS rules, and drop it
          at the post office. USPS delivers one piece to every address on
          the routes you chose. There is no mailing list and, at the Retail
          level, no permit to buy.
        </p>
        <p>
          The Community Card is a shared mailing planned by CaliforniaMailer.
          The North Salinas pilot is a 6 × 11 postcard with up to 16 advertiser
          slots, planned for about 2,443 homes. One advertiser per industry
          per card is the planning rule, subject to category review.
        </p>
      </section>

      <section className="cm-section">
        <h2>How the numbers in this article were checked</h2>
        <ul>
          <li>
            <strong>Postage rates:</strong> USPS lists EDDM Retail at $0.26
            per piece for Marketing Mail flats up to 3.3 oz, and EDDM BMEU as
            low as $0.259 per piece, read on the official USPS EDDM page on
            November 30, 2026.
          </li>
          <li>
            <strong>Retail limits:</strong> USPS allows 200 to 5,000 pieces
            per day per ZIP Code at Retail, with no permit needed.
          </li>
          <li>
            <strong>Planned household count and listed price:</strong> see the{" "}
            <Link href="/coop-board">North Salinas pilot</Link> for about 2,443
            planned homes and $199 listed per advertiser. Final routes, scope
            and total cost must be confirmed in writing.
          </li>
          <li>
            <strong>Do-it-yourself postage math:</strong> 2,443 homes times
            $0.26 equals $635.18. That is postage only. Printing, design, and
            drop-off work are extra on a solo mailing.
          </li>
        </ul>
        <h2>EDDM vs the Community Card, side by side</h2>
        <table>
          <thead>
            <tr>
              <th>Question</th>
              <th>EDDM (solo, do it yourself)</th>
              <th>Community Card (shared, CaliforniaMailer)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Illustrative cost for about 2,443 North Salinas homes</td>
              <td>$635.18 illustrative postage alone at $0.26 per piece Retail, plus printing and design</td>
              <td>$199 listed per advertiser for the North Salinas pilot; final scope and total confirmed in writing.</td>
            </tr>
            <tr>
              <td>Who is on the card</td>
              <td>Your business only, the whole card is yours</td>
              <td>Up to 16 advertiser slots; one advertiser per industry per card, subject to category review</td>
            </tr>
            <tr>
              <td>Card size</td>
              <td>Your choice within USPS flat rules</td>
              <td>Shared 6 × 11 card with up to 16 advertiser slots</td>
            </tr>
            <tr>
              <td>What you handle</td>
              <td>Design, print, route selection, bundling, and post office drop-off</td>
              <td>Your ad copy and offer; design, print, and mailing are handled for the card</td>
            </tr>
            <tr>
              <td>Route and timing control</td>
              <td>Yours: pick routes and drop dates within the 200 to 5,000 pieces per day per ZIP Retail limit</td>
              <td>Planned North Salinas routes; final routes and timing must be confirmed in writing</td>
            </tr>
            <tr>
              <td>Permit</td>
              <td>None needed at Retail</td>
              <td>None for you; the mailing is run for the card</td>
            </tr>
          </tbody>
        </table>
        <p>
          Best for EDDM: a Monterey County business that needs the whole
          card for a menu, a grand opening, or a detailed offer, or that
          wants routes and dates the current card does not cover. Not for: a
          business watching cash, because postage alone on 2,443 homes is
          $635.18 before a single card is printed, and the print job is yours
          to run.
        </p>
        <p>
          Best for the Community Card: a local business that serves North
          Salinas households and wants to share a mailing rather than run a
          print job. It is not for a business that needs a full card, dedicated
          routes, or its own delivery dates.
        </p>
      </section>

      <section className="cm-section cm-tinted">
        <h2>But EDDM postage is only 26 cents, so why pay for a shared card?</h2>
        <p>
          At $0.26 per piece, an illustrative 2,443-address solo mailing comes
          to $635.18 in postage alone, before design, printing and the time to
          prepare the mailing. The Community Card lets multiple advertisers
          share one card, with up to 16 advertiser slots. The trade-off is less
          space and control than a solo mailing.
        </p>
        <p>
          <Link className="cm-button" href="/plan">
            Express interest in a shared postcard
          </Link>
        </p>
        <h2>How to choose</h2>
        <ul>
          <li>
            <strong>Choose the Community Card:</strong> If you want to reach
            North Salinas customers through a shared postcard, express
            interest in the planned $199 card. Expressing interest does not
            reserve a spot.
          </li>
          <li>
            <strong><Link href="/quote?service=eddm">Ask about dedicated EDDM</Link></strong>
            if you need a whole card, dedicated routes or your own drop dates.
          </li>
          <li>
            <strong>Choose neither yet</strong> if you cannot honor the offer
            you would print. A postcard that brings calls you cannot answer
            is money spent for nothing.
          </li>
        </ul>
        <p>
          New to shared postcards? Start with{" "}
          <Link href="/blog/postcard-advertising-in-salinas">
            how the Community Card works
          </Link>
          , and see the <Link href="/services">services page</Link> and the{" "}
          <Link href="/areas/salinas">Salinas area page</Link> for the local
          routes we serve.
        </p>
      </section>

      <section className="cm-section">
        <h2>Frequently asked questions</h2>
        <h3>How do the listed shared price and illustrative EDDM postage compare?</h3>
        <p>
          The North Salinas pilot lists $199 per advertiser for one slot on a
          shared 6 × 11 postcard planned for about 2,443 homes. Final routes,
          scope and total cost must be confirmed in writing. Planning takes no
          payment and does not reserve a slot.
          For comparison, a DIY EDDM Retail example for 2,443 addresses at
          $0.26 per piece comes to $635.18 in postage alone, before printing
          and design. Recheck the rate and route counts before mailing.
        </p>
        <h3>When is EDDM the better choice?</h3>
        <p>
          EDDM is better when you need the whole card to yourself, routes the
          current Community Card does not cover, or your own mailing dates.
          You pay more and do the work, and in return the card, the routes,
          and the timing are all yours.
        </p>
        <h3>Can my competitor be on the same Community Card?</h3>
        <p>
          The planning rule is one advertiser per industry per card, subject
          to category review. Expressing interest does not reserve an industry
          place.
        </p>
        <h3>What about the bigger 9x12 card I saw priced at $499 to $799?</h3>
        <p>
          That is a planned larger mailing of roughly 5,000 to 10,000 homes.
          The $499 to $799 figures are indicative planning prices, not
          checkout prices, and final routes, counts, and total cost are
          confirmed in writing before any purchase.
        </p>
        <p>
          <Link className="cm-button" href="/coop-board">
            Express interest in the North Salinas card
          </Link>
        </p>
      </section>
      </div>
    </PublicSiteShell>
  );
}

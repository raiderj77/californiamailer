import Link from "next/link";
import PublicSiteShell from "@/components/PublicSiteShell";

const title = "Advertising in North Salinas: Shared Postcard Pilot | CaliforniaMailer";
const description = "Explore the planned North Salinas shared postcard: about 2,443 homes and $199 listed per advertiser. Planning takes no payment and does not reserve a slot.";
const articleUrl = "/blog/advertising-in-north-salinas";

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

// Checklist: 1 keyword congruent (slug, title, H1 all "Advertising in North Salinas"),
// 2 real author + dates, 3 answer first, 4 definition, 5 methodology, 6 best-for / not-for framing,
// 7 quantitative HTML comparison table, 8 original evidence (worked 2,443-home cost example from same-day
// verified inputs), 9 how to choose, 10 objection handled in body, 12 FAQ H2/H3, 13 internal links,
// 14 three intent-matched CTAs.
// Dropped: 11 proof section omitted, no customer results exist to cite truthfully.
// Proof sources: USPS EDDM page (usps.com/business/every-door-direct-mail.htm, read live 2026-11-30) and the
// CaliforniaMailer homepage offer read live 2026-11-30 and re-verified 2026-12-01. Record: task-queue
// source verification 2026-11-30.

export default function AdvertisingInNorthSalinas() {
  return (
    <PublicSiteShell>
      <div className="cm-article">
      <section className="cm-section">
        <p className="cm-eyebrow">ADVERTISER GUIDE</p>
        <h1>Advertising in North Salinas: How the Shared Postcard Pilot Works</h1>
        <p>
          By Jason Ramirez, CaliforniaMailer. Published December 1, 2026.
          Updated December 1, 2026.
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
        <h2>What advertising in North Salinas means here</h2>
        <p>
          The current shared postcard pilot is planned for about 2,443 homes
          in North Salinas, within Monterey County. It uses postal routes, not
          a named mailing list. Final routes and scope must be confirmed in
          writing.
        </p>
        <p>
          This is not citywide Salinas coverage or a solo postcard. The shared
          6 × 11 card has up to 16 advertiser slots. Each advertiser takes
          less space on the card than they would in a solo mailing.
        </p>
      </section>

      <section className="cm-section">
        <h2>How the numbers in this article were checked</h2>
        <ul>
          <li>
            <strong>Planned household count and listed price:</strong> the{" "}
            <Link href="/coop-board">North Salinas pilot</Link> lists $199 per
            advertiser and about 2,443 planned homes. Final routes, scope and
            total cost must be confirmed in writing.
          </li>
          <li>
            <strong>Postage rates:</strong> USPS lists EDDM Retail at $0.26
            per piece for Marketing Mail flats up to 3.3 oz, read on the
            official USPS EDDM page on November 30, 2026.
          </li>
          <li>
            <strong>Do-it-yourself postage math:</strong> 2,443 homes times
            $0.26 equals $635.18. That is postage only. Printing, design,
            and drop-off work are extra on a solo mailing.
          </li>
          <li>
            <strong>Illustrative price per planned address:</strong> $199 divided
            by about 2,443 planned homes is roughly 8 cents per planned home.
            This is a comparison, not actual cost per delivered piece.
          </li>
        </ul>
        <h2>Reaching North Salinas homes, option by option</h2>
        <table>
          <thead>
            <tr>
              <th>Question</th>
              <th>Community Card slot</th>
              <th>Solo EDDM mailing</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Illustrative cost for about 2,443 North Salinas homes</td>
              <td>$199 listed per advertiser for the North Salinas pilot; final scope and total confirmed in writing.</td>
              <td>$635.18 illustrative postage alone at $0.26 per piece Retail, plus printing and design</td>
            </tr>
            <tr>
              <td>Who is on the card</td>
              <td>Up to 16 advertiser slots; one advertiser per industry per card, subject to category review</td>
              <td>Your business only, the whole card is yours</td>
            </tr>
            <tr>
              <td>Card size</td>
              <td>Shared 6 × 11 card with up to 16 advertiser slots</td>
              <td>Your choice within USPS flat rules</td>
            </tr>
            <tr>
              <td>What you handle</td>
              <td>Your ad copy and offer; design help, print, and mailing are handled for the card</td>
              <td>Design, print, route selection, bundling, and post office drop-off</td>
            </tr>
            <tr>
              <td>Geography</td>
              <td>About 2,443 planned homes in North Salinas; final routes must be confirmed in writing</td>
              <td>Routes you pick yourself, within the 200 to 5,000 pieces per day per ZIP Retail limit</td>
            </tr>
          </tbody>
        </table>
        <p>
          Best for the Community Card: a Monterey County business whose
          customers live in North Salinas, such as a restaurant, a salon, a
          home service, or a shop that draws from those neighborhoods, and
          that wants mail reach without running a print job. Not for: a
          business whose customers are mostly outside North Salinas, or
          one that needs the whole card for a long menu or a detailed
          offer.
        </p>
        <p>
          Best for solo EDDM: a business that needs full control of the
          card, the routes, and the drop dates. Not for: a business
          watching cash, because postage alone on the same homes is
          $635.18 before a single card is printed.
        </p>
      </section>

      <section className="cm-section cm-tinted">
        <h2>But my customers are not only in North Salinas</h2>
        <p>
          The current shared card is planned for North Salinas only. Businesses
          interested in other areas can <Link href="/plan">express interest in
          countywide shared-card planning</Link>, with no route, date, price or
          reservation promised. If you want your own card on your own routes,
          <Link href="/quote?service=eddm">request a dedicated EDDM quote</Link>.
          The larger 9 × 12 concept is separate: about 5,000 to 10,000 homes
          and $499 to $799 per advertiser are planning figures, not checkout
          prices. Final routes, counts and total cost require written
          confirmation before any purchase.
        </p>
        <p>
          <Link className="cm-button" href="/plan">
            Express interest in a shared postcard
          </Link>
        </p>
        <h2>How to choose</h2>
        <ul>
          <li>
            <strong>Express interest in the North Salinas card</strong> if
            the planned reach fits your customers. Planning takes no payment
            and does not reserve a slot.
          </li>
          <li>
            <strong><Link href="/quote?service=eddm">Ask about dedicated EDDM</Link></strong>
            if you need your own card, routes or mailing dates.
          </li>
          <li>
            <strong>Wait</strong> if you cannot honor the offer you would
            print. A postcard that brings calls you cannot answer is money
            spent for nothing.
          </li>
        </ul>
        <p>
          New to shared postcards? Start with{" "}
          <Link href="/blog/postcard-advertising-in-salinas">
            how the Community Card works
          </Link>
          , compare the routes in{" "}
          <Link href="/blog/eddm-vs-community-card-monterey-county">
            EDDM vs the Community Card
          </Link>
          , and see the <Link href="/services">services page</Link> and the{" "}
          <Link href="/areas/salinas">Salinas area page</Link> for the local
          routes we serve.
        </p>
      </section>

      <section className="cm-section">
        <h2>Frequently asked questions</h2>
        <h3>How many homes are planned for the North Salinas pilot?</h3>
        <p>
          The pilot is planned for about 2,443 North Salinas homes on one
          shared 6 × 11 postcard with up to 16 advertiser slots. Final routes
          and scope must be confirmed in writing.
        </p>
        <h3>How much does it cost to advertise to North Salinas homes?</h3>
        <p>
          The North Salinas pilot lists $199 per advertiser for one slot on a
          shared 6 × 11 postcard planned for about 2,443 homes. Final routes,
          scope and total cost must be confirmed in writing. Planning takes no
          payment and does not reserve a slot.
          For comparison, a DIY EDDM Retail example for 2,443 addresses at
          $0.26 per piece comes to $635.18 in postage alone, before printing
          and design. Recheck the rate and route counts before mailing.
        </p>
        <h3>Can my competitor be on the same card?</h3>
        <p>
          The planning rule is one advertiser per industry per card, subject
          to category review. Expressing interest does not reserve an industry
          place.
        </p>
        <h3>Does the card cover all of Salinas?</h3>
        <p>
          No. The current pilot is planned for about 2,443 North Salinas homes.
          Elsewhere in the county, businesses can <Link href="/plan">express
          shared-card interest</Link> or request a separate <Link href="/quote?service=eddm">
          dedicated EDDM quote</Link> on their own routes.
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

import Link from "next/link";
import PublicSiteShell from "@/components/PublicSiteShell";

const title = "Postcard Advertising in Salinas: How the Community Card Works | CaliforniaMailer";
const description = "See how Salinas shared postcard planning works. The North Salinas pilot lists $199 per advertiser, with final routes, scope and total cost confirmed in writing.";
const articleUrl = "/blog/postcard-advertising-in-salinas";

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

// Checklist: 1 keyword congruent (slug, title, H1 all "Postcard Advertising in Salinas"), 2 real author + dates,
// 3 answer first, 4 definition, 5 methodology, 6 best-for / not-for framing, 7 quantitative HTML comparison table,
// 8 original evidence (worked 2,443-home cost example from same-day verified inputs), 9 how to choose,
// 10 objection handled in body, 12 FAQ H2/H3, 13 internal links, 14 three intent-matched CTAs.
// Dropped: 11 proof section omitted, no customer results exist to cite truthfully.
// Proof sources: USPS EDDM page (usps.com/business/every-door-direct-mail.htm, read live 2026-11-30) and the
// CaliforniaMailer homepage offer read live 2026-11-30. Record: task-queue source verification 2026-11-30.

export default function PostcardAdvertisingSalinas() {
  return (
    <PublicSiteShell>
      <div className="cm-article">
      <section className="cm-section">
        <p className="cm-eyebrow">ADVERTISER GUIDE</p>
        <h1>Postcard Advertising in Salinas: How the Community Card Works</h1>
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
        <h2>What postcard advertising in Salinas is, and what it is not</h2>
        <p>
          Postcard advertising is direct mail: a printed card delivered by the
          postal service to homes in a chosen area, with no mailing list to
          buy and no envelope to open. The Community Card is the shared
          version: a 6 × 11 postcard with up to 16 advertiser slots, planned
          for about 2,443 North Salinas homes.
        </p>
        <p>
          It is not a solo mailing or digital advertising. A shared card gives
          each advertiser a portion of the card, not a full card of their own.
          The audience is based on the routes confirmed for the mailing.
        </p>
      </section>

      <section className="cm-section">
        <h2>How the numbers in this article were checked</h2>
        <ul>
          <li>
            <strong>Postage rate:</strong> USPS lists EDDM Retail at $0.26 per
            piece for Marketing Mail flats up to 3.3 oz, read on the official
            USPS EDDM page on November 30, 2026.
          </li>
          <li>
            <strong>Planned household count and listed price:</strong> the{" "}
            <Link href="/coop-board">North Salinas pilot</Link> lists $199 per
            advertiser and about 2,443 planned homes. Final routes, scope and
            total cost must be confirmed in writing.
          </li>
          <li>
            <strong>Do-it-yourself postage math:</strong> 2,443 homes times
            $0.26 equals $635.18. That is postage only. Printing, design, and
            drop-off work are extra on a solo mailing.
          </li>
        </ul>
        <h2>Community Card vs doing EDDM yourself</h2>
        <table>
          <thead>
            <tr>
              <th>Option</th>
              <th>Illustrative cost for about 2,443 North Salinas homes</th>
              <th>What you handle</th>
              <th>Exclusivity</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Community Card slot (shared 6 × 11 card, up to 16 advertiser slots)</td>
              <td>$199 listed per advertiser for the North Salinas pilot; final scope and total confirmed in writing.</td>
              <td>Your ad copy and offer; design, print, and mailing are handled for the card</td>
              <td>One advertiser per industry per card, subject to category review</td>
            </tr>
            <tr>
              <td>DIY EDDM Retail (your own card, solo)</td>
              <td>$635.18 illustrative postage alone at $0.26 per piece, plus printing and design</td>
              <td>Everything: design, print, route selection, bundling, and post office drop-off (200 to 5,000 pieces per day per ZIP)</td>
              <td>Your business is the only one on your card</td>
            </tr>
          </tbody>
        </table>
        <p>
          Best for the Community Card: a Salinas business that serves North
          Salinas households and wants mail in homes without running a print
          job. Not for: a business that needs its own full card, a different
          neighborhood than the current routes, or delivery dates it controls
          itself. For those needs, compare a dedicated mailing on your own routes.
        </p>
      </section>

      <section className="cm-section cm-tinted">
        <h2>But EDDM is only 26 cents, so why share a card?</h2>
        <p>
          At $0.26 per piece, an illustrative 2,443-address solo mailing comes
          to $635.18 in postage alone, before design and printing. The
          Community Card lets multiple advertisers share one card, with up to
          16 advertiser slots. In exchange for sharing the card, each advertiser
          has less space and control than they would in a solo mailing.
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
            if you need the whole card for an offer, menu or service list, or
            you need your own routes.
          </li>
          <li>
            <strong>Choose neither yet</strong> if you cannot honor the offer
            you would print. A postcard that brings calls you cannot answer is
            money spent for nothing.
          </li>
        </ul>
        <p>
          More detail lives on our <Link href="/services">services page</Link>, and
          the <Link href="/areas/salinas">Salinas area page</Link> covers the local
          routes we serve.
        </p>
      </section>

      <section className="cm-section">
        <h2>Frequently asked questions</h2>
        <h3>How much does postcard advertising in Salinas cost?</h3>
        <p>
          The North Salinas pilot lists $199 per advertiser for one slot on a
          shared 6 × 11 postcard planned for about 2,443 homes. Final routes,
          scope and total cost must be confirmed in writing. Planning takes no
          payment and does not reserve a slot.
          For comparison, a DIY EDDM Retail example for 2,443 addresses at
          $0.26 per piece comes to $635.18 in postage alone, before printing
          and design. Recheck the rate and route counts before mailing.
        </p>
        <h3>Can my competitor be on the same Community Card?</h3>
        <p>
          The planning rule is one advertiser per industry per card, subject
          to category review. Expressing interest does not reserve an industry
          place.
        </p>
        <h3>How many homes are planned for the Salinas Community Card?</h3>
        <p>
          The current North Salinas card is planned for about 2,443 homes.
          Final routes and scope must be confirmed in writing. A separate
          larger 9 × 12 concept has planning figures of about 5,000 to 10,000
          homes and $499 to $799 per advertiser, not checkout prices.
        </p>
        <h3>What do I need to provide to express interest?</h3>
        <p>
          The shared planner asks for your name, business, email, target area
          and a one-line offer. Phone is optional. Planning takes no payment
          and does not reserve a slot. For a confirmed card, you approve the
          proof before it prints.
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

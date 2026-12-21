import type { Metadata } from 'next';
import PublicSiteShell from '@/components/PublicSiteShell';

export const metadata: Metadata = {
  alternates: { canonical: '/disclosure' },
  title: 'Advertising Disclosure | CaliforniaMailer',
  description: 'How paid placements on CaliforniaMailer postcards work, and what a placement does and does not mean.',
};

export default function DisclosurePage() {
  return (
    <PublicSiteShell>
      <article className="cm-section cm-reading">
        <p className="cm-eyebrow">HOW PAID PLACEMENTS WORK</p>
        <h1>Advertising Disclosure</h1>
        <p className="cm-updated">Last updated December 1, 2026</p>

        <h2>Placements are paid advertising</h2>
        <p>
          Businesses that appear on a CaliforniaMailer shared postcard pay a placement fee for
          their space on the card. Dedicated single-business mailings are also paid advertising,
          quoted per campaign. Nothing on a mailed card is editorial content, and no business
          appears on a card without paying for the placement.
        </p>

        <h2>Not an endorsement</h2>
        <p>
          A paid placement is not an endorsement, review, or guarantee. CaliforniaMailer does
          not certify an advertiser&apos;s licensing, quality, or reliability. Check a business
          before hiring it, including its license status where a license applies, and get the
          scope and price of any work in writing.
        </p>

        <h2>Offers belong to the advertiser</h2>
        <p>
          Prices, coupons, and offers printed on a card are set by the advertiser, who is
          responsible for honoring them. Offers can carry the advertiser&apos;s own terms and
          expiration dates. If an advertiser will not honor a printed offer, contact the
          advertiser first; you can also tell us at hello@californiamailer.com.
        </p>

        <h2>How the cards are delivered</h2>
        <p>
          Shared cards are delivered by USPS Every Door Direct Mail to carrier routes in the
          target area. Delivery is by route, not by named recipient: CaliforniaMailer does not
          buy or sell a list of individual residents for the shared card.
        </p>

        <h2>Questions</h2>
        <p>
          Questions about a placement or this disclosure: email hello@californiamailer.com.
        </p>
      </article>
    </PublicSiteShell>
  );
}

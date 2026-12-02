import type { Metadata } from 'next';
import Link from 'next/link';
import PublicSiteShell from '@/components/PublicSiteShell';

export const metadata: Metadata = {
  alternates: { canonical: '/disclosure' },
  title: 'Advertising Disclosure | CaliforniaMailer',
  description: 'How paid placements on CaliforniaMailer postcards work, and what a placement does and does not mean.',
};

export default function DisclosurePage() {
  return (
    <PublicSiteShell><div className="min-h-screen bg-gray-50 py-16">
      <article className="mx-auto max-w-3xl rounded-2xl bg-white p-8 shadow-sm sm:p-12">
        <Link href="/" className="text-sm font-medium text-blue-700">← CaliforniaMailer</Link>
        <h1 className="mt-6 text-4xl font-bold text-gray-950">Advertising Disclosure</h1>
        <p className="mt-2 text-sm text-gray-500">Last updated December 1, 2026</p>

        <div className="mt-10 space-y-8 leading-7 text-gray-700">
          <section>
            <h2 className="text-xl font-bold text-gray-950">Placements are paid advertising</h2>
            <p className="mt-2">
              Businesses that appear on a CaliforniaMailer shared postcard pay a placement fee for
              their space on the card. Dedicated single-business mailings are also paid advertising,
              quoted per campaign. Nothing on a mailed card is editorial content, and no business
              appears on a card without paying for the placement.
            </p>
          </section>
          <section>
            <h2 className="text-xl font-bold text-gray-950">Not an endorsement</h2>
            <p className="mt-2">
              A paid placement is not an endorsement, review, or guarantee. CaliforniaMailer does
              not certify an advertiser&apos;s licensing, quality, or reliability. Check a business
              before hiring it, including its license status where a license applies, and get the
              scope and price of any work in writing.
            </p>
          </section>
          <section>
            <h2 className="text-xl font-bold text-gray-950">Offers belong to the advertiser</h2>
            <p className="mt-2">
              Prices, coupons, and offers printed on a card are set by the advertiser, who is
              responsible for honoring them. Offers can carry the advertiser&apos;s own terms and
              expiration dates. If an advertiser will not honor a printed offer, contact the
              advertiser first; you can also tell us at hello@californiamailer.com.
            </p>
          </section>
          <section>
            <h2 className="text-xl font-bold text-gray-950">How the cards are delivered</h2>
            <p className="mt-2">
              Shared cards are delivered by USPS Every Door Direct Mail to carrier routes in the
              target area. Delivery is by route, not by named recipient: CaliforniaMailer does not
              buy or sell a list of individual residents for the shared card.
            </p>
          </section>
          <section>
            <h2 className="text-xl font-bold text-gray-950">Questions</h2>
            <p className="mt-2">
              Questions about a placement or this disclosure: email hello@californiamailer.com.
            </p>
          </section>
        </div>
      </article>
    </div></PublicSiteShell>
  );
}

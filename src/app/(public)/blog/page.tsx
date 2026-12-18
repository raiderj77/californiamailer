import Link from "next/link";
import PublicSiteShell from "@/components/PublicSiteShell";

export const metadata = {
  title: "Advertiser Guides | CaliforniaMailer",
  description:
    "Plain-language guides to postcard advertising and direct mail for Monterey County businesses and dedicated mailers across California.",
  alternates: { canonical: "/blog" },
};

export default function BlogIndex() {
  return (
    <PublicSiteShell>
      <section className="cm-section">
        <p className="cm-eyebrow">ADVERTISER GUIDES</p>
        <h1>Guides for local advertisers</h1>
        <p className="cm-lead">
          How to plan a dedicated mailing across California, measure local postcard response, and compare shared and solo mailings.
        </p>
        <article>
          <h2>
            <Link href="/blog/eddm-quote-checklist-california">
              What to send for an Every Door Direct Mail quote in California
            </Link>
          </h2>
          <p>A statewide checklist for comparing dedicated mailing quotes.</p>
        </article>
        <article>
          <h2>
            <Link href="/blog/track-postcard-advertising-monterey-county">
              How Monterey County businesses can track postcard advertising
            </Link>
          </h2>
          <p>Set a measurable offer and track responses through completed sales.</p>
        </article>
        <article>
          <h2>
            <Link href="/blog/postcard-advertising-in-salinas">
              Postcard Advertising in Salinas: How the Community Card Works
            </Link>
          </h2>
          <p>
            The $199 Community Card slot, the 2,443 North Salinas homes it
            reaches, and the honest math against doing EDDM yourself.
            Published November 30, 2026.
          </p>
        </article>
        <article>
          <h2>
            <Link href="/blog/advertising-in-north-salinas">
              Advertising in North Salinas: How to Reach About 2,443 Homes
            </Link>
          </h2>
          <p>
            The Phase 1 geography itself: who the roughly 2,443 North
            Salinas homes are right for, what a $199 Community Card slot
            covers, and when a different route plan is the honest call.
            Published December 1, 2026.
          </p>
        </article>
        <article>
          <h2>
            <Link href="/blog/advertising-in-marina">
              Advertising in Marina: How Marina Businesses Reach Nearby Shoppers
            </Link>
          </h2>
          <p>
            The honest guide for Marina businesses: the current $199
            Community Card mails to about 2,443 North Salinas homes, not
            Marina homes, and a dedicated EDDM plan is the route for mail
            delivered in Marina itself. Published December 1, 2026.
          </p>
        </article>
        <article>
          <h2>
            <Link href="/blog/advertising-in-seaside">
              Advertising in Seaside: How Seaside Businesses Reach Nearby Shoppers
            </Link>
          </h2>
          <p>
            The honest guide for Seaside businesses: the current $199
            Community Card mails to about 2,443 North Salinas homes, not
            Seaside homes, and a dedicated EDDM plan is the route for mail
            delivered in Seaside itself. Published December 1, 2026.
          </p>
        </article>
        <article>
          <h2>
            <Link href="/blog/advertising-in-monterey">
              Advertising in Monterey: How Monterey Businesses Reach Nearby Shoppers
            </Link>
          </h2>
          <p>
            The honest guide for Monterey businesses: the current $199
            Community Card mails to about 2,443 North Salinas homes, not
            Monterey homes, and a dedicated EDDM plan is the route for mail
            delivered in Monterey itself. Published December 1, 2026.
          </p>
        </article>
        <article>
          <h2>
            <Link href="/blog/eddm-vs-community-card-monterey-county">
              EDDM vs the Community Card for Monterey County Businesses
            </Link>
          </h2>
          <p>
            The honest side-by-side: $635.18 in EDDM postage alone for about
            2,443 homes versus the $199 shared Community Card slot, and when
            each one is the right call. Published November 30, 2026.
          </p>
        </article>
      </section>
    </PublicSiteShell>
  );
}

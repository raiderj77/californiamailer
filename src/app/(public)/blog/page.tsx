import Link from "next/link";
import PublicSiteShell from "@/components/PublicSiteShell";
import { CAMPAIGN_PLANNER_URL } from "@/lib/campaignPlanner";

export const metadata = {
  title: "Advertiser Guides | CaliforniaMailer",
  description:
    "Plain-language guides to postcard advertising and direct mail for Monterey County businesses and dedicated mailers across California.",
  alternates: { canonical: "/blog" },
};

const guides = [
  {
    href: "/blog/eddm-quote-checklist-california",
    meta: "STATEWIDE CHECKLIST",
    title: "What to send for an Every Door Direct Mail quote in California",
    blurb: "A statewide checklist for comparing dedicated mailing quotes.",
  },
  {
    href: "/blog/track-postcard-advertising-monterey-county",
    meta: "MEASUREMENT",
    title: "How Monterey County businesses can track postcard advertising",
    blurb: "Set a measurable offer and track responses through completed sales.",
  },
  {
    href: "/blog/postcard-advertising-in-salinas",
    meta: "CITY GUIDE · NOVEMBER 30, 2026",
    title: "Postcard Advertising in Salinas: How the Community Card Works",
    blurb:
      "The $199 Community Card slot, the planned reach of about 2,443 North Salinas homes, and how the cost compares with doing EDDM yourself.",
  },
  {
    href: "/blog/advertising-in-north-salinas",
    meta: "CITY GUIDE · DECEMBER 1, 2026",
    title: "Advertising in North Salinas: How to Reach About 2,443 Homes",
    blurb:
      "The Phase 1 geography itself: who the roughly 2,443 North Salinas homes are right for, what a $199 Community Card slot covers, and when a different route plan is the honest call.",
  },
  {
    href: "/blog/advertising-in-marina",
    meta: "CITY GUIDE · DECEMBER 1, 2026",
    title: "Advertising in Marina: How Marina Businesses Reach Nearby Shoppers",
    blurb:
      "The honest guide for Marina businesses: shared postcard planning is open to all of Monterey County for interest only, so Marina businesses can register interest in countywide shared-card planning. The current $199 Community Card is planned for about 2,443 North Salinas homes, not Marina homes, and a dedicated EDDM plan is the route for mail delivered in Marina itself.",
  },
  {
    href: "/blog/advertising-in-seaside",
    meta: "CITY GUIDE · DECEMBER 1, 2026",
    title: "Advertising in Seaside: How Seaside Businesses Reach Nearby Shoppers",
    blurb:
      "The honest guide for Seaside businesses: shared postcard planning is open to all of Monterey County for interest only, so Seaside businesses can register interest in countywide shared-card planning. The current $199 Community Card is planned for about 2,443 North Salinas homes, not Seaside homes, and a dedicated EDDM plan is the route for mail delivered in Seaside itself.",
  },
  {
    href: "/blog/advertising-in-monterey",
    meta: "CITY GUIDE · DECEMBER 1, 2026",
    title: "Advertising in Monterey: How Monterey Businesses Reach Nearby Shoppers",
    blurb:
      "The honest guide for Monterey businesses: shared postcard planning is open to all of Monterey County for interest only, so Monterey businesses can register interest in countywide shared-card planning. The current $199 Community Card is planned for about 2,443 North Salinas homes, not Monterey homes, and a dedicated EDDM plan is the route for mail delivered in Monterey itself.",
  },
  {
    href: "/blog/eddm-vs-community-card-monterey-county",
    meta: "COMPARISON · NOVEMBER 30, 2026",
    title: "EDDM vs the Community Card for Monterey County Businesses",
    blurb:
      "Compare an example EDDM postage estimate for about 2,443 homes with the $199 shared Community Card slot.",
  },
];

export default function BlogIndex() {
  return (
    <PublicSiteShell>
      <section className="cm-section">
        <p className="cm-eyebrow">ADVERTISER GUIDES</p>
        <h1>Guides for local advertisers</h1>
        <p className="cm-lead">
          How to plan a dedicated mailing across California, measure local postcard response, and compare shared and solo mailings.
        </p>
        <div className="cm-grid cm-guide-grid">
          {guides.map((guide) => (
            <article className="cm-panel cm-guide-card" key={guide.href}>
              <p className="cm-guide-meta">{guide.meta}</p>
              <h2>
                <Link href={guide.href}>{guide.title}</Link>
              </h2>
              <p>{guide.blurb}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="cm-final">
        <p className="cm-eyebrow">YOUR BUSINESS. YOUR NEIGHBORHOOD.</p>
        <h2>Start with the plan that fits your routes.</h2>
        <div className="cm-actions" style={{ justifyContent: "center" }}>
          <a className="cm-button" href={CAMPAIGN_PLANNER_URL}>Plan a shared postcard</a>
          <a className="cm-text-link" href="/quote?service=eddm">Get a dedicated mail quote</a>
        </div>
        <p className="cm-fine cm-final-note">No payment or reservation.</p>
      </section>
    </PublicSiteShell>
  );
}

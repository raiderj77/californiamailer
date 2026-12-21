import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PublicSiteShell from "@/components/PublicSiteShell";

const title = "What to send for an Every Door Direct Mail quote in California";
const description = "Request a dedicated EDDM quote with the information that affects the price: target area, household count, artwork, printing, postage, and preparation.";
const canonical = "/blog/eddm-quote-checklist-california";

export const metadata: Metadata = {
  title: `${title} | CaliforniaMailer`,
  description,
  alternates: { canonical },
  openGraph: { title, description, type: "article", url: canonical, images: [{ url: "/blog-media/eddm-quote-checklist.png", width: 1200, height: 630, alt: "Five details to gather before requesting a dedicated postcard mailing quote." }] },
  twitter: { card: "summary_large_image", title, description, images: ["/blog-media/eddm-quote-checklist.png"] },
};

export default function CaliforniaEddmQuoteChecklist() {
  return (
    <PublicSiteShell>
      <div className="cm-article">
      <article className="cm-section">
        <p className="cm-eyebrow">STATEWIDE ADVERTISER GUIDE</p>
        <h1>{title}</h1>
        <p>By CaliforniaMailer</p>
        <p className="cm-lead">If you&apos;re planning a dedicated mailing anywhere in California, don&apos;t compare the headline prices yet. One quote can include printing and preparation while another lists postage alone. Send each provider the same brief and ask them to break out the work. That makes it easier to compare the total and spot what you&apos;ll still have to do yourself.</p>
        <Image src="/blog-media/eddm-quote-checklist.png" alt="Five details to gather before requesting a dedicated postcard mailing quote." width={1200} height={630} className="cm-article-img" />
        <h2>Start with the area you actually serve</h2>
        <p>Give the city or ZIP codes you want to cover and add any areas you cannot service. If you&apos;re a contractor, flag where travel or appointment availability changes. If you&apos;re a storefront, use a realistic travel radius rather than saying “all of town.”</p>
        <p>USPS Every Door Direct Mail, or EDDM, uses selected carrier routes. For a business serving several California cities, list the target areas separately and ask for a breakout by city rather than treating the state as one mailing. A ZIP code is a starting point, not a promise to mail to every home in it or a way to pick individual households. Use the <a href="https://eddm.usps.com/eddm/select-routes.htm">USPS EDDM tool</a> to see route options; ask the provider to confirm the proposed routes and updated counts in writing.</p>
        <h2>Give vendors these five items</h2>
        <ol>
          <li><strong>Area and audience.</strong> Name the city or ZIPs, any boundaries, and whether residential coverage is the focus.</li>
          <li><strong>A starting quantity or budget.</strong> Give an approximate number of homes or a spending range. Ask what changes when you add or remove a route.</li>
          <li><strong>Artwork status.</strong> Say whether you have print-ready files, need changes, or need design from scratch. Ask how many proof revisions the quote includes.</li>
          <li><strong>Mail piece and fulfillment.</strong> Ask the provider to list size and stock, printing, postage, preparation, and entry with USPS as separate lines. If one line isn&apos;t included, ask who handles it.</li>
          <li><strong>Timing and approvals.</strong> Give an in-market window rather than assuming a delivery date. Ask for the artwork deadline, approval process, and terms if the schedule or route changes.</li>
        </ol>
        <p>USPS offers both EDDM Retail and entry through a Business Mail Entry Unit. The method can affect piece eligibility, costs, and preparation. Ask which method the quote assumes rather than assuming a posted postage rate applies to your project. <a href="https://www.usps.com/business/every-door-direct-mail.htm">See USPS mailing options and eligibility</a>.</p>
        <h2>Copy this sample brief</h2>
        <blockquote>I&apos;d like a dedicated postcard for my business only. Please propose routes in my service area and show the current estimated household count. Start near 2,500 homes if the routes fit. I have a logo and offer but need a layout and proof. Please separate design, printing, postage, preparation, and any other fees. Tell me which mailing method you&apos;re quoting, what you need from me, and what happens if the route count changes.</blockquote>
        <p>The 2,500 homes here are an example for gathering comparable quotes, not a minimum or a route count for a particular city.</p>
        <h2>Compare total costs and who does the work</h2>
        <p>Keep quotes side by side. Read the exclusions before comparing cost per household, and double-check that you&apos;re dividing by the proposed delivery count, not the print quantity. A quote with extra printed pieces or a different route list isn&apos;t an apples-to-apples comparison. Ask what evidence of postal acceptance you&apos;ll receive after the mailing; that does not guarantee responses, sales, or a delivery date.</p>
        <p>
          <Link className="cm-button" href="/quote?service=eddm">Request a dedicated California mailing quote</Link>
        </p>
        <p>Dedicated campaigns are quoted separately. A request is not an order or payment, and shared-card prices do not apply.</p>
        <p><Link href="/blog">Back to the advertiser guides</Link></p>
      </article>
      </div>
    </PublicSiteShell>
  );
}

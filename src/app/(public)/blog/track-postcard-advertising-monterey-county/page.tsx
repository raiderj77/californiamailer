import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PublicSiteShell from "@/components/PublicSiteShell";

const title = "How Monterey County businesses can track postcard advertising";
const description = "Give your Monterey County postcard one clear offer, track calls and redemptions, and see how many new jobs it takes to cover the ad.";
const canonical = "/blog/track-postcard-advertising-monterey-county";

export const metadata: Metadata = {
  title: `${title} | CaliforniaMailer`,
  description,
  alternates: { canonical },
  openGraph: { title, description, type: "article", url: canonical, images: [{ url: "/blog-media/postcard-response.png", width: 1200, height: 630, alt: "Four steps for tracking a postcard, from the card to a completed sale." }] },
  twitter: { card: "summary_large_image", title, description, images: ["/blog-media/postcard-response.png"] },
};

export default function MontereyCountyPostcardTracking() {
  return (
    <PublicSiteShell>
      <div className="cm-article">
      <article className="cm-section">
        <p className="cm-eyebrow">MONTEREY COUNTY ADVERTISER GUIDE</p>
        <h1>{title}</h1>
        <p>By CaliforniaMailer</p>
        <p className="cm-lead">A postcard can look great and still leave you guessing whether it brought in any business. If you run a salon, repair shop, or other local service business in Monterey County, solve the tracking problem before you approve the artwork. Decide what you want people to do, how you&apos;ll recognize a response, and how many new customers would make the mailing worthwhile.</p>
        <Image src="/blog-media/postcard-response.png" alt="Four steps for tracking a postcard, from the card to a completed sale." width={1200} height={630} className="cm-article-img" />
        <h2>Give the card one job</h2>
        <p>“See everything we offer” makes the reader figure out why to respond. Start with one service or special that makes sense for someone who lives nearby. A barber might invite new customers to book a first haircut. An auto shop might ask drivers to call about a service it can actually fit into its schedule. Those are examples, not offers currently running.</p>
        <p>Choose the area where the offer makes sense before you choose the card. A Seaside storefront might want nearby households that can easily stop in. A service business covering Marina and Monterey might plan separate route groups so it can tell which area responds. These are planning examples, not routes currently available.</p>
        <p>Give people one action in large type. If you use a QR code, print a short web address or phone number next to it. Someone should still be able to act if they don&apos;t want to scan.</p>
        <figure className="cm-print-proof my-6">
          <Image src="/images/co-op-postcard-hero.webp" width={1260} height={945} sizes="(max-width: 760px) 90vw, 720px" alt="California Mailer Monterey County co-op postcard mockup with fictional local ads and two example openings." />
          <figcaption>This planned 9 × 12 mockup illustrates how a shared card gives each business its own space. Its ads and openings are fictional. The current $199 North Salinas offer is a separate 6 × 11 postcard.</figcaption>
        </figure>
        <h2>Put the same short code on the card and at the front desk</h2>
        <p>Use a campaign code you don&apos;t print on anything else, such as <strong>MAILCARD</strong>. Tell whoever answers the phone or handles checkout what it means. Have them ask, “How did you hear about us?” before prompting for the code. Keep a simple record of the date, source, inquiry type, and booking or sale outcome. You don&apos;t need a customer&apos;s name in the campaign tally.</p>
        <p>If you use a QR code, point it to a page that makes the same offer as the card. Test it from the actual proof on two phones. A scan or a page visit is not a booking. Keep inquiries, bookings, and completed purchases on separate lines so you can see where people dropped off.</p>
        <h2>Know your break-even number</h2>
        <p>Divide the campaign cost by the amount you keep from one additional sale after the direct cost of delivering it. Round up to the next whole customer.</p>
        <p>Suppose your postcard placement costs <strong>$199</strong> and each additional completed sale contributes <strong>$100</strong> after its direct costs. Two incremental sales would cover the placement. If exactly <strong>25%</strong> of qualified inquiries become completed sales in this example, that means eight qualified inquiries. These are hypothetical inputs, not a CaliforniaMailer quote or a forecast. Include any additional campaign costs, and use your contribution after the discount if you offer one.</p>
        <div className="overflow-x-auto">
          <table>
            <caption>What to count after mailing</caption>
            <thead><tr><th scope="col">What you count</th><th scope="col">What it tells you</th></tr></thead>
            <tbody>
              <tr><th scope="row">Responses you can tie to the card</th><td>How often a reader took the next step</td></tr>
              <tr><th scope="row">Bookings from those responses</th><td>Whether you turned interest into appointments</td></tr>
              <tr><th scope="row">Completed sales and contribution</th><td>Whether those appointments covered the spend</td></tr>
            </tbody>
          </table>
        </div>
        <h2>Keep the first test small enough to learn from</h2>
        <p>Write down how long you&apos;ll track replies and what result would make you repeat the offer. Check in at the end of that window and keep counting later responses separately. If people responded but didn&apos;t book, fix the handoff before paying to reach more homes. If few responded, review the offer, the target area, and how easy the card was to act on before changing everything at once.</p>
        <p>
          <Link className="cm-button" href="/quote?service=eddm">Request a quote for your Monterey County routes</Link>
        </p>
        <p>Planning a shared card anywhere in Monterey County? <Link href="/plan">Start a shared-card plan</Link>. North Salinas is the first card forming, at $199 per advertiser; every other area is interest only, with no route, date, price, or reservation promised until confirmed in writing. Starting a plan does not reserve a spot or take payment.</p>
        <p>For delivery outside the current shared-card area, request a dedicated mailing quote. Tell us where you want the card to go and what you want readers to do. Routes, sizes, pricing, and mailing dates vary. A quote request is not an order or a reservation.</p>
        <p><Link href="/blog">Back to the advertiser guides</Link></p>
      </article>
      </div>
    </PublicSiteShell>
  );
}

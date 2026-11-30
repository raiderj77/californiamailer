import Link from "next/link";
import PublicSiteShell from "@/components/PublicSiteShell";

export const metadata = {
  title: "Advertiser Guides | CaliforniaMailer",
  description:
    "Plain-language guides to postcard advertising and direct mail for Monterey County businesses, from CaliforniaMailer.",
  alternates: { canonical: "/blog" },
};

export default function BlogIndex() {
  return (
    <PublicSiteShell>
      <section className="cm-section">
        <p className="cm-eyebrow">ADVERTISER GUIDES</p>
        <h1>Guides for local advertisers</h1>
        <p className="cm-lead">
          How shared postcard advertising works, what it costs, and how it
          compares with mailing on your own, checked against the source
          prices.
        </p>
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
      </section>
    </PublicSiteShell>
  );
}

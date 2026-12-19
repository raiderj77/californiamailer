import Link from "next/link";
import { CAMPAIGN_PLANNER_URL } from "@/lib/campaignPlanner";
export default function PublicSiteShell({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="cm-site">
      <a href="#main-content" className="cm-skip">
        Skip to content
      </a>
      <header className="cm-header">
        <Link className="cm-brand" href="/">
          California<span>Mailer</span>
          <small>LOCAL BUSINESS. LOCAL MAILBOXES.</small>
        </Link>
        <nav aria-label="Main navigation">
          <Link href="/coop-board">Co-op postcards</Link>
          <Link href="/services">Services</Link>
          <Link href="/#how-it-works">How it works</Link>
          <a className="cm-button" href={CAMPAIGN_PLANNER_URL}>Plan a shared postcard</a>
        </nav>
      </header>
      <main id="main-content">{children}</main>
      <footer className="cm-footer">
        <div>
          <Link className="cm-brand" href="/">
            CaliforniaMailer
          </Link>
          <p>
            Local co-op postcards for Monterey County. Dedicated single-business EDDM quoted throughout California.
          </p>
        </div>
        <nav aria-label="Footer navigation">
          <Link href="/services">Services</Link>
          <Link href="/quote">Contact & quotes</Link>
          <Link href="/blog">Mailing guides</Link>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Website terms</Link>
          <Link href="/disclosure">Disclosure</Link>
          <Link href="/cookies">Cookies</Link>
        </nav>
        <p className="cm-fine">
          Every Door Direct Mail® and USPS® are trademarks of the United
          States Postal Service. CaliforniaMailer is an independent business and
          is not the Postal Service. © {new Date().getFullYear()}{" "}
          CaliforniaMailer.
        </p>
      </footer>
    </div>
  );
}

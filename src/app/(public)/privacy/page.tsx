import type { Metadata } from 'next';
import PublicSiteShell from '@/components/PublicSiteShell';

export const metadata: Metadata = {
  alternates: { canonical: '/privacy' },
  title: 'Privacy Policy | CaliforniaMailer',
  description: 'How CaliforniaMailer handles quote requests, account data, and payments.',
};

export default function PrivacyPage() {
  return (
    <PublicSiteShell>
      <article className="cm-section cm-reading">
        <p className="cm-eyebrow">HOW YOUR INFORMATION IS HANDLED</p>
        <h1>Privacy Policy</h1>
        <p className="cm-updated">Last updated December 20, 2026</p>

        <h2>Quote requests</h2>
        <p>
          The quote form collects the name, business name, email address, optional phone number,
          requested service, target area, quantity, and message you choose to provide. CaliforniaMailer
          uses those details to review and respond to the request. Do not submit payment-card numbers,
          account passwords, or other sensitive information in the message field.
        </p>

        <h2>Service providers</h2>
        <p>
          When you submit the quote form, the site sends the details by email through Migadu to
          hello@californiamailer.com, with your email address set as the reply-to, so we can review
          and respond. Account and operational records may be stored in Firebase for authenticated
          business workflows. Those providers process data under their own terms and privacy notices.
        </p>

        <h2>Payments</h2>
        <p>
          Public online checkout is currently disabled. A verified written quote must precede any
          payment request. If Stripe payment processing is enabled later, this notice and the checkout
          disclosure will be updated before collecting payment information.
        </p>

        <h2>Analytics and cookies</h2>
        <p>
          This site does not load web analytics. Google Analytics is currently disabled, and the
          public site does not set analytics or advertising cookies. If optional tracking is ever
          enabled, this page will be updated first and an appropriate notice and consent control will be added where required.
        </p>

        <h2>Questions and requests</h2>
        <p>
          To ask about information submitted through the site or request deletion where applicable,
          email hello@californiamailer.com. Some records may need to be retained for security, accounting,
          dispute, or legal obligations.
        </p>
      </article>
    </PublicSiteShell>
  );
}

import type { Metadata } from 'next';
import Link from 'next/link';
import PublicSiteShell from '@/components/PublicSiteShell';

export const metadata: Metadata = {
  alternates: { canonical: '/cookies' },
  title: 'Cookie Policy | CaliforniaMailer',
  description: 'What cookies CaliforniaMailer uses on its public site and account areas, and how to control them.',
};

export default function CookiesPage() {
  return (
    <PublicSiteShell>
      <article className="cm-section cm-reading">
        <p className="cm-eyebrow">WHAT THIS SITE STORES</p>
        <h1>Cookie Policy</h1>
        <p className="cm-updated">Last updated December 20, 2026</p>

        <h2>The short version</h2>
        <p>
          This site does not load web analytics, and the public CaliforniaMailer site does not
          set analytics or advertising cookies. If optional tracking is ever enabled, an
          appropriate notice and consent control will be added first where required, and this
          page will be updated.
        </p>

        <h2>Essential cookies</h2>
        <p>
          Our hosting provider processes technical request information to deliver and secure
          the site, which can involve essential cookies or similar storage. If you sign in to
          an account area, our authentication provider (Firebase) uses cookies or similar
          storage that is required to keep you signed in and to protect the account. These are not optional;
          the account area cannot work without them.
        </p>

        <h2>Quote requests</h2>
        <p>
          Quote requests sent through the site are not handled through cookies; they are
          handled as described in the{' '}
          <Link href="/privacy">Privacy Policy</Link>.
        </p>

        <h2>Controlling cookies</h2>
        <p>
          Every modern browser lets you block or delete cookies in its settings. Blocking
          essential cookies can break sign-in and some site functions. Deleting cookies does
          not delete a quote request you already submitted; email hello@californiamailer.com
          about submitted information instead.
        </p>

        <h2>Questions</h2>
        <p>
          Questions about cookies or privacy: email hello@californiamailer.com.
        </p>
      </article>
    </PublicSiteShell>
  );
}

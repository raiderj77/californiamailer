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
    <PublicSiteShell><div className="min-h-screen bg-gray-50 py-16">
      <article className="mx-auto max-w-3xl rounded-2xl bg-white p-8 shadow-sm sm:p-12">
        <Link href="/" className="text-sm font-medium text-blue-700">← CaliforniaMailer</Link>
        <h1 className="mt-6 text-4xl font-bold text-gray-950">Cookie Policy</h1>
        <p className="mt-2 text-sm text-gray-500">Last updated December 1, 2026</p>

        <div className="mt-10 space-y-8 leading-7 text-gray-700">
          <section>
            <h2 className="text-xl font-bold text-gray-950">The short version</h2>
            <p className="mt-2">
              The public CaliforniaMailer site does not intentionally load optional advertising or
              analytics cookies. Google Analytics is currently disabled. If optional tracking is
              ever enabled, an appropriate notice and consent control will be added first where
              required, and this page will be updated.
            </p>
          </section>
          <section>
            <h2 className="text-xl font-bold text-gray-950">Essential cookies</h2>
            <p className="mt-2">
              Our hosting provider processes technical request information to deliver and secure
              the site, which can involve essential cookies or similar storage. If you sign in to
              an account area, our authentication provider (Firebase) uses cookies that are
              required to keep you signed in and to protect the account. These are not optional;
              the account area cannot work without them.
            </p>
          </section>
          <section>
            <h2 className="text-xl font-bold text-gray-950">No sale of cookie data</h2>
            <p className="mt-2">
              CaliforniaMailer does not sell information collected through cookies, and quote
              requests sent through the site are handled as described in the{' '}
              <Link href="/privacy" className="font-medium text-blue-700">Privacy Policy</Link>.
            </p>
          </section>
          <section>
            <h2 className="text-xl font-bold text-gray-950">Controlling cookies</h2>
            <p className="mt-2">
              Every modern browser lets you block or delete cookies in its settings. Blocking
              essential cookies can break sign-in and some site functions. Deleting cookies does
              not delete a quote request you already submitted; email hello@californiamailer.com
              about submitted information instead.
            </p>
          </section>
          <section>
            <h2 className="text-xl font-bold text-gray-950">Questions</h2>
            <p className="mt-2">
              Questions about cookies or privacy: email hello@californiamailer.com.
            </p>
          </section>
        </div>
      </article>
    </div></PublicSiteShell>
  );
}

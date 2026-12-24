import { PageHeader } from '../components/PageHeader';
import { useSEO } from '../hooks/useSEO';

export function CookiePolicyPage() {
  useSEO({
    title: 'Cookie Policy',
    description: 'Draft Cookie Policy for WeJAG Technologies.',
    path: '/cookie-policy',
  });

  return (
    <>
      <PageHeader
        badge="Legal"
        title="Cookie Policy"
        description="Draft explanation of browser storage and cookies used on the WeJAG Technologies website."
        breadcrumb="Cookie Policy"
      />
      <section className="section-padding bg-white">
        <div className="container-page mx-auto max-w-3xl space-y-6 text-sm leading-relaxed text-[#64748B]">
          <div className="rounded-xl border border-[#F5A623]/40 bg-[#F5A623]/10 p-4 text-xs text-[#1A1E24]">
            <strong>Draft Notice:</strong> Update this policy if analytics, advertising, or third-party
            tracking cookies are added in future releases.
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#1A1E24]">1. Essential Browser Storage</h2>
            <p className="mt-2">
              This website uses lightweight browser session storage (such as{' '}
              <code className="rounded bg-[#F8F9FA] px-1.5 py-0.5 font-mono text-xs text-[#1B3B52]">
                sessionStorage
              </code>
              ) to remember whether the homepage entrance transition has already played during your
              current browser session.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#1A1E24]">2. Third-Party Cookies</h2>
            <p className="mt-2">
              We do not currently embed advertising trackers. Standard hosting infrastructure may
              process essential technical request headers for security and delivery.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#1A1E24]">3. Managing Browser Storage</h2>
            <p className="mt-2">
              You can clear or restrict cookies and browser storage at any time through your browser
              settings.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

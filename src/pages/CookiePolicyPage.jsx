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
        <div className="container-page mx-auto max-w-3xl space-y-6 text-sm leading-relaxed text-[#53758A]">
          <div className="rounded-xl border border-[#FFA51F]/40 bg-[#FFF6E8] p-4 text-xs text-[#111820]">
            <strong>Draft Notice:</strong> Update this policy if analytics, advertising, or third-party
            tracking cookies are added in future releases.
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#163A50]">1. Essential Browser Storage</h2>
            <p className="mt-2">
              This website uses lightweight browser session storage (such as{' '}
              <code className="rounded bg-[#EAF1F5] px-1.5 py-0.5 font-mono text-xs text-[#163A50]">
                sessionStorage
              </code>
              ) to remember whether you have already viewed the brand intro video during your
              current browser session so it does not replay on every page navigation.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#163A50]">2. Third-Party Cookies</h2>
            <p className="mt-2">
              We do not currently embed advertising trackers. Standard hosting infrastructure may
              process essential technical request headers for security and delivery.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#163A50]">3. Managing Browser Storage</h2>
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

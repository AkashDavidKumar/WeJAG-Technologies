import { PageHeader } from '../components/PageHeader';
import { useSEO } from '../hooks/useSEO';

export function TermsPage() {
  useSEO({
    title: 'Terms & Conditions',
    description: 'Draft Terms and Conditions for using the WeJAG Technologies website.',
    path: '/terms-and-conditions',
  });

  return (
    <>
      <PageHeader
        badge="Legal"
        title="Terms & Conditions"
        description="Draft terms governing access to and use of the WeJAG Technologies website."
        breadcrumb="Terms & Conditions"
      />
      <section className="section-padding bg-white">
        <div className="container-page mx-auto max-w-3xl space-y-6 text-sm leading-relaxed text-[#53758A]">
          <div className="rounded-xl border border-[#FFA51F]/40 bg-[#FFF6E8] p-4 text-xs text-[#111820]">
            <strong>Draft Notice:</strong> Confirm governing law, jurisdiction, and registered
            company details with legal counsel before publication.
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#163A50]">1. Website Use</h2>
            <p className="mt-2">
              By accessing https://wejag.com, you agree to use this website lawfully and not attempt
              to disrupt its availability, security, or contact services.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#163A50]">2. Intellectual Property</h2>
            <p className="mt-2">
              All WeJAG Technologies branding, logos, text, and original visual assets on this
              website remain the property of WeJAG Technologies unless otherwise stated.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#163A50]">3. Project Engagements</h2>
            <p className="mt-2">
              Information on this website is for general informational purposes. Any software,
              design, or IT engagement is governed by a separate written agreement between WeJAG
              Technologies and the client.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#163A50]">4. Governing Law</h2>
            <p className="mt-2">
              [Insert applicable governing law and jurisdiction prior to publication.]
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

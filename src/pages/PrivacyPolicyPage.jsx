import { PageHeader } from '../components/PageHeader';
import { useSEO } from '../hooks/useSEO';

export function PrivacyPolicyPage() {
  useSEO({
    title: 'Privacy Policy',
    description: 'Draft Privacy Policy for WeJAG Technologies.',
    path: '/privacy-policy',
  });

  return (
    <>
      <PageHeader
        badge="Legal"
        title="Privacy Policy"
        description="Draft privacy policy outlining how WeJAG Technologies handles enquiry information submitted through this website."
        breadcrumb="Privacy Policy"
      />
      <section className="section-padding bg-white">
        <div className="container-page mx-auto max-w-3xl space-y-6 text-sm leading-relaxed text-[#64748B]">
          <div className="rounded-xl border border-[#F5A623]/40 bg-[#F5A623]/10 p-4 text-xs text-[#1A1E24]">
            <strong>Draft Notice:</strong> Insert official registered business address, jurisdiction,
            and data protection contact details before final legal publication.
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#1A1E24]">1. Information We Collect</h2>
            <p className="mt-2">
              When you submit an enquiry via our Contact page, we collect the details you provide:
              your full name, email address, optional phone number, optional company name, selected
              service, subject, and message.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#1A1E24]">2. How We Use Information</h2>
            <p className="mt-2">
              Submitted contact information is transmitted via email solely to review and respond to
              your business enquiry and to send an acknowledgement confirmation to your email
              address.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#1A1E24]">3. Data Storage &amp; Sharing</h2>
            <p className="mt-2">
              This website does not store your contact form submissions in a public or persistent
              website database. We do not sell or rent personal contact details to third parties.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#1A1E24]">4. Contact &amp; Updates</h2>
            <p className="mt-2">
              For privacy-related questions, please reach out through our Contact page. [Confirm
              official legal entity name and registered address prior to publication.]
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

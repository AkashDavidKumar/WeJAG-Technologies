import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';
import { useSEO } from '../hooks/useSEO';

const PRODUCT_TEMPLATE = {
  id: 'product-template-1',
  name: '[Product Name]',
  category: '[Product Category]',
  status: 'Planned',
  description:
    '[Add a clear, concise description of your software product and the problem it solves.]',
  features: [
    '[Key Feature 1]',
    '[Key Feature 2]',
    '[Key Feature 3]',
  ],
};

export function ProductsPage() {
  useSEO({
    title: 'Products',
    description: 'Software products by WeJAG Technologies.',
    path: '/products',
  });

  return (
    <>
      <PageHeader
        badge="Software Products"
        title="Software Products Built for Growing Organizations."
        description="Explore our software product lineup. Replace the template card below with your product details."
        breadcrumb="Products"
      />

      <section className="section-padding bg-white">
        <div className="container-page">
          <Reveal className="mx-auto max-w-md">
            <article className="card-surface flex flex-col">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                  {PRODUCT_TEMPLATE.category}
                </span>
                <span className="rounded-full bg-[#F8F9FA] px-3 py-1 text-[11px] font-semibold text-[#1B3B52]">
                  {PRODUCT_TEMPLATE.status}
                </span>
              </div>

              <h2 className="mt-3 text-xl font-bold text-[#1A1E24]">{PRODUCT_TEMPLATE.name}</h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#64748B]">
                {PRODUCT_TEMPLATE.description}
              </p>

              <div className="mt-5 flex-1 border-t border-[#1B3B52]/10 pt-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#1A1E24]">
                  Key Features
                </p>
                <ul className="mt-2.5 space-y-2 text-xs text-[#64748B]">
                  {PRODUCT_TEMPLATE.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <CheckCircle2
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F5A623]"
                        aria-hidden="true"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6">
                <Link
                  to="/contact?mode=detailed"
                  className="btn-secondary w-full justify-center py-2.5 text-xs"
                >
                  Enquire Now
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          </Reveal>
        </div>
      </section>
    </>
  );
}

import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Briefcase,
  Building2,
  CheckCircle2,
  GraduationCap,
  HeartPulse,
  Rocket,
  ShoppingBag,
  UtensilsCrossed,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { RevealItem, RevealStagger } from '../components/Reveal';
import { INDUSTRIES } from '../data/siteData';
import { useSEO } from '../hooks/useSEO';

const IND_ICONS = {
  GraduationCap,
  HeartPulse,
  ShoppingBag,
  UtensilsCrossed,
  Building2,
  Briefcase,
  Rocket,
};

export function IndustriesPage() {
  useSEO({
    title: 'Industries',
    description:
      'Discover how WeJAG Technologies supports Education, Healthcare, Retail & E-commerce, Hospitality, Real Estate, Corporate & Enterprises, and Startups.',
    path: '/industries',
  });

  return (
    <>
      <PageHeader
        badge="Industries We Serve"
        title="Digital Solutions Shaped Around Your Industry."
        description="Every sector has distinct workflows, compliance expectations, and customer journeys. We tailor technology to fit how your industry operates."
        breadcrumb="Industries"
      />

      <section className="section-padding bg-white">
        <div className="container-page">
          <RevealStagger className="grid gap-8 md:grid-cols-2">
            {INDUSTRIES.map((industry) => {
              const Icon = IND_ICONS[industry.iconName] || Building2;
              return (
                <RevealItem key={industry.id}>
                  <article
                    id={industry.id}
                    className="card-surface scroll-mt-24 flex h-full flex-col"
                  >
                    <div className="flex items-center gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#1B3B52] text-[#F5A623]">
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </div>
                      <h2 className="text-2xl font-bold text-[#1A1E24]">{industry.name}</h2>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-[#64748B]">
                      {industry.summary}
                    </p>

                    <div className="mt-5 flex-1 rounded-xl bg-[#F8F9FA] p-4">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-[#1A1E24]">
                        How Technology Helps
                      </h3>
                      <ul className="mt-2.5 space-y-2 text-sm text-[#64748B]">
                        {industry.solutions.map((sol) => (
                          <li key={sol} className="flex items-start gap-2">
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#F5A623]"
                              aria-hidden="true"
                            />
                            <span>{sol}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6">
                      <Link
                        to={`/contact?service=${encodeURIComponent(`Industry Solution: ${industry.name}`)}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B3B52] hover:text-[#F5A623]"
                      >
                        Discuss {industry.name} Solutions
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                </RevealItem>
              );
            })}
          </RevealStagger>
        </div>
      </section>
    </>
  );
}

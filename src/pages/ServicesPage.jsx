import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BrainCircuit,
  CheckCircle2,
  Code2,
  Globe,
  Layers,
  Network,
  Smartphone,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';
import { SERVICES } from '../data/siteData';
import { useSEO } from '../hooks/useSEO';

const SERVICE_ICONS = {
  Globe,
  Code2,
  Smartphone,
  BrainCircuit,
  Layers,
  Network,
};

export function ServicesPage() {
  useSEO({
    title: 'Services',
    description:
      'Explore WeJAG Technologies services: Web Design & Development, Software Development, Mobile App Development, AI & Intelligent Automation, SaaS & Product Development, and Network Engineering & IT Solutions.',
    path: '/services',
  });

  return (
    <>
      <PageHeader
        badge="Our Services"
        title="End-to-End Technology Services Built for Real Business Growth."
        description="From custom web platforms and mobile applications to AI automation and network infrastructure, every service is engineered for clarity, reliability, and scale."
        breadcrumb="Services"
      />

      <section className="section-padding bg-white">
        <div className="container-page space-y-12">
          {SERVICES.map((service, index) => {
            const Icon = SERVICE_ICONS[service.iconName] || Globe;
            const isAlt = index % 2 === 1;

            return (
              <Reveal key={service.id}>
                <article
                  id={service.id}
                  className={`scroll-mt-24 rounded-3xl border border-[#1B3B52]/10 p-6 sm:p-10 ${
                    isAlt ? 'bg-[#F8F9FA]' : 'bg-white shadow-card'
                  }`}
                >
                  <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                    <div className="max-w-2xl">
                      <div className="flex items-center gap-3">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#1B3B52] text-[#F5A623]">
                          <Icon className="h-6 w-6" aria-hidden="true" />
                        </div>
                        <span className="font-mono text-xs font-semibold text-[#64748B]">
                          0{index + 1} / SERVICE
                        </span>
                      </div>
                      <h2 className="mt-4 text-2xl font-bold text-[#1A1E24] sm:text-3xl">
                        {service.title}
                      </h2>
                      <p className="mt-3 text-base leading-relaxed text-[#64748B]">
                        {service.overview}
                      </p>
                    </div>

                    <Link
                      to={`/contact?service=${encodeURIComponent(service.title)}`}
                      className="btn-primary shrink-0 self-start"
                    >
                      Discuss {service.title}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>

                  <div className="mt-8 grid gap-6 md:grid-cols-3">
                    <div className="rounded-2xl border border-[#1B3B52]/10 bg-white p-5">
                      <h3 className="text-sm font-bold uppercase tracking-wider text-[#1A1E24]">
                        Business Problems It Solves
                      </h3>
                      <ul className="mt-3 space-y-2.5 text-sm text-[#64748B]">
                        {service.problemsSolved.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <span
                              aria-hidden="true"
                              className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F5A623]"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-2xl border border-[#1B3B52]/10 bg-white p-5">
                      <h3 className="text-sm font-bold uppercase tracking-wider text-[#1A1E24]">
                        What We Deliver
                      </h3>
                      <ul className="mt-3 space-y-2.5 text-sm text-[#64748B]">
                        {service.deliverables.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#F5A623]"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-2xl border border-[#1B3B52]/10 bg-white p-5">
                      <h3 className="text-sm font-bold uppercase tracking-wider text-[#1A1E24]">
                        Key Benefits
                      </h3>
                      <ul className="mt-3 space-y-2 text-sm text-[#64748B]">
                        {service.benefits.map((b) => (
                          <li key={b} className="flex items-start gap-2">
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#1B3B52]"
                              aria-hidden="true"
                            />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>

                      <h4 className="mt-5 text-xs font-bold uppercase tracking-wider text-[#64748B]">
                        Technologies &amp; Capabilities
                      </h4>
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {service.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md bg-[#F8F9FA] px-2.5 py-1 font-mono text-xs text-[#1B3B52]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>
    </>
  );
}

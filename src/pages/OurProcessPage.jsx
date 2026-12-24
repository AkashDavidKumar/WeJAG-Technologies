import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { Reveal, RevealItem, RevealStagger } from '../components/Reveal';
import { PROCESS_STEPS } from '../data/siteData';
import { useSEO } from '../hooks/useSEO';

export function OurProcessPage() {
  useSEO({
    title: 'Our Process',
    description:
      'Discover how WeJAG Technologies delivers projects across seven structured stages: Discover, Plan, Design, Develop, Test, Launch, and Support.',
    path: '/our-process',
  });

  return (
    <>
      <PageHeader
        badge="Our Process"
        title="A Clear, Structured Journey From Idea to Launch."
        description="Every successful digital product relies on clarity at each stage. Our seven-step workflow keeps quality, communication, and timelines aligned."
        breadcrumb="Our Process"
      />

      <section className="section-padding bg-white">
        <div className="container-page">
          <div className="relative mx-auto max-w-4xl">
            <div
              aria-hidden="true"
              className="absolute bottom-4 left-6 top-4 hidden w-0.5 bg-[#1B3B52]/15 sm:block"
            />

            <RevealStagger staggerDelay={0.1} className="space-y-6">
              {PROCESS_STEPS.map((step) => (
                <RevealItem key={step.number}>
                  <article className="relative flex flex-col gap-4 rounded-2xl border border-[#1B3B52]/10 bg-white p-6 shadow-card sm:ml-14 sm:p-8">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#1B3B52] font-mono text-sm font-bold text-[#F5A623] shadow-sm sm:absolute sm:-left-[3.65rem] sm:top-7">
                      {step.number}
                    </div>
                    <div>
                      <h2 className="text-xl font-bold text-[#1A1E24] sm:text-2xl">
                        {step.number} – {step.title}
                      </h2>
                      <p className="mt-1 text-sm font-semibold text-[#F5A623]">{step.shortDesc}</p>
                      <p className="mt-3 text-sm leading-relaxed text-[#64748B]">{step.details}</p>
                    </div>
                  </article>
                </RevealItem>
              ))}
            </RevealStagger>
          </div>

          <Reveal className="mt-14 text-center">
            <Link to="/contact?mode=detailed" className="btn-primary">
              Start Step 01 — Discover With Us
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}

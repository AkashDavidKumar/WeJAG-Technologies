import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { PROCESS_STEPS } from '../data/siteData';
import { useSEO } from '../hooks/useSEO';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export function OurProcessPage() {
  const timelineRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  useSEO({
    title: 'Our Process',
    description:
      'Discover how WeJAG Technologies delivers projects across seven structured stages: Discover, Plan, Design, Develop, Test, Launch, and Support.',
    path: '/our-process',
  });

  useEffect(() => {
    if (prefersReducedMotion || !timelineRef.current) return undefined;
    const ctx = gsap.context(() => {
      gsap.from('.process-card', {
        y: 28,
        opacity: 0,
        duration: 0.65,
        stagger: 0.12,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: timelineRef.current,
          start: 'top 80%',
          once: true,
        },
      });
    }, timelineRef);
    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <>
      <PageHeader
        badge="Our Process"
        title="A Clear, Structured Journey From Idea to Launch."
        description="Every successful digital product relies on clarity at each stage. Our seven-step workflow keeps quality, communication, and timelines aligned."
        breadcrumb="Our Process"
      />

      <section ref={timelineRef} className="section-padding bg-white">
        <div className="container-page">
          <div className="relative mx-auto max-w-4xl">
            <div
              aria-hidden="true"
              className="absolute bottom-4 left-6 top-4 hidden w-0.5 bg-[#163A50]/15 sm:block"
            />

            <div className="space-y-6">
              {PROCESS_STEPS.map((step) => (
                <article
                  key={step.number}
                  className="process-card relative flex flex-col gap-4 rounded-2xl border border-[#163A50]/10 bg-white p-6 shadow-card sm:ml-14 sm:p-8"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#163A50] font-mono text-sm font-bold text-[#FFA51F] shadow-sm sm:absolute sm:-left-[3.65rem] sm:top-7">
                    {step.number}
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-[#163A50] sm:text-2xl">
                      {step.number} – {step.title}
                    </h2>
                    <p className="mt-1 text-sm font-semibold text-[#FFA51F]">{step.shortDesc}</p>
                    <p className="mt-3 text-sm leading-relaxed text-[#53758A]">{step.details}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="mt-14 text-center">
            <Link to="/contact" className="btn-primary">
              Start Step 01 — Discover With Us
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

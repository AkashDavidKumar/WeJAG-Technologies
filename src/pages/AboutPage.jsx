import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Eye, HeartHandshake, Lightbulb, ShieldCheck, Target } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { FoundersSection } from '../components/FoundersSection';
import { useSEO } from '../hooks/useSEO';

const CORE_VALUES = [
  {
    title: 'Engineering Integrity',
    description: 'Clean, maintainable code and honest technical recommendations.',
    icon: ShieldCheck,
  },
  {
    title: 'Practical Innovation',
    description: 'Modern technology applied to solve real operational challenges.',
    icon: Lightbulb,
  },
  {
    title: 'Client Partnership',
    description: 'Transparent communication from initial discovery through ongoing support.',
    icon: HeartHandshake,
  },
  {
    title: 'Continuous Growth',
    description: 'Steady iteration, learning, and improvement in every build.',
    icon: Compass,
  },
];

export function AboutPage() {
  useSEO({
    title: 'About Us',
    description:
      'Learn about WeJAG Technologies—our story, vision, mission, core values, culture, and interactive 3D engineering leadership showcase.',
    path: '/about',
  });

  return (
    <>
      <PageHeader
        badge="About WeJAG Technologies"
        title="Turning Ideas Into Digital Reality."
        description="We are a technology solutions company dedicated to building modern websites, mobile apps, custom software, intelligent automation, and dependable IT systems."
        breadcrumb="About Us"
      />

      {/* Our Story & Who We Are */}
      <section className="section-padding bg-white">
        <div className="container-page grid gap-12 lg:grid-cols-2">
          <div>
            <span className="badge-pill">Our Story</span>
            <h2 className="mt-4 text-3xl font-bold text-[#163A50]">
              Why We Started WeJAG Technologies
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#53758A]">
              Many growing businesses face a common gap: off-the-shelf tools feel rigid, while
              complex enterprise vendors feel disconnected from day-to-day operational needs.
              WeJAG Technologies was started to bridge that gap with approachable, high-craft
              engineering.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#53758A]">
              Guided by our tagline—<strong className="text-[#163A50]">BUILD. INNOVATE. GROW.</strong>
              —we help organizations modernize their digital presence, automate repetitive
              workflows, and build software products designed for real growth.
            </p>
          </div>

          <div className="rounded-2xl border border-[#163A50]/10 bg-[#EAF1F5]/50 p-8">
            <span className="badge-pill bg-white">Who We Are</span>
            <h3 className="mt-4 text-2xl font-bold text-[#163A50]">
              A Multidisciplinary Technology Team
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#53758A]">
              We bring together web and mobile engineering, custom software architecture, AI
              automation workflows, and network &amp; server engineering under one roof.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl bg-white p-4 shadow-sm">
                <Eye className="h-5 w-5 text-[#FFA51F]" aria-hidden="true" />
                <h4 className="mt-2 font-bold text-[#163A50]">Our Vision</h4>
                <p className="mt-1 text-xs leading-relaxed text-[#53758A]">
                  To be a trusted technology partner helping businesses turn ambitious ideas into
                  dependable, future-ready digital systems.
                </p>
              </div>
              <div className="rounded-xl bg-white p-4 shadow-sm">
                <Target className="h-5 w-5 text-[#FFA51F]" aria-hidden="true" />
                <h4 className="mt-2 font-bold text-[#163A50]">Our Mission</h4>
                <p className="mt-1 text-xs leading-relaxed text-[#53758A]">
                  Deliver clean, scalable, and user-focused websites, software, automation, and IT
                  solutions that create measurable value.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values & Culture */}
      <section className="section-padding bg-[#EAF1F5]/45">
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center">
            <span className="badge-pill">Our Core Values &amp; Culture</span>
            <h2 className="mt-4 text-3xl font-bold text-[#163A50]">
              Principles That Guide Every Build
            </h2>
            <p className="mt-3 text-base text-[#53758A]">
              Our culture values curiosity, ownership, clear documentation, and respectful
              collaboration with every client.
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CORE_VALUES.map((val) => {
              const Icon = val.icon;
              return (
                <div key={val.title} className="card-surface">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#163A50] text-[#FFA51F]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-[#163A50]">{val.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#53758A]">{val.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive 3D Founders / Leadership Showcase */}
      <FoundersSection />

      {/* CTA */}
      <section className="bg-[#163A50] py-14 text-white">
        <div className="container-page flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-2xl font-bold sm:text-3xl">Ready to Collaborate?</h2>
            <p className="mt-2 text-sm text-[#EAF1F5]/80">
              Tell us about your project or business challenge.
            </p>
          </div>
          <Link to="/contact?mode=detailed" className="btn-primary">
            Let&apos;s Talk
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}

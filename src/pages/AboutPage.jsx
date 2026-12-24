import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Eye, HeartHandshake, Lightbulb, ShieldCheck, Target } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { FoundersSection } from '../components/FoundersSection';
import { Reveal, RevealItem, RevealStagger } from '../components/Reveal';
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
      'Learn about WeJAG Technologies—our story, vision, mission, core values, culture, and leadership.',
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
          <Reveal>
            <span className="badge-pill">Our Story</span>
            <h2 className="mt-4 text-3xl font-bold text-[#1A1E24]">
              Why We Started WeJAG Technologies
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#64748B]">
              Many growing businesses face a common gap: off-the-shelf tools feel rigid, while
              complex enterprise vendors feel disconnected from day-to-day operational needs.
              WeJAG Technologies was started to bridge that gap with approachable, high-craft
              engineering.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#64748B]">
              Guided by our philosophy—<strong className="text-[#1B3B52]">BUILD. LEARN. GROW.</strong>
              —we help organizations modernize their digital presence, automate repetitive
              workflows, and build software products designed for real growth.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="rounded-2xl border border-[#1B3B52]/10 bg-[#F8F9FA] p-8">
            <span className="badge-pill bg-white">Who We Are</span>
            <h3 className="mt-4 text-2xl font-bold text-[#1A1E24]">
              A Multidisciplinary Technology Team
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#64748B]">
              We bring together web and mobile engineering, custom software architecture, AI
              automation workflows, and network &amp; server engineering under one roof.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl bg-white p-4 shadow-sm">
                <Eye className="h-5 w-5 text-[#F5A623]" aria-hidden="true" />
                <h4 className="mt-2 font-bold text-[#1A1E24]">Our Vision</h4>
                <p className="mt-1 text-xs leading-relaxed text-[#64748B]">
                  To be a trusted technology partner helping businesses turn ambitious ideas into
                  dependable, future-ready digital systems.
                </p>
              </div>
              <div className="rounded-xl bg-white p-4 shadow-sm">
                <Target className="h-5 w-5 text-[#F5A623]" aria-hidden="true" />
                <h4 className="mt-2 font-bold text-[#1A1E24]">Our Mission</h4>
                <p className="mt-1 text-xs leading-relaxed text-[#64748B]">
                  Deliver clean, scalable, and user-focused websites, software, automation, and IT
                  solutions that create measurable value.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Core Values & Culture */}
      <section className="section-padding bg-[#F8F9FA]">
        <div className="container-page">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="badge-pill bg-white">Our Core Values &amp; Culture</span>
            <h2 className="mt-4 text-3xl font-bold text-[#1A1E24]">
              Principles That Guide Every Build
            </h2>
            <p className="mt-3 text-base text-[#64748B]">
              Our culture values curiosity, ownership, clear documentation, and respectful
              collaboration with every client.
            </p>
          </Reveal>

          <RevealStagger className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CORE_VALUES.map((val) => {
              const Icon = val.icon;
              return (
                <RevealItem key={val.title} className="card-surface">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#1B3B52] text-[#F5A623]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-[#1A1E24]">{val.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#64748B]">{val.description}</p>
                </RevealItem>
              );
            })}
          </RevealStagger>
        </div>
      </section>

      {/* Founders Section */}
      <FoundersSection />

      {/* CTA */}
      <section className="bg-gradient-to-r from-[#1B3B52] to-[#112737] py-14 text-white">
        <Reveal className="container-page flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-2xl font-bold sm:text-3xl">Ready to Collaborate?</h2>
            <p className="mt-2 text-sm text-[#CBD5E1]">
              Tell us about your project or business challenge.
            </p>
          </div>
          <Link to="/contact?mode=detailed" className="btn-primary">
            Get Started
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Reveal>
      </section>
    </>
  );
}

import React, { Suspense, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import {
  ArrowRight,
  BrainCircuit,
  Building2,
  Code2,
  Cpu,
  Globe,
  GraduationCap,
  HeartPulse,
  Layers,
  Network,
  RefreshCw,
  Rocket,
  ShoppingBag,
  Smartphone,
  Sparkles,
  TrendingUp,
  Users,
  UtensilsCrossed,
  Wrench,
  Briefcase,
} from 'lucide-react';
import {
  COMPANY,
  INDUSTRIES,
  PROCESS_STEPS,
  PRODUCTS,
  PROJECTS_PLACEHOLDERS,
  SERVICES,
  WHY_CHOOSE_WEJAG,
} from '../data/siteData';
import { FAQSection } from '../components/FAQSection';
import { useSEO } from '../hooks/useSEO';
import { useReducedMotion } from '../hooks/useReducedMotion';

const HeroScene3D = React.lazy(() => import('../components/HeroScene3D'));

const ICON_MAP = {
  Globe,
  Code2,
  Smartphone,
  BrainCircuit,
  Layers,
  Network,
  GraduationCap,
  HeartPulse,
  ShoppingBag,
  UtensilsCrossed,
  Building2,
  Briefcase,
  Rocket,
  Sparkles,
  Users,
  Cpu,
  TrendingUp,
  Wrench,
  RefreshCw,
};

export function HomePage() {
  const heroRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  useSEO({
    title: 'Turning Ideas Into Digital Reality',
    description:
      'WeJAG Technologies builds modern websites, mobile applications, custom software, intelligent automation, and IT solutions that help businesses grow.',
    path: '/',
  });

  useEffect(() => {
    if (prefersReducedMotion || !heroRef.current) return undefined;
    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 24,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform',
      });
    }, heroRef);
    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <>
      {/* Hero Section */}
      <section
        ref={heroRef}
        className="relative overflow-hidden bg-gradient-to-br from-[#163A50] via-[#123042] to-[#111820] py-20 text-white sm:py-28 lg:py-32"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-grid-dark bg-[size:44px_44px] opacity-60"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-10 h-80 w-80 rounded-full bg-[#FFA51F]/15 blur-3xl"
        />

        {/* Subtle Interactive 3D Background */}
        {!prefersReducedMotion && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/2 opacity-80 lg:block"
          >
            <Suspense fallback={null}>
              <HeroScene3D />
            </Suspense>
          </div>
        )}

        <div className="container-page relative z-10">
          <div className="max-w-3xl">
            <span className="hero-stagger inline-flex items-center gap-2 rounded-full border border-[#FFA51F]/35 bg-[#FFA51F]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#FFA51F]">
              {COMPANY.tagline}
            </span>

            <h1 className="hero-stagger mt-6 text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
              {COMPANY.heroHeading}
            </h1>

            <p className="hero-stagger mt-6 max-w-2xl text-base leading-relaxed text-[#EAF1F5]/85 sm:text-lg">
              {COMPANY.heroSubtext}
            </p>

            <div className="hero-stagger mt-9 flex flex-wrap items-center gap-4">
              <Link to="/contact?mode=detailed" className="btn-primary">
                Let&apos;s Talk
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link to="/services" className="btn-outline-light">
                Explore Our Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="section-padding bg-white" aria-labelledby="intro-heading">
        <div className="container-page grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="badge-pill">About WeJAG Technologies</span>
            <h2 id="intro-heading" className="mt-4 text-3xl font-bold text-[#163A50] sm:text-4xl">
              Technology That Moves Businesses Forward.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#53758A]">
              WeJAG Technologies is a technology solutions company focused on developing modern
              websites, mobile applications, custom software solutions, intelligent automation, and
              digital products that help businesses grow.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#53758A]">
              Our approach combines practical business understanding with clean software engineering
              and reliable infrastructure—so every solution is built for real-world usability,
              security, and long-term scale.
            </p>
            <div className="mt-7 flex flex-wrap gap-4">
              <Link to="/about" className="btn-secondary">
                Learn About Us
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5">
            {[
              { label: 'Core Focus', value: 'Custom Digital Solutions' },
              { label: 'Delivery Model', value: '7-Stage Structured Process' },
              { label: 'Architecture', value: 'Modern & Scalable Stack' },
              { label: 'Philosophy', value: 'BUILD. INNOVATE. GROW.' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-[#163A50]/10 bg-[#EAF1F5]/55 p-5"
              >
                <p className="text-xs font-semibold uppercase tracking-wider text-[#53758A]">
                  {stat.label}
                </p>
                <p className="mt-2 font-display text-base font-bold text-[#163A50]">{stat.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="section-padding bg-[#EAF1F5]/45" aria-labelledby="services-heading">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="badge-pill">What We Do</span>
              <h2 id="services-heading" className="mt-4 text-3xl font-bold text-[#163A50] sm:text-4xl">
                Our Core Services
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#163A50] hover:text-[#FFA51F]"
            >
              View All Services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => {
              const Icon = ICON_MAP[service.iconName] || Globe;
              return (
                <article key={service.id} className="card-surface group flex flex-col">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#163A50] text-[#FFA51F] transition-transform duration-300 group-hover:scale-105">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 text-xl font-bold text-[#163A50]">{service.title}</h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#53758A]">
                    {service.shortDesc}
                  </p>
                  <Link
                    to={`/services#${service.id}`}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#163A50] transition-colors group-hover:text-[#FFA51F]"
                  >
                    Learn More
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Products Overview */}
      <section className="section-padding bg-white" aria-labelledby="products-heading">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <span className="badge-pill">Software Product Direction</span>
              <h2 id="products-heading" className="mt-4 text-3xl font-bold text-[#163A50] sm:text-4xl">
                Industry-Ready Software Products
              </h2>
              <p className="mt-3 text-base text-[#53758A]">
                We are building a suite of modular management platforms tailored for organizations.
                Each product below reflects its current development status transparently.
              </p>
            </div>
            <Link
              to="/products"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#163A50] hover:text-[#FFA51F]"
            >
              Explore Product Roadmap
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PRODUCTS.slice(0, 6).map((product) => (
              <div
                key={product.id}
                className="flex flex-col justify-between rounded-2xl border border-[#163A50]/10 bg-[#EAF1F5]/30 p-6 transition-all hover:border-[#163A50]/25 hover:bg-white hover:shadow-card"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#53758A]">
                      {product.category}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                        product.status === 'In Development'
                          ? 'bg-[#FFA51F]/20 text-[#111820]'
                          : 'bg-[#163A50]/10 text-[#163A50]'
                      }`}
                    >
                      {product.status}
                    </span>
                  </div>
                  <h3 className="mt-3 text-lg font-bold text-[#163A50]">{product.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#53758A]">
                    {product.description}
                  </p>
                </div>
                <Link
                  to="/contact"
                  className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-[#163A50] hover:text-[#FFA51F]"
                >
                  Enquire About Roadmap
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="section-padding bg-[#163A50] text-white" aria-labelledby="industries-heading">
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center rounded-full border border-[#FFA51F]/35 bg-[#FFA51F]/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#FFA51F]">
              Industries We Serve
            </span>
            <h2 id="industries-heading" className="mt-4 text-3xl font-bold text-white sm:text-4xl">
              Tailored Technology Across Sectors
            </h2>
            <p className="mt-3 text-base text-[#EAF1F5]/80">
              Practical digital solutions designed around the operational realities of your industry.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {INDUSTRIES.map((ind) => {
              const Icon = ICON_MAP[ind.iconName] || Building2;
              return (
                <Link
                  key={ind.id}
                  to={`/industries#${ind.id}`}
                  className="group rounded-2xl border border-white/10 bg-white/5 p-5 transition-all hover:-translate-y-1 hover:border-[#FFA51F]/60 hover:bg-white/10"
                >
                  <Icon className="h-7 w-7 text-[#FFA51F]" aria-hidden="true" />
                  <h3 className="mt-4 text-lg font-bold text-white">{ind.name}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#EAF1F5]/75">{ind.summary}</p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose WeJAG */}
      <section className="section-padding bg-white" aria-labelledby="why-heading">
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center">
            <span className="badge-pill">Why Choose WeJAG</span>
            <h2 id="why-heading" className="mt-4 text-3xl font-bold text-[#163A50] sm:text-4xl">
              Built on Engineering Clarity &amp; Partnership
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_WEJAG.map((item) => {
              const Icon = ICON_MAP[item.iconName] || Sparkles;
              return (
                <div key={item.title} className="card-surface">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF1F5] text-[#163A50]">
                    <Icon className="h-5 w-5 text-[#FFA51F]" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-[#163A50]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#53758A]">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Process Preview */}
      <section className="section-padding bg-[#EAF1F5]/45" aria-labelledby="process-heading">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="badge-pill">How We Work</span>
              <h2 id="process-heading" className="mt-4 text-3xl font-bold text-[#163A50] sm:text-4xl">
                Our Development Journey
              </h2>
            </div>
            <Link
              to="/our-process"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#163A50] hover:text-[#FFA51F]"
            >
              Explore Full Process
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-7">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.number}
                className="rounded-2xl border border-[#163A50]/10 bg-white p-4 shadow-sm"
              >
                <span className="font-mono text-xs font-bold text-[#FFA51F]">{step.number}</span>
                <h3 className="mt-1.5 text-base font-bold text-[#163A50]">{step.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#53758A]">{step.shortDesc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects (Placeholders) */}
      <section className="section-padding bg-white" aria-labelledby="projects-heading">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="badge-pill">Portfolio</span>
              <h2 id="projects-heading" className="mt-4 text-3xl font-bold text-[#163A50] sm:text-4xl">
                Featured Projects
              </h2>
              <p className="mt-2 text-sm text-[#53758A]">
                Verified client case studies and screenshots will appear here as projects are
                published.
              </p>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#163A50] hover:text-[#FFA51F]"
            >
              View Projects Page
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {PROJECTS_PLACEHOLDERS.slice(0, 3).map((proj) => (
              <article key={proj.id} className="card-surface flex flex-col">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#53758A]">{proj.category}</span>
                  <span className="rounded-full bg-[#EAF1F5] px-2.5 py-0.5 text-[11px] font-semibold text-[#163A50]">
                    {proj.status}
                  </span>
                </div>
                <h3 className="mt-3 text-lg font-bold text-[#163A50]">{proj.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[#53758A]">
                  {proj.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {proj.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-[#EAF1F5] px-2 py-0.5 font-mono text-[11px] text-[#163A50]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <FAQSection />

      {/* Final CTA */}
      <section className="bg-gradient-to-r from-[#163A50] to-[#111820] py-16 text-white sm:py-20">
        <div className="container-page flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold text-white sm:text-4xl">
              Have an Idea? Let&apos;s Build It Together.
            </h2>
            <p className="mt-3 text-base text-[#EAF1F5]/80">
              Share your project goals with our team and let&apos;s plan a practical, scalable
              digital solution.
            </p>
          </div>
          <Link to="/contact?mode=detailed" className="btn-primary shrink-0">
            Let&apos;s Talk
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}

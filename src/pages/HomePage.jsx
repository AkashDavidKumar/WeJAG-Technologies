import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight,
  BrainCircuit,
  Briefcase,
  Building2,
  Code2,
  Cpu,
  Globe,
  GraduationCap,
  HeartPulse,
  Laptop,
  Layers,
  Network,
  RefreshCw,
  Rocket,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Sparkles,
  TrendingUp,
  Users,
  UtensilsCrossed,
  Wrench,
} from 'lucide-react';
import {
  INDUSTRIES,
  PROCESS_STEPS,
  PRODUCTS,
  PROJECTS_PLACEHOLDERS,
  SERVICES,
  WHY_CHOOSE_WEJAG,
} from '../data/siteData';
import { FAQSection } from '../components/FAQSection';
import { Reveal, RevealItem, RevealStagger } from '../components/Reveal';
import { useSEO } from '../hooks/useSEO';
import { useReducedMotion } from '../hooks/useReducedMotion';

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

const FEATURE_STRIP = [
  {
    id: 'development',
    title: 'Development',
    subtitle: 'Build Something Great',
    icon: Laptop,
  },
  {
    id: 'security',
    title: 'Security',
    subtitle: 'Stay Safe & Secure',
    icon: ShieldCheck,
  },
  {
    id: 'innovation',
    title: 'Innovation',
    subtitle: 'Level Up Together',
    icon: Rocket,
  },
];

export function HomePage({ heroReady = true }) {
  const heroRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  useSEO({
    title: 'WeJAG Technologies | Web Development, Mobile Apps & Digital Solutions',
    description:
      'WeJAG Technologies is an emerging technology company delivering innovative web development, mobile application development and digital solutions to help businesses grow through technology.',
    path: '/',
    exactTitle: true,
  });

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const bgParallaxY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const waveParallaxY = useTransform(scrollYProgress, [0, 1], ['0px', '-18px']);

  const heroChildTransition = (delay) =>
    prefersReducedMotion
      ? { duration: 0 }
      : { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] };

  return (
    <>
      {/* Exact Hero Section + Feature Strip sized to fit comfortably on screen */}
      <div className="flex flex-col lg:h-screen lg:max-h-[820px]">
        <section
          ref={heroRef}
          className="relative flex flex-1 flex-col justify-between overflow-hidden bg-[#1B3B52] pt-16 text-white min-h-[480px] lg:min-h-0"
        >
        {/* Full-bleed Workspace Background with Scale-down Entrance + Scroll Parallax */}
        <motion.div
          aria-hidden="true"
          style={prefersReducedMotion ? undefined : { y: bgParallaxY }}
          initial={prefersReducedMotion ? false : { scale: 1.06 }}
          animate={heroReady ? { scale: 1 } : { scale: 1.06 }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { duration: 0.9, ease: [0.22, 1, 0.36, 1] }
          }
          className="pointer-events-none absolute inset-0"
        >
          <img
            src="/assets/hero-workspace.jpg"
            alt=""
            className="h-full w-full object-cover object-right md:object-center"
          />
          {/* Left-to-right readability gradient */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(17, 39, 55, 0.85) 0%, rgba(17, 39, 55, 0.56) 46%, rgba(17, 39, 55, 0.2) 100%)',
            }}
          />
        </motion.div>

        {/* Left Content Column */}
        <div className="container-page relative z-10 flex flex-1 items-center py-6 sm:py-8 lg:py-6">
          <div className="max-w-xl">
            {/* Eyebrow with extending horizontal line */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={heroReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
              transition={heroChildTransition(0.05)}
              className="flex items-center gap-4"
            >
              <span className="shrink-0 text-xs font-semibold uppercase tracking-[0.26em] text-white/90 sm:text-sm">
                BUILD &nbsp;&bull;&nbsp; LEARN &nbsp;&bull;&nbsp; GROW
              </span>
              <span
                aria-hidden="true"
                className="h-px flex-1 max-w-[160px] bg-white/35"
              />
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
              animate={heroReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
              transition={heroChildTransition(0.15)}
              className="mt-4 font-display text-4xl font-bold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-6xl"
            >
              <span className="block">Turn Ideas</span>
              <span className="block">
                Into <span className="text-[#F5A623]">Reality</span>
              </span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              animate={heroReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={heroChildTransition(0.25)}
              className="mt-4 text-sm leading-relaxed text-[#CBD5E1] sm:text-base lg:text-lg"
            >
              Modern solutions for a smarter tomorrow.
              <br />
              Explore, innovate and achieve more with us.
            </motion.p>

            {/* Side-by-side Pill CTAs */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              animate={heroReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={heroChildTransition(0.35)}
              className="mt-6 flex flex-wrap items-center gap-4"
            >
              <Link to="/services" className="btn-primary">
                Explore More
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link to="/about" className="btn-outline-light">
                Learn About Us
              </Link>
            </motion.div>
          </div>
        </div>

        {/* 3-Layer Asymmetric SVG Wave */}
        <motion.div
          aria-hidden="true"
          style={prefersReducedMotion ? undefined : { y: waveParallaxY }}
          className="relative z-10 -mb-px w-full leading-none"
        >
          <svg
            viewBox="0 0 1440 130"
            preserveAspectRatio="none"
            className="block h-10 w-full sm:h-14 lg:h-16"
          >
            {/* Layer 1 (Back): Golden Amber Accent peeking left & right */}
            <path
              d="M0,45 C140,5 300,25 460,55 C680,95 920,40 1160,72 C1290,90 1380,68 1440,38 L1440,130 L0,130 Z"
              fill="#F5A623"
            />
            {/* Layer 2 (Middle): Dark Charcoal Wave */}
            <path
              d="M0,62 C180,35 340,70 540,78 C780,88 1020,25 1240,68 C1340,88 1400,82 1440,58 L1440,130 L0,130 Z"
              fill="#1A1E24"
            />
            {/* Layer 3 (Front): Off-White Surface merging into Feature Strip */}
            <path
              d="M0,108 C220,52 460,82 740,60 C1020,38 1230,84 1440,102 L1440,130 L0,130 Z"
              fill="#F8F9FA"
            />
          </svg>
        </motion.div>
      </section>

      {/* 3-Column Feature Strip */}
      <section className="border-b border-[#1B3B52]/10 bg-[#F8F9FA] py-4 sm:py-5">
        <div className="container-page">
          <RevealStagger
            staggerDelay={0.12}
            className="grid gap-6 md:grid-cols-3 md:gap-0 md:divide-x md:divide-[#1B3B52]/10"
          >
            {FEATURE_STRIP.map((feat) => {
              const Icon = feat.icon;
              return (
                <RevealItem
                  key={feat.id}
                  className="flex items-center justify-start gap-4 md:justify-center md:px-6"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#1B3B52]/15 bg-white text-[#1B3B52] shadow-sm">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="font-display text-base font-bold text-[#1A1E24] sm:text-lg">{feat.title}</h2>
                    <p className="text-xs text-[#64748B] sm:text-sm">{feat.subtitle}</p>
                  </div>
                </RevealItem>
              );
            })}
          </RevealStagger>
        </div>
      </section>
      </div>

      {/* Introduction Section */}
      <section className="section-padding bg-white" aria-labelledby="intro-heading">
        <div className="container-page grid items-center gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <span className="badge-pill">About WeJAG Technologies</span>
            <h2 id="intro-heading" className="mt-4 text-3xl font-bold text-[#1A1E24] sm:text-4xl">
              Technology That Moves Businesses Forward.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#64748B]">
              WeJAG Technologies is a technology solutions company focused on developing modern
              websites, mobile applications, custom software solutions, intelligent automation, and
              digital products that help businesses grow.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#64748B]">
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
          </Reveal>

          <RevealStagger className="grid gap-4 sm:grid-cols-2 lg:col-span-5">
            {[
              { label: 'Core Focus', value: 'Custom Digital Solutions' },
              { label: 'Delivery Model', value: '7-Stage Structured Process' },
              { label: 'Architecture', value: 'Modern & Scalable Stack' },
              { label: 'Philosophy', value: 'BUILD. LEARN. GROW.' },
            ].map((stat) => (
              <RevealItem
                key={stat.label}
                className="rounded-2xl border border-[#1B3B52]/10 bg-[#F8F9FA] p-5"
              >
                <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                  {stat.label}
                </p>
                <p className="mt-2 font-display text-base font-bold text-[#1B3B52]">{stat.value}</p>
              </RevealItem>
            ))}
          </RevealStagger>
        </div>
      </section>

      {/* Services Overview */}
      <section className="section-padding bg-[#F8F9FA]" aria-labelledby="services-heading">
        <div className="container-page">
          <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="badge-pill bg-white">What We Do</span>
              <h2 id="services-heading" className="mt-4 text-3xl font-bold text-[#1A1E24] sm:text-4xl">
                Our Core Services
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B3B52] hover:text-[#F5A623]"
            >
              View All Services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>

          <RevealStagger className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => {
              const Icon = ICON_MAP[service.iconName] || Globe;
              return (
                <RevealItem key={service.id}>
                  <article className="card-surface group flex h-full flex-col">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#1B3B52] text-[#F5A623] transition-transform duration-300 group-hover:scale-105">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 text-xl font-bold text-[#1A1E24]">{service.title}</h3>
                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#64748B]">
                      {service.shortDesc}
                    </p>
                    <Link
                      to={`/services#${service.id}`}
                      className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B3B52] transition-colors group-hover:text-[#F5A623]"
                    >
                      Learn More
                      <ArrowRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </article>
                </RevealItem>
              );
            })}
          </RevealStagger>
        </div>
      </section>

      {/* Products Overview */}
      <section className="section-padding bg-white" aria-labelledby="products-heading">
        <div className="container-page">
          <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <span className="badge-pill">Software Product Direction</span>
              <h2 id="products-heading" className="mt-4 text-3xl font-bold text-[#1A1E24] sm:text-4xl">
                Industry-Ready Software Products
              </h2>
              <p className="mt-3 text-base text-[#64748B]">
                We are building a suite of modular management platforms tailored for organizations.
                Each product below reflects its current development status transparently.
              </p>
            </div>
            <Link
              to="/products"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B3B52] hover:text-[#F5A623]"
            >
              Explore Product Roadmap
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>

          <RevealStagger className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PRODUCTS.slice(0, 6).map((product) => (
              <RevealItem
                key={product.id}
                className="flex flex-col justify-between rounded-2xl border border-[#1B3B52]/10 bg-[#F8F9FA] p-6 transition-all hover:border-[#1B3B52]/25 hover:bg-white hover:shadow-card"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                      {product.category}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                        product.status === 'In Development'
                          ? 'bg-[#F5A623]/20 text-[#1A1E24]'
                          : 'bg-[#1B3B52]/10 text-[#1B3B52]'
                      }`}
                    >
                      {product.status}
                    </span>
                  </div>
                  <h3 className="mt-3 text-lg font-bold text-[#1A1E24]">{product.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                    {product.description}
                  </p>
                </div>
                <Link
                  to="/contact?mode=detailed"
                  className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-[#1B3B52] hover:text-[#F5A623]"
                >
                  Enquire About Roadmap
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </RevealItem>
            ))}
          </RevealStagger>
        </div>
      </section>

      {/* Industries */}
      <section className="section-padding bg-[#1B3B52] text-white" aria-labelledby="industries-heading">
        <div className="container-page">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center rounded-full border border-[#F5A623]/35 bg-[#F5A623]/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#F5A623]">
              Industries We Serve
            </span>
            <h2 id="industries-heading" className="mt-4 text-3xl font-bold text-white sm:text-4xl">
              Tailored Technology Across Sectors
            </h2>
            <p className="mt-3 text-base text-[#CBD5E1]">
              Practical digital solutions designed around the operational realities of your industry.
            </p>
          </Reveal>

          <RevealStagger className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {INDUSTRIES.map((ind) => {
              const Icon = ICON_MAP[ind.iconName] || Building2;
              return (
                <RevealItem key={ind.id}>
                  <Link
                    to={`/industries#${ind.id}`}
                    className="group block h-full rounded-2xl border border-white/10 bg-[#112737]/60 p-5 transition-all hover:-translate-y-1 hover:border-[#F5A623]/60 hover:bg-[#112737]"
                  >
                    <Icon className="h-7 w-7 text-[#F5A623]" aria-hidden="true" />
                    <h3 className="mt-4 text-lg font-bold text-white">{ind.name}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#CBD5E1]">{ind.summary}</p>
                  </Link>
                </RevealItem>
              );
            })}
          </RevealStagger>
        </div>
      </section>

      {/* Why Choose WeJAG */}
      <section className="section-padding bg-white" aria-labelledby="why-heading">
        <div className="container-page">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="badge-pill">Why Choose WeJAG</span>
            <h2 id="why-heading" className="mt-4 text-3xl font-bold text-[#1A1E24] sm:text-4xl">
              Built on Engineering Clarity &amp; Partnership
            </h2>
          </Reveal>

          <RevealStagger className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_WEJAG.map((item) => {
              const Icon = ICON_MAP[item.iconName] || Sparkles;
              return (
                <RevealItem key={item.title} className="card-surface">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F8F9FA] text-[#1B3B52]">
                    <Icon className="h-5 w-5 text-[#F5A623]" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-[#1A1E24]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#64748B]">{item.description}</p>
                </RevealItem>
              );
            })}
          </RevealStagger>
        </div>
      </section>

      {/* Our Process Preview */}
      <section className="section-padding bg-[#F8F9FA]" aria-labelledby="process-heading">
        <div className="container-page">
          <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="badge-pill bg-white">How We Work</span>
              <h2 id="process-heading" className="mt-4 text-3xl font-bold text-[#1A1E24] sm:text-4xl">
                Our Development Journey
              </h2>
            </div>
            <Link
              to="/our-process"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B3B52] hover:text-[#F5A623]"
            >
              Explore Full Process
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>

          <RevealStagger className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-7">
            {PROCESS_STEPS.map((step) => (
              <RevealItem
                key={step.number}
                className="rounded-2xl border border-[#1B3B52]/10 bg-white p-4 shadow-sm"
              >
                <span className="font-mono text-xs font-bold text-[#F5A623]">{step.number}</span>
                <h3 className="mt-1.5 text-base font-bold text-[#1A1E24]">{step.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#64748B]">{step.shortDesc}</p>
              </RevealItem>
            ))}
          </RevealStagger>
        </div>
      </section>

      {/* Featured Projects (Placeholders) */}
      <section className="section-padding bg-white" aria-labelledby="projects-heading">
        <div className="container-page">
          <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="badge-pill">Portfolio</span>
              <h2 id="projects-heading" className="mt-4 text-3xl font-bold text-[#1A1E24] sm:text-4xl">
                Featured Projects
              </h2>
              <p className="mt-2 text-sm text-[#64748B]">
                Verified client case studies and screenshots will appear here as projects are
                published.
              </p>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B3B52] hover:text-[#F5A623]"
            >
              View Projects Page
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>

          <RevealStagger className="mt-10 grid gap-6 md:grid-cols-3">
            {PROJECTS_PLACEHOLDERS.slice(0, 3).map((proj) => (
              <RevealItem key={proj.id}>
                <article className="card-surface flex h-full flex-col">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#64748B]">{proj.category}</span>
                    <span className="rounded-full bg-[#F8F9FA] px-2.5 py-0.5 text-[11px] font-semibold text-[#1B3B52]">
                      {proj.status}
                    </span>
                  </div>
                  <h3 className="mt-3 text-lg font-bold text-[#1A1E24]">{proj.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#64748B]">
                    {proj.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {proj.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-[#F8F9FA] px-2 py-0.5 font-mono text-[11px] text-[#1B3B52]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              </RevealItem>
            ))}
          </RevealStagger>
        </div>
      </section>

      {/* FAQ Section */}
      <FAQSection />

      {/* Final CTA */}
      <section className="bg-gradient-to-r from-[#1B3B52] to-[#112737] py-16 text-white sm:py-20">
        <Reveal className="container-page flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold text-white sm:text-4xl">
              Have an Idea? Let&apos;s Build It Together.
            </h2>
            <p className="mt-3 text-base text-[#CBD5E1]">
              Share your project goals with our team and let&apos;s plan a practical, scalable
              digital solution.
            </p>
          </div>
          <Link to="/contact?mode=detailed" className="btn-primary shrink-0">
            Get Started
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Reveal>
      </section>
    </>
  );
}

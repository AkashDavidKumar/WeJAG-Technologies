import { Link } from 'react-router-dom';
import { Mail, ArrowUpRight } from 'lucide-react';
import { COMPANY, NAV_LINKS, SERVICES } from '../data/siteData';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#112737] text-white">
      <div className="container-page py-14 sm:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link to="/" aria-label="WeJAG Technologies Home">
              <BrandLogo showWordmark />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#CBD5E1]">
              WeJAG Technologies is a technology solutions company focused on developing modern
              websites, mobile applications, software solutions, intelligent automation and digital
              products that help businesses grow.
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#F5A623]">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_LINKS.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-[#CBD5E1] transition-colors hover:text-[#F5A623]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#F5A623]">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/services#${service.id}`}
                    className="text-[#CBD5E1] transition-colors hover:text-[#F5A623]"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Legal */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#F5A623]">
              Get in Touch
            </h3>
            <div className="mt-4 space-y-3 text-sm text-[#CBD5E1]">
              <p className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-[#F5A623]" aria-hidden="true" />
                <span>Use our Contact page for project enquiries</span>
              </p>
              <Link
                to="/contact?mode=detailed"
                className="inline-flex items-center gap-1.5 font-semibold text-[#F5A623] transition-colors hover:text-white"
              >
                Get Started
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#CBD5E1]/75 sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {COMPANY.name}. All rights reserved.{' '}
            <span className="ml-1 font-semibold text-white">BUILD. LEARN. GROW.</span>
          </p>
          <div className="flex flex-wrap gap-5">
            <Link to="/privacy-policy" className="transition-colors hover:text-[#F5A623]">
              Privacy Policy
            </Link>
            <Link to="/terms-and-conditions" className="transition-colors hover:text-[#F5A623]">
              Terms &amp; Conditions
            </Link>
            <Link to="/cookie-policy" className="transition-colors hover:text-[#F5A623]">
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

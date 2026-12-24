import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ArrowRight } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

const PRIMARY_NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Projects', path: '/projects' },
  { label: 'Contact', path: '/contact' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const isHome = pathname === '/';

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const headerBgClass =
    isHome && !scrolled
      ? 'border-transparent bg-transparent'
      : 'border-white/10 bg-[#112737]/90 shadow-lg backdrop-blur-md';

  return (
    <header
      className={`${
        isHome ? 'fixed inset-x-0 top-0' : 'sticky top-0'
      } z-40 w-full border-b transition-all duration-300 ${headerBgClass}`}
    >
      <div className="container-page flex h-20 items-center justify-between gap-4">
        {/* Left: Geometric W Brand Logo */}
        <Link to="/" className="shrink-0 focus-visible:rounded-lg" aria-label="WeJAG Technologies Home">
          <BrandLogo />
        </Link>

        {/* Center: Primary Navigation */}
        <nav aria-label="Main Navigation" className="hidden items-center gap-7 md:flex">
          {PRIMARY_NAV_LINKS.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `relative py-2 text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? 'text-[#F5A623]'
                    : 'text-white hover:text-[#F5A623]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-[#F5A623]"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Right: Pill Outline CTA */}
        <div className="hidden shrink-0 md:block">
          <Link
            to="/contact?mode=detailed"
            className="inline-flex items-center gap-2 rounded-full border border-white px-5 py-2 text-sm font-medium text-white transition-all duration-200 hover:border-[#F5A623] hover:bg-[#F5A623] hover:text-[#1A1E24]"
          >
            Get Started
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 text-white transition-colors hover:border-[#F5A623] hover:text-[#F5A623] md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#112737]/95 px-4 pb-6 pt-3 shadow-xl backdrop-blur-md md:hidden">
          <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
            {PRIMARY_NAV_LINKS.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  `rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                    isActive
                      ? 'border-l-4 border-[#F5A623] bg-white/10 font-semibold text-[#F5A623]'
                      : 'text-white/90 hover:bg-white/5 hover:text-[#F5A623]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <div className="pt-3">
              <Link
                to="/contact?mode=detailed"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-[#F5A623] hover:bg-[#F5A623] hover:text-[#1A1E24]"
              >
                Get Started
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

import { Link, NavLink, useLocation } from 'react-router-dom';
import { Home, Info, Layers, FolderKanban, Mail } from 'lucide-react';

const DESKTOP_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Projects', path: '/projects' },
  { label: 'Contact', path: '/contact' },
];

const MOBILE_TABS = [
  { label: 'About', path: '/about', icon: Info },
  { label: 'Services', path: '/services', icon: Layers },
  { label: 'Home', path: '/', icon: Home },
  { label: 'Projects', path: '/projects', icon: FolderKanban },
  { label: 'Contact', path: '/contact', icon: Mail },
];

export function Navbar() {
  const { pathname } = useLocation();

  return (
    <>
      {/* Desktop Floating Pill Navbar + Mobile Minimal Top Brand */}
      <header className="pointer-events-none fixed inset-x-0 top-3 z-40 px-4 sm:top-4 sm:px-6">
        <div className="pointer-events-auto mx-auto flex h-14 max-w-6xl items-center justify-between rounded-full border border-white/15 bg-[#1A1E24]/95 px-3 shadow-[0_12px_36px_rgba(0,0,0,0.28)] backdrop-blur-md sm:h-16 sm:px-5">
          {/* Left: Circular Logo + Company Name */}
          <Link
            to="/"
            aria-label="WeJAG Technologies Home"
            className="flex shrink-0 items-center gap-2.5 focus-visible:rounded-full"
          >
            <span className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full bg-white p-1 shadow-sm sm:h-10 sm:w-10">
              <img
                src="/assets/logo.jpeg"
                alt="WeJAG Technologies Official Logo"
                className="h-full w-full rounded-full object-contain"
              />
            </span>
            <span className="font-display text-sm font-bold tracking-tight text-white sm:text-base">
              WeJAG Technologies
            </span>
          </Link>

          {/* Center: Desktop Nav Links with Pill Border on Active */}
          <nav aria-label="Main Navigation" className="hidden items-center gap-1 md:flex lg:gap-2">
            {DESKTOP_LINKS.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  `rounded-full px-4 py-1.5 text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'border border-[#F5A623] bg-[#F5A623]/10 text-white'
                      : 'border border-transparent text-white/85 hover:text-[#F5A623]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Right: Pill CTA */}
          <Link
            to="/contact?mode=detailed"
            className="inline-flex shrink-0 items-center justify-center rounded-full bg-[#F5A623] px-4 py-2 text-xs font-bold text-[#1A1E24] shadow-glow-amber transition-all duration-200 hover:bg-[#E09112] sm:px-5 sm:py-2.5 sm:text-sm"
          >
            Start a Project
          </Link>
        </div>
      </header>

      {/* Mobile App Bottom Navigation Bar (No Hamburger Menu) */}
      <nav
        aria-label="Mobile Bottom Navigation"
        className="fixed inset-x-0 bottom-0 z-40 md:hidden"
      >
        <div className="relative mx-auto max-w-md px-3 pb-2">
          {/* Curved Notch Bar */}
          <div className="relative flex h-16 items-center justify-around rounded-3xl border border-[#1B3B52]/10 bg-white/95 px-2 shadow-[0_-8px_30px_rgba(17,39,55,0.14)] backdrop-blur-md">
            {MOBILE_TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive =
                tab.path === '/' ? pathname === '/' : pathname.startsWith(tab.path);

              if (isActive) {
                return (
                  <Link
                    key={tab.path}
                    to={tab.path}
                    aria-current="page"
                    className="relative -top-5 flex flex-col items-center justify-center"
                  >
                    <span className="flex h-14 w-14 items-center justify-center rounded-full border-4 border-[#F8F9FA] bg-gradient-to-tr from-[#1B3B52] via-[#2E5670] to-[#F5A623] text-white shadow-[0_8px_24px_rgba(27,59,82,0.45)] transition-transform duration-200">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <span className="mt-1 text-[10px] font-bold text-[#1B3B52]">{tab.label}</span>
                  </Link>
                );
              }

              return (
                <Link
                  key={tab.path}
                  to={tab.path}
                  className="flex flex-col items-center justify-center gap-1 px-2 py-1 text-[#64748B] transition-colors hover:text-[#1B3B52]"
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                  <span className="text-[10px] font-medium">{tab.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </nav>
    </>
  );
}

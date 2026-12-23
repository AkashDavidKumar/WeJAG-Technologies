import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export function PageHeader({ badge, title, description, breadcrumb }) {
  return (
    <section className="relative overflow-hidden border-b border-[#163A50]/10 bg-gradient-to-b from-[#EAF1F5] via-[#EAF1F5]/55 to-white py-14 sm:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-subtle bg-[size:40px_40px] opacity-60"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#FFA51F]/15 blur-3xl"
      />
      <div className="container-page relative">
        {breadcrumb && (
          <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-1.5 text-xs font-medium text-[#53758A]">
            <Link to="/" className="transition-colors hover:text-[#163A50]">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="text-[#163A50]">{breadcrumb}</span>
          </nav>
        )}
        {badge && <span className="badge-pill mb-4">{badge}</span>}
        <h1 className="max-w-3xl text-3xl font-bold tracking-tight text-[#163A50] sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        {description && (
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#53758A] sm:text-lg">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}

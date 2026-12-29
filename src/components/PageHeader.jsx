import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export function PageHeader({ badge, title, description, breadcrumb }) {
  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-gradient-to-br from-[#112737] via-[#1B3B52] to-[#112737] pb-14 pt-24 text-white sm:pb-20 sm:pt-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-dark bg-[size:40px_40px] opacity-50"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#F5A623]/15 blur-3xl"
      />
      <div className="container-page relative">
        {breadcrumb && (
          <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-1.5 text-xs font-medium text-[#CBD5E1]">
            <Link to="/" className="transition-colors hover:text-[#F5A623]">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="text-white">{breadcrumb}</span>
          </nav>
        )}
        {badge && (
          <span className="mb-4 inline-flex items-center rounded-full border border-[#F5A623]/35 bg-[#F5A623]/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#F5A623]">
            {badge}
          </span>
        )}
        <h1 className="max-w-3xl text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        {description && (
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#CBD5E1] sm:text-lg">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}

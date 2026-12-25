import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useSEO } from '../hooks/useSEO';

export default function NotFoundPage() {
  useSEO({
    title: 'Page Not Found',
    description: 'The requested page could not be found on WeJAG Technologies.',
    path: '/404',
    noindex: true,
  });

  return (
    <section className="section-padding flex min-h-[60vh] items-center justify-center bg-white text-center">
      <div className="container-page max-w-lg">
        <span className="font-mono text-5xl font-bold text-[#F5A623]">404</span>
        <h1 className="mt-4 text-3xl font-bold text-[#1A1E24]">Page Not Found</h1>
        <p className="mt-3 text-sm leading-relaxed text-[#64748B]">
          The page you are looking for may have been moved or does not exist.
        </p>
        <Link to="/" className="btn-primary mt-8">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Home
        </Link>
      </div>
    </section>
  );
}

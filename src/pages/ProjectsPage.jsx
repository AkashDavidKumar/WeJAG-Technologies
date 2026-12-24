import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Globe, X } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';
import { useSEO } from '../hooks/useSEO';

const PROJECTS = [
  {
    id: 'bishop-ambrose-college-redesign',
    title: 'Bishop Ambrose College — Website Redesign',
    category: 'Web Design & Development',
    status: 'Signed • Starting Soon',
    description:
      'Signed official website redesign project for Bishop Ambrose College—modernizing the institution’s digital presence, navigation structure, and mobile responsiveness.',
    tags: ['Web Redesign', 'Responsive UI', 'Modern Architecture'],
    details:
      'Agreement signed with Bishop Ambrose College. Work is kicking off to deliver a clean, fast, accessible institutional website tailored for students, faculty, and prospective applicants.',
  },
];

export function ProjectsPage() {
  const [selectedProject, setSelectedProject] = useState(null);

  useSEO({
    title: 'Projects',
    description: 'Explore WeJAG Technologies projects and upcoming client engagements.',
    path: '/projects',
  });

  return (
    <>
      <PageHeader
        badge="Portfolio"
        title="Projects & Engagements"
        description="Explore active and upcoming client work at WeJAG Technologies."
        breadcrumb="Projects"
      />

      <section className="section-padding bg-white">
        <div className="container-page">
          <div className="mx-auto grid max-w-md gap-6">
            {PROJECTS.map((project) => (
              <Reveal key={project.id}>
                <article className="card-surface flex flex-col">
                  <div className="flex h-44 flex-col items-center justify-center rounded-xl border border-[#1B3B52]/15 bg-gradient-to-br from-[#1B3B52] to-[#112737] p-6 text-center text-white">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-[#F5A623]">
                      <Globe className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <span className="mt-3 text-sm font-semibold tracking-tight">
                      Bishop Ambrose College
                    </span>
                    <span className="mt-1 text-xs text-[#CBD5E1]">Official Site Redesign</span>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#F5A623]">
                      {project.category}
                    </span>
                    <span className="rounded-full bg-[#F5A623]/15 px-3 py-0.5 text-[11px] font-semibold text-[#1A1E24]">
                      {project.status}
                    </span>
                  </div>

                  <h2 className="mt-2 text-lg font-bold text-[#1A1E24]">{project.title}</h2>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#64748B]">
                    {project.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-[#F8F9FA] px-2 py-0.5 font-mono text-[11px] text-[#1B3B52]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1B3B52] hover:text-[#F5A623]"
                  >
                    View Details
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A1E24]/70 p-4 backdrop-blur-sm"
        >
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#F5A623]">
                  {selectedProject.category}
                </span>
                <h2 id="project-modal-title" className="mt-1 text-xl font-bold text-[#1A1E24]">
                  {selectedProject.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="rounded-lg p-1.5 text-[#64748B] hover:bg-[#F8F9FA] hover:text-[#1A1E24]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#64748B]">
              {selectedProject.description}
            </p>
            <p className="mt-3 rounded-xl bg-[#F8F9FA] p-3.5 text-xs leading-relaxed text-[#1A1E24]">
              {selectedProject.details}
            </p>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="btn-secondary py-2 px-4 text-xs"
              >
                Close
              </button>
              <Link to="/contact?mode=detailed" className="btn-primary py-2 px-4 text-xs">
                Start a Similar Project
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

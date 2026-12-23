import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, FolderKanban, X } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { useSEO } from '../hooks/useSEO';

const PROJECT_TEMPLATE = {
  id: 'project-template-1',
  title: '[Project Title]',
  category: '[Project Category]',
  status: 'Template',
  description:
    '[Add a concise description of the project, what was built, and the technologies used.]',
  tags: ['[Tech Tag 1]', '[Tech Tag 2]', '[Tech Tag 3]'],
  details:
    '[Add full project details, scope, and deliverables here.]',
};

export function ProjectsPage() {
  const [selectedProject, setSelectedProject] = useState(null);

  useSEO({
    title: 'Projects',
    description: 'Explore WeJAG Technologies projects and case studies.',
    path: '/projects',
  });

  return (
    <>
      <PageHeader
        badge="Portfolio"
        title="Projects & Case Studies"
        description="A showcase for WeJAG Technologies work. Replace the template card below with your project details."
        breadcrumb="Projects"
      />

      <section className="section-padding bg-white">
        <div className="container-page">
          <div className="mx-auto max-w-md">
            <article className="card-surface flex flex-col">
              <div className="flex h-44 items-center justify-center rounded-xl border border-dashed border-[#163A50]/20 bg-[#EAF1F5]/50 text-center">
                <div>
                  <FolderKanban
                    className="mx-auto h-8 w-8 text-[#53758A]"
                    aria-hidden="true"
                  />
                  <span className="mt-2 block text-xs font-medium text-[#53758A]">
                    [Project Image Placeholder]
                  </span>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[#FFA51F]">
                  {PROJECT_TEMPLATE.category}
                </span>
                <span className="rounded-full bg-[#EAF1F5] px-2.5 py-0.5 text-[11px] font-semibold text-[#163A50]">
                  {PROJECT_TEMPLATE.status}
                </span>
              </div>

              <h2 className="mt-2 text-lg font-bold text-[#163A50]">
                {PROJECT_TEMPLATE.title}
              </h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-[#53758A]">
                {PROJECT_TEMPLATE.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {PROJECT_TEMPLATE.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md bg-[#EAF1F5] px-2 py-0.5 font-mono text-[11px] text-[#163A50]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(PROJECT_TEMPLATE)}
                className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#163A50] hover:text-[#FFA51F]"
              >
                View Details
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </article>
          </div>
        </div>
      </section>

      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#111820]/70 p-4 backdrop-blur-sm"
        >
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#FFA51F]">
                  {selectedProject.category}
                </span>
                <h2 id="project-modal-title" className="mt-1 text-xl font-bold text-[#163A50]">
                  {selectedProject.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="rounded-lg p-1.5 text-[#53758A] hover:bg-[#EAF1F5] hover:text-[#163A50]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#53758A]">
              {selectedProject.description}
            </p>
            <p className="mt-3 rounded-xl bg-[#EAF1F5]/60 p-3.5 text-xs leading-relaxed text-[#163A50]">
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

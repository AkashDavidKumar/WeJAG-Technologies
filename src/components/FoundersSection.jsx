import { User, Code2, Lightbulb, Network } from 'lucide-react';
import { Reveal, RevealItem, RevealStagger } from './Reveal';

const FOUNDERS = [
  {
    id: 'founder-1',
    name: '[Founder Name 1]',
    role: 'Co-Founder — Software & Web Architecture',
    bio: 'Leads full-stack web development, custom software engineering, and scalable application architecture at WeJAG Technologies.',
    focus: ['Web Platforms', 'Custom Software', 'System Architecture'],
    icon: Code2,
  },
  {
    id: 'founder-2',
    name: '[Founder Name 2]',
    role: 'Co-Founder — Product Strategy & AI Automation',
    bio: 'Guides product design, client discovery, intelligent automation workflows, and digital transformation strategy.',
    focus: ['Product Strategy', 'AI & Automation', 'UI/UX Direction'],
    icon: Lightbulb,
  },
  {
    id: 'founder-3',
    name: '[Founder Name 3]',
    role: 'Co-Founder — Network Engineering & IT Solutions',
    bio: 'Oversees server infrastructure, network topology, security practices, and dependable IT operations for clients.',
    focus: ['Network Engineering', 'Server Infrastructure', 'IT Security'],
    icon: Network,
  },
];

export function FoundersSection() {
  return (
    <section className="section-padding bg-white" aria-labelledby="founders-heading">
      <div className="container-page">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="badge-pill">Leadership</span>
          <h2 id="founders-heading" className="mt-4 text-3xl font-bold text-[#1A1E24] sm:text-4xl">
            Meet the Founders
          </h2>
          <p className="mt-3 text-base text-[#64748B]">
            The leadership team behind WeJAG Technologies—combining software engineering, product
            strategy, and network infrastructure.
          </p>
        </Reveal>

        <RevealStagger className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {FOUNDERS.map((founder) => {
            const Icon = founder.icon;
            return (
              <RevealItem key={founder.id}>
                <article className="card-surface flex h-full flex-col overflow-hidden p-0">
                  <div className="flex h-56 flex-col items-center justify-center border-b border-[#1B3B52]/10 bg-gradient-to-br from-[#F8F9FA] via-white to-[#F8F9FA] p-6">
                    <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-[#1B3B52] text-[#F5A623] shadow-glow-teal">
                      <User className="h-10 w-10" aria-hidden="true" />
                    </div>
                    <span className="mt-3 text-xs font-medium text-[#64748B]">
                      Founder Photo Placeholder
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#F5A623]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                      <span>Leadership</span>
                    </div>
                    <h3 className="mt-2 text-xl font-bold text-[#1A1E24]">{founder.name}</h3>
                    <p className="mt-1 text-sm font-semibold text-[#64748B]">{founder.role}</p>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-[#64748B]">
                      {founder.bio}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[#1B3B52]/10 pt-4">
                      {founder.focus.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md bg-[#F8F9FA] px-2.5 py-1 font-mono text-[11px] font-medium text-[#1B3B52]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </RevealItem>
            );
          })}
        </RevealStagger>
      </div>
    </section>
  );
}

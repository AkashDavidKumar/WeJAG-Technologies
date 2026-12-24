import { Code2, GraduationCap, Network } from 'lucide-react';
import { Reveal, RevealItem, RevealStagger } from './Reveal';

const FOUNDERS = [
  {
    id: 'founder-1',
    name: 'Justin',
    role: 'Co-Founder — Lab Administration, Networking & Teaching',
    image: '/assets/justin%20founder-1.jpeg',
    imagePosition: 'object-top',
    education: 'BCA (Bachelor of Computer Applications)',
    bio: 'Completed BCA and serves in Lab Administration at Bishop Ambrose College, bringing hands-on experience in computer lab operations, networking, and technical teaching.',
    focus: ['Lab Administration', 'Networking', 'Teaching', 'BCA'],
    icon: GraduationCap,
  },
  {
    id: 'founder-2',
    name: 'Akash',
    role: 'Co-Founder — Full-Stack Developer',
    image: '/assets/akash%20founder-2.jpeg',
    imagePosition: 'object-[0%_12%]',
    education: 'B.Sc Computer Science',
    bio: 'Completed B.Sc Computer Science and works as a Full-Stack Developer building modern web applications, APIs, and scalable software across frontend and backend stacks.',
    focus: [
      'HTML',
      'CSS',
      'JavaScript',
      'React',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Python',
      'Java',
      'C',
    ],
    icon: Code2,
  },
  {
    id: 'founder-3',
    name: 'Gowtham',
    role: 'Co-Founder — Junior Network Engineer',
    image: '/assets/gowtham%20founder-3.jpeg',
    imagePosition: 'object-top',
    education: 'B.E. Networking',
    bio: 'Completed B.E. Networking and works as a Junior Network Engineer focused on network configuration, connectivity, hardware setup, and reliable IT infrastructure.',
    focus: ['Network Engineering', 'Connectivity', 'IT Infrastructure', 'B.E. Network'],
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
            The leadership team behind WeJAG Technologies—combining full-stack software
            engineering, lab administration &amp; teaching, and network engineering.
          </p>
        </Reveal>

        <RevealStagger className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {FOUNDERS.map((founder) => {
            const Icon = founder.icon;
            return (
              <RevealItem key={founder.id}>
                <article className="card-surface flex h-full flex-col overflow-hidden p-0">
                  <div className="relative h-72 w-full overflow-hidden border-b border-[#1B3B52]/10 bg-[#F8F9FA]">
                    <img
                      src={founder.image}
                      alt={`${founder.name} — ${founder.role}`}
                      loading="lazy"
                      className={`h-full w-full object-cover ${founder.imagePosition} transition-transform duration-500 hover:scale-105`}
                    />
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#F5A623]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                      <span>{founder.education}</span>
                    </div>
                    <h3 className="mt-2 text-xl font-bold text-[#1A1E24]">{founder.name}</h3>
                    <p className="mt-1 text-sm font-semibold text-[#1B3B52]">{founder.role}</p>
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

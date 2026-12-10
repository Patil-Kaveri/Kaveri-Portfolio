import { useEffect, useRef } from 'react';
import { ArrowUpRight, CheckCircle2, ExternalLink, Github, ShieldCheck, Users } from 'lucide-react';

const projects = [
  {
    icon: ShieldCheck,
    title: 'AI-Based Online Exam Proctoring System',
    description:
      'An online examination monitoring system that combines browser-based face detection, audio activity monitoring, and tab-switch detection to flag potentially suspicious activity in real time.',
    techStack: ['React', 'TypeScript', 'TensorFlow.js', 'Python', 'REST APIs'],
    category: 'AI / Computer Vision',
    image: '/projects/exam-proctoring-system.png',
    imageAlt: 'AI-Based Online Exam Proctoring System dashboard',
    githubUrl: 'https://github.com/Patil-Kaveri/Exam-Proctoring-System',
    demoUrl: 'https://exam-proctoring-system-seven.vercel.app/',
    highlights: ['Real-time face detection', 'Audio activity monitoring', 'Tab-switch warnings'],
    specs: [
      { label: 'AI Runtime', value: 'TensorFlow.js' },
      { label: 'Detection', value: 'Face & audio activity' },
      { label: 'Exam Signals', value: 'Tab-switch monitoring' },
      { label: 'Interface', value: 'Real-time monitoring' },
    ],
    calloutTitle: 'Multi-signal exam monitoring',
    calloutDescription:
      'Combines browser-based AI and activity signals to surface potential exam-integrity concerns.',
  },
  {
    icon: Users,
    title: 'AI Lead Generation System',
    description:
      'A full-stack lead management platform with an interactive dashboard for collecting, organizing, and managing potential customer information.',
    techStack: ['React', 'Python', 'Flask', 'MongoDB Atlas', 'REST APIs'],
    category: 'Full Stack',
    image: '/projects/ai-lead-generation-dashboard.png',
    imageAlt: 'AI Lead Generation System dashboard',
    githubUrl: 'https://github.com/Patil-Kaveri/AI-Lead-Generation-System',
    demoUrl: 'https://ai-lead-generation-system-kaveri.vercel.app/',
    highlights: ['Create and manage leads', 'MongoDB Atlas integration', 'Responsive dashboard'],
    specs: [
      { label: 'Frontend', value: 'React' },
      { label: 'Backend', value: 'Python + Flask' },
      { label: 'Data Layer', value: 'MongoDB Atlas' },
      { label: 'Integration', value: 'REST APIs' },
    ],
    calloutTitle: 'Full-stack lead workflow',
    calloutDescription:
      'Connects an interactive dashboard to REST APIs and MongoDB Atlas for centralized lead management.',
  },
];

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            section.querySelectorAll('.section-reveal').forEach((el) => {
              el.classList.add('visible');
            });
          }
        });
      },
      { threshold: 0.05, rootMargin: '0px 0px -40px 0px' }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#050a14] py-24 text-slate-100"
    >
      <div
        className="pointer-events-none absolute -left-40 top-12 h-96 w-96 rounded-full opacity-10 blur-3xl"
        style={{ background: 'radial-gradient(circle, #06b6d4, transparent 70%)' }}
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="section-reveal mb-14 text-center">
          <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-[0.24em] text-cyan-400">
            Selected work
          </span>
          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Featured Projects
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-slate-400">
            A closer look at projects where I apply AI, full-stack development, and practical
            problem-solving.
          </p>
          <div className="mx-auto mt-5 h-px w-20 bg-gradient-to-r from-transparent via-cyan-400 to-transparent" />
        </div>

        <div className="space-y-7">
          {projects.map((project, index) => (
            <article
              key={project.title}
              className={`section-reveal section-reveal-delay-${Math.min(index + 1, 4)} group rounded-2xl border border-slate-800/90 bg-[#0b1322] p-5 shadow-[0_20px_70px_rgba(0,0,0,0.22)] transition duration-300 hover:border-cyan-900/80 sm:p-7 lg:p-8`}
            >
              <div className="grid gap-8 lg:grid-cols-[1.35fr_0.9fr] lg:gap-10">
                <div className="flex min-w-0 flex-col">
                  <div className="mb-5 flex flex-wrap items-center gap-2">
                    <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-cyan-300">
                      {project.category}
                    </span>
                    <span className="rounded-full border border-slate-700 bg-slate-800/80 px-2.5 py-1 text-[11px] font-medium text-slate-300">
                      Software Developer
                    </span>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-cyan-500/20 bg-cyan-500/10 text-cyan-300">
                      <project.icon className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="mb-1 text-[10px] font-medium uppercase tracking-[0.2em] text-cyan-400">
                        Project {String(index + 1).padStart(2, '0')}
                      </p>
                      <h3 className="text-xl font-bold leading-tight text-white sm:text-2xl">
                        {project.title}
                      </h3>
                    </div>
                  </div>

                  <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-300">
                    {project.description}
                  </p>

                  <p className="mb-3 mt-6 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                    Engineering highlights
                  </p>
                  <ul className="space-y-2.5">
                    {project.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-start gap-2.5 text-xs leading-5 text-slate-300">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-400" />
                        {highlight}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-slate-700/80 bg-[#070e1b] px-2 py-1 text-[10px] font-medium text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-800 pt-5">
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-2.5 text-xs font-semibold text-white shadow-lg shadow-cyan-950/30 transition hover:brightness-110"
                    >
                      View Live Demo
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-800/80 px-4 py-2.5 text-xs font-semibold text-slate-200 transition hover:border-slate-500 hover:bg-slate-700"
                    >
                      <Github className="h-3.5 w-3.5" />
                      Source Code
                      <ExternalLink className="h-3 w-3 text-slate-400" />
                    </a>
                  </div>
                </div>

                <aside className="self-start rounded-xl border border-slate-800 bg-[#060c18] p-4 sm:p-5">
                  <div className="mb-4 flex items-center justify-between border-b border-slate-800 pb-3">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-cyan-400">
                      Project overview
                    </span>
                    <span className="font-mono text-[9px] text-slate-500">
                      {String(index + 1).padStart(2, '0')} / 02
                    </span>
                  </div>

                  <div className="mb-3 overflow-hidden rounded-xl border border-slate-700/80 bg-[#020617]">
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      className="h-52 w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02] sm:h-60"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    {project.specs.map((spec) => (
                      <div key={spec.label} className="min-h-[65px] rounded-lg border border-slate-800/90 bg-[#0b1322] p-3">
                        <p className="text-[9px] font-medium uppercase tracking-wider text-slate-500">
                          {spec.label}
                        </p>
                        <p className="mt-2 text-xs font-semibold leading-4 text-slate-200">
                          {spec.value}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-3 rounded-lg border border-cyan-900/50 bg-cyan-950/20 p-3.5">
                    <div className="flex items-center gap-2 text-xs font-semibold text-cyan-300">
                      <project.icon className="h-3.5 w-3.5" />
                      {project.calloutTitle}
                    </div>
                    <p className="mt-2 text-[11px] leading-5 text-slate-400">
                      {project.calloutDescription}
                    </p>
                  </div>
                </aside>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

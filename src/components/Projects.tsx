import { useEffect, useRef } from 'react';
import { Github, ExternalLink, Target, Users, ShoppingBag } from 'lucide-react';

const projects = [
  {
    icon: Target,
    title: 'Goal Planner',
    description:
      'A Goal Planner application that allows users to manage goals, track progress, and store data efficiently. Features a clean interface for setting, tracking, and achieving personal and professional goals.',
    techStack: ['Flask (Python)', 'HTML & CSS', 'SQLite'],
    category: 'Full Stack',
    link: 'https://github.com/Patil-Kaveri',
    gradientFrom: 'oklch(0.45 0.22 264)',
    gradientTo: 'oklch(0.55 0.20 240)',
    badgeBg: 'rgba(60,100,220,0.08)',
    badgeColor: 'oklch(0.40 0.20 264)',
    accentBar: 'linear-gradient(90deg, oklch(0.45 0.22 264), oklch(0.60 0.18 290))',
  },
  {
    icon: Users,
    title: 'Common Friend Finder',
    description:
      'A Python-based console application that analyzes friend lists using set-based operations to find common, mutual, and unique friends. Menu-driven and user-friendly with intuitive navigation.',
    techStack: ['Python', 'Data Structures', 'Sets & Dictionaries'],
    category: 'Python / Logic',
    link: 'https://github.com/Patil-Kaveri',
    gradientFrom: 'oklch(0.50 0.16 160)',
    gradientTo: 'oklch(0.60 0.14 180)',
    badgeBg: 'rgba(20,160,100,0.08)',
    badgeColor: 'oklch(0.42 0.16 160)',
    accentBar: 'linear-gradient(90deg, oklch(0.50 0.16 160), oklch(0.65 0.14 180))',
  },
  {
    icon: ShoppingBag,
    title: 'EPJ Amazon Project',
    description:
      'An academic and practice-based project focused on application-based learning and system understanding. Explores e-commerce concepts and system design principles.',
    techStack: ['Academic Project', 'System Design', 'Application Learning'],
    category: 'Academic / Practice',
    link: 'https://github.com/Patil-Kaveri',
    gradientFrom: 'oklch(0.60 0.18 60)',
    gradientTo: 'oklch(0.70 0.16 80)',
    badgeBg: 'rgba(200,140,20,0.08)',
    badgeColor: 'oklch(0.50 0.18 60)',
    accentBar: 'linear-gradient(90deg, oklch(0.60 0.18 60), oklch(0.72 0.16 80))',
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
    <section id="projects" ref={sectionRef} className="py-24 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-96 h-96 rounded-full opacity-[0.04] pointer-events-none"
        style={{ background: 'radial-gradient(circle, oklch(0.45 0.22 264), transparent 70%)', transform: 'translate(-30%, -30%)' }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <div className="section-reveal text-center mb-16">
          <span className="inline-block text-xs font-semibold tracking-widest uppercase mb-3"
            style={{ color: 'oklch(0.45 0.18 264)' }}>
            Portfolio
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            <span
              style={{
                background: 'linear-gradient(135deg, oklch(0.45 0.22 264), oklch(0.60 0.18 290))',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Featured
            </span>
            <span className="text-foreground"> Projects</span>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto text-sm">
            A selection of projects that showcase my skills in web development, Python, and
            problem-solving.
          </p>
          <div className="mt-4 mx-auto h-1 w-16 rounded-full"
            style={{ background: 'linear-gradient(90deg, oklch(0.45 0.22 264), oklch(0.60 0.18 290))' }}
          />
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className={`section-reveal section-reveal-delay-${Math.min(index + 1, 4)}`}
            >
              <div
                className="group h-full flex flex-col rounded-2xl border overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
                style={{
                  background: 'rgba(255,255,255,0.90)',
                  backdropFilter: 'blur(16px)',
                  borderColor: 'rgba(255,255,255,0.3)',
                  boxShadow: '0 4px 20px rgba(80,80,200,0.08)',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.boxShadow = `0 20px 50px rgba(80,80,200,0.18)`;
                  (e.currentTarget as HTMLElement).style.borderColor = `${project.gradientFrom}40`;
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.boxShadow = '0 4px 20px rgba(80,80,200,0.08)';
                  (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.3)';
                }}
              >
                {/* Decorative accent bar */}
                <div className="h-1.5 w-full flex-shrink-0" style={{ background: project.accentBar }} />

                <div className="flex flex-col flex-1 p-6">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-300"
                      style={{ background: `linear-gradient(135deg, ${project.gradientFrom}, ${project.gradientTo})` }}
                    >
                      <project.icon className="w-5 h-5 text-white" />
                    </div>
                    <span
                      className="text-xs font-semibold px-3 py-1 rounded-full"
                      style={{
                        background: project.badgeBg,
                        color: project.badgeColor,
                        border: `1px solid ${project.badgeColor}25`,
                      }}
                    >
                      {project.category}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="font-bold text-foreground text-lg mb-2">{project.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed flex-1 mb-4">
                    {project.description}
                  </p>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium transition-all duration-200 hover:scale-105"
                        style={{
                          background: project.badgeBg,
                          color: project.badgeColor,
                          border: `1px solid ${project.badgeColor}20`,
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2 mt-auto">
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-semibold text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-all duration-200 hover:scale-105"
                      style={{ borderColor: 'rgba(0,0,0,0.12)' }}
                    >
                      <Github className="w-3.5 h-3.5" />
                      GitHub
                    </a>
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-lg"
                      style={{
                        background: `linear-gradient(135deg, ${project.gradientFrom}, ${project.gradientTo})`,
                        boxShadow: `0 4px 12px ${project.gradientFrom}40`,
                      }}
                      onMouseEnter={(e) => {
                        (e.currentTarget as HTMLElement).style.boxShadow = `0 8px 24px ${project.gradientFrom}60`;
                      }}
                      onMouseLeave={(e) => {
                        (e.currentTarget as HTMLElement).style.boxShadow = `0 4px 12px ${project.gradientFrom}40`;
                      }}
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      View Details
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

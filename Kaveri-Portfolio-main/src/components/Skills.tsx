import { useEffect, useRef } from 'react';
import { Code2, Globe, Database, Wrench, Users } from 'lucide-react';

const skillCategories = [
  {
    icon: Code2,
    title: 'Programming Languages',
    gradientFrom: 'oklch(0.50 0.20 290)',
    gradientTo: 'oklch(0.60 0.18 310)',
    badgeBg: 'rgba(120,80,220,0.08)',
    badgeColor: 'oklch(0.45 0.20 290)',
    glowColor: 'rgba(120,80,220,0.15)',
    skills: ['Python', 'C++', 'JavaScript'],
  },
  {
    icon: Globe,
    title: 'Web Development',
    gradientFrom: 'oklch(0.45 0.22 264)',
    gradientTo: 'oklch(0.55 0.20 240)',
    badgeBg: 'rgba(60,100,220,0.08)',
    badgeColor: 'oklch(0.40 0.20 264)',
    glowColor: 'rgba(60,100,220,0.15)',
    skills: ['HTML5 / CSS3', 'React', 'Django / Flask', 'REST APIs'],
  },
  {
    icon: Database,
    title: 'Databases',
    gradientFrom: 'oklch(0.50 0.16 160)',
    gradientTo: 'oklch(0.60 0.14 180)',
    badgeBg: 'rgba(20,160,100,0.08)',
    badgeColor: 'oklch(0.42 0.16 160)',
    glowColor: 'rgba(20,160,100,0.15)',
    skills: ['MySQL', 'MongoDB', 'SQLite'],
  },
  {
    icon: Wrench,
    title: 'Tools & Platforms',
    gradientFrom: 'oklch(0.60 0.18 60)',
    gradientTo: 'oklch(0.70 0.16 80)',
    badgeBg: 'rgba(200,140,20,0.08)',
    badgeColor: 'oklch(0.50 0.18 60)',
    glowColor: 'rgba(200,140,20,0.15)',
    skills: ['Git & GitHub', 'Postman', 'VS Code', 'Linux'],
  },
  {
    icon: Users,
    title: 'Soft Skills',
    gradientFrom: 'oklch(0.55 0.20 20)',
    gradientTo: 'oklch(0.65 0.18 0)',
    badgeBg: 'rgba(220,60,80,0.08)',
    badgeColor: 'oklch(0.48 0.20 20)',
    glowColor: 'rgba(220,60,80,0.15)',
    skills: ['Communication', 'Teamwork', 'Problem-solving', 'Critical Thinking', 'Adaptability'],
  },
];

export default function Skills() {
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
    <section id="skills" ref={sectionRef} className="py-24 bg-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle, oklch(0.13 0.01 265) 1px, transparent 1px)`,
          backgroundSize: '32px 32px',
          opacity: 0.025,
        }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <div className="section-reveal text-center mb-16">
          <span className="inline-block text-xs font-semibold tracking-widest uppercase mb-3"
            style={{ color: 'oklch(0.45 0.18 264)' }}>
            Skills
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
              Technical
            </span>
            <span className="text-foreground"> Expertise</span>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto text-sm">
            A curated set of technologies and tools I've worked with across projects and coursework.
          </p>
          <div className="mt-4 mx-auto h-1 w-16 rounded-full"
            style={{ background: 'linear-gradient(90deg, oklch(0.45 0.22 264), oklch(0.60 0.18 290))' }}
          />
        </div>

        {/* Skills Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillCategories.map((category, index) => (
            <div
              key={category.title}
              className={`section-reveal section-reveal-delay-${Math.min(index + 1, 4)}`}
            >
              <div
                className="group h-full p-6 rounded-2xl border transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl cursor-default"
                style={{
                  background: 'rgba(255,255,255,0.85)',
                  backdropFilter: 'blur(16px)',
                  borderColor: 'rgba(255,255,255,0.3)',
                  boxShadow: '0 4px 20px rgba(80,80,200,0.08)',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.boxShadow = `0 16px 40px ${category.glowColor}, 0 4px 20px rgba(80,80,200,0.08)`;
                  (e.currentTarget as HTMLElement).style.borderColor = `${category.gradientFrom}40`;
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.boxShadow = '0 4px 20px rgba(80,80,200,0.08)';
                  (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.3)';
                }}
              >
                {/* Card Header */}
                <div className="flex items-center gap-3 mb-5">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-300"
                    style={{ background: `linear-gradient(135deg, ${category.gradientFrom}, ${category.gradientTo})` }}
                  >
                    <category.icon className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="font-bold text-foreground text-sm">{category.title}</h3>
                </div>

                {/* Skills Tags */}
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold transition-all duration-200 hover:scale-105"
                      style={{
                        background: category.badgeBg,
                        color: category.badgeColor,
                        border: `1px solid ${category.badgeColor}20`,
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { useEffect, useRef } from 'react';
import { ArrowRight, Brain, Monitor, Server } from 'lucide-react';

const services = [
  {
    icon: Monitor,
    title: 'Web Development',
    description: 'Responsive and clean frontend websites built with modern frameworks like React, HTML5, and CSS3. Focus on performance, accessibility, and great user experience.',
    tags: ['React', 'HTML/CSS', 'Responsive'],
    color: '#67e8f9',
    badgeBg: 'rgba(34,211,238,0.10)',
    badgeBorder: 'rgba(34,211,238,0.18)',
    glowColor: 'rgba(34,211,238,0.12)',
  },
  {
    icon: Brain,
    title: 'AI / ML Projects',
    description: 'Academic and practice-based AI solutions leveraging Python and machine learning libraries. From data analysis to intelligent automation and predictive models.',
    tags: ['Python', 'ML', 'Data Analysis'],
    color: '#c4b5fd',
    badgeBg: 'rgba(167,139,250,0.10)',
    badgeBorder: 'rgba(167,139,250,0.18)',
    glowColor: 'rgba(167,139,250,0.12)',
  },
  {
    icon: Server,
    title: 'Backend APIs',
    description: 'RESTful APIs using Flask and Django with clean architecture, proper authentication, and efficient database integration using SQLite, MySQL, or MongoDB.',
    tags: ['Flask', 'Django', 'REST APIs'],
    color: '#6ee7b7',
    badgeBg: 'rgba(16,185,129,0.10)',
    badgeBorder: 'rgba(16,185,129,0.18)',
    glowColor: 'rgba(16,185,129,0.12)',
  },
];

export default function Services() {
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
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="services" ref={sectionRef} className="relative overflow-hidden py-24"
      style={{ background: '#070c16', color: '#f4f7ff' }}>
      <div className="absolute inset-0 pointer-events-none opacity-[0.035]"
        style={{ backgroundImage: 'radial-gradient(circle, #8ca3c7 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
      <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full pointer-events-none opacity-[0.08] blur-3xl"
        style={{ background: 'radial-gradient(circle, #2563eb, transparent 70%)', transform: 'translate(30%, 30%)' }} />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <div className="section-reveal text-center mb-16">
          <span className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-cyan-300"
            style={{ background: 'rgba(8,145,178,0.10)', borderColor: 'rgba(34,211,238,0.18)' }}>
            Services
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            What I Can <span className="bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">Do For You</span>
          </h2>
          <p className="mt-4 max-w-xl mx-auto text-sm text-slate-400">
            As a student developer, I offer focused services in my areas of expertise.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={service.title}
              className={`section-reveal section-reveal-delay-${index + 1}`}
            >
              <div
                className="group h-full flex flex-col p-6 sm:p-7 rounded-2xl border transition-all duration-300 hover:-translate-y-1.5 relative overflow-hidden"
                style={{
                  background: 'rgba(12,19,33,0.94)',
                  borderColor: '#1e293b',
                  boxShadow: '0 8px 26px rgba(0,0,0,0.16)',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.boxShadow = `0 20px 50px ${service.glowColor}`;
                  (e.currentTarget as HTMLElement).style.borderColor = service.badgeBorder;
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.boxShadow = '0 8px 26px rgba(0,0,0,0.16)';
                  (e.currentTarget as HTMLElement).style.borderColor = '#1e293b';
                }}
              >
                <div
                  className="absolute top-0 right-0 w-32 h-32 rounded-full opacity-[0.07] -translate-y-10 translate-x-10 pointer-events-none"
                  style={{ background: `radial-gradient(circle, ${service.color}, transparent 70%)` }}
                />

                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center mb-5 border transition-transform duration-300 group-hover:scale-105"
                  style={{ background: service.badgeBg, borderColor: service.badgeBorder, color: service.color }}
                >
                  <service.icon className="w-5 h-5" />
                </div>

                <p className="mb-2 text-[9px] font-semibold uppercase tracking-[0.18em]" style={{ color: service.color }}>
                  Service {String(index + 1).padStart(2, '0')}
                </p>
                <h3 className="font-bold text-white text-lg mb-3">{service.title}</h3>
                <p className="text-sm text-slate-400 leading-6 flex-1 mb-5">
                  {service.description}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center rounded-md border px-2 py-1 text-[10px] font-medium"
                      style={{
                        background: service.badgeBg,
                        color: service.color,
                        borderColor: service.badgeBorder,
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <a href="#contact"
                  className="mt-5 inline-flex items-center gap-1.5 border-t pt-4 text-xs font-semibold transition-colors hover:text-cyan-200"
                  style={{ borderColor: '#1e293b', color: service.color }}>
                  Discuss a project
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

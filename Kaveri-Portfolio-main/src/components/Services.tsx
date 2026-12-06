import { useEffect, useRef } from 'react';
import { Monitor, Brain, Server } from 'lucide-react';

const services = [
  {
    icon: Monitor,
    title: 'Web Development',
    description: 'Responsive and clean frontend websites built with modern frameworks like React, HTML5, and CSS3. Focus on performance, accessibility, and great user experience.',
    tags: ['React', 'HTML/CSS', 'Responsive'],
    gradientFrom: 'oklch(0.45 0.22 264)',
    gradientTo: 'oklch(0.55 0.20 240)',
    badgeBg: 'rgba(60,100,220,0.08)',
    badgeColor: 'oklch(0.40 0.20 264)',
    glowColor: 'rgba(60,100,220,0.20)',
  },
  {
    icon: Brain,
    title: 'AI / ML Projects',
    description: 'Academic and practice-based AI solutions leveraging Python and machine learning libraries. From data analysis to intelligent automation and predictive models.',
    tags: ['Python', 'ML', 'Data Analysis'],
    gradientFrom: 'oklch(0.50 0.20 290)',
    gradientTo: 'oklch(0.60 0.18 310)',
    badgeBg: 'rgba(120,80,220,0.08)',
    badgeColor: 'oklch(0.45 0.20 290)',
    glowColor: 'rgba(120,80,220,0.20)',
  },
  {
    icon: Server,
    title: 'Backend APIs',
    description: 'RESTful APIs using Flask and Django with clean architecture, proper authentication, and efficient database integration using SQLite, MySQL, or MongoDB.',
    tags: ['Flask', 'Django', 'REST APIs'],
    gradientFrom: 'oklch(0.50 0.16 160)',
    gradientTo: 'oklch(0.60 0.14 180)',
    badgeBg: 'rgba(20,160,100,0.08)',
    badgeColor: 'oklch(0.42 0.16 160)',
    glowColor: 'rgba(20,160,100,0.20)',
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
    <section id="services" ref={sectionRef} className="py-24 bg-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full opacity-[0.04] pointer-events-none"
        style={{ background: 'radial-gradient(circle, oklch(0.60 0.18 290), transparent 70%)', transform: 'translate(30%, 30%)' }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <div className="section-reveal text-center mb-16">
          <span className="inline-block text-xs font-semibold tracking-widest uppercase mb-3"
            style={{ color: 'oklch(0.45 0.18 264)' }}>
            Services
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
              What I Can
            </span>
            <span className="text-foreground"> Do For You</span>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto text-sm">
            As a student developer, I offer focused services in my areas of expertise.
          </p>
          <div className="mt-4 mx-auto h-1 w-16 rounded-full"
            style={{ background: 'linear-gradient(90deg, oklch(0.45 0.22 264), oklch(0.60 0.18 290))' }}
          />
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={service.title}
              className={`section-reveal section-reveal-delay-${index + 1}`}
            >
              <div
                className="group h-full flex flex-col p-7 rounded-2xl border transition-all duration-300 hover:-translate-y-2 relative overflow-hidden cursor-default"
                style={{
                  background: 'rgba(255,255,255,0.85)',
                  backdropFilter: 'blur(16px)',
                  borderColor: 'rgba(255,255,255,0.3)',
                  boxShadow: '0 4px 20px rgba(80,80,200,0.08)',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.boxShadow = `0 20px 50px ${service.glowColor}, 0 4px 20px rgba(80,80,200,0.08)`;
                  (e.currentTarget as HTMLElement).style.borderColor = `${service.gradientFrom}40`;
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.boxShadow = '0 4px 20px rgba(80,80,200,0.08)';
                  (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.3)';
                }}
              >
                {/* Background decoration blob */}
                <div
                  className="absolute top-0 right-0 w-32 h-32 rounded-full opacity-[0.06] -translate-y-10 translate-x-10 group-hover:opacity-[0.12] transition-opacity duration-300 pointer-events-none"
                  style={{ background: `radial-gradient(circle, ${service.gradientFrom}, transparent 70%)` }}
                />

                {/* Icon with gradient circular badge */}
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300"
                  style={{ background: `linear-gradient(135deg, ${service.gradientFrom}, ${service.gradientTo})` }}
                >
                  <service.icon className="w-7 h-7 text-white" />
                </div>

                {/* Content */}
                <h3 className="font-bold text-foreground text-lg mb-3">{service.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed flex-1 mb-5">
                  {service.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold transition-all duration-200 hover:scale-105"
                      style={{
                        background: service.badgeBg,
                        color: service.badgeColor,
                        border: `1px solid ${service.badgeColor}25`,
                      }}
                    >
                      {tag}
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

import { useEffect, useRef } from 'react';
import { GraduationCap, MapPin, Calendar, Lightbulb, Brain, Code, Globe } from 'lucide-react';

const interests = [
  { icon: Brain, label: 'AI & Machine Learning', desc: 'Exploring intelligent systems and data-driven solutions' },
  { icon: Code, label: 'Logical Problem-Solving', desc: 'Breaking down complex problems into elegant solutions' },
  { icon: Globe, label: 'Real-World Applications', desc: 'Building software that makes a tangible difference' },
];

export default function About() {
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
    <section id="about" ref={sectionRef} className="py-24 bg-white relative overflow-hidden">
      {/* Subtle background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-[0.04] pointer-events-none"
        style={{ background: 'radial-gradient(circle, oklch(0.45 0.22 264), transparent 70%)', transform: 'translate(30%, -30%)' }}
      />
      <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full opacity-[0.04] pointer-events-none"
        style={{ background: 'radial-gradient(circle, oklch(0.60 0.18 290), transparent 70%)', transform: 'translate(-30%, 30%)' }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <div className="section-reveal text-center mb-16">
          <span className="inline-block text-xs font-semibold tracking-widest uppercase mb-3"
            style={{ color: 'oklch(0.45 0.18 264)' }}>
            About Me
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
              Passionate Developer
            </span>
            <span className="text-foreground"> &amp; AI Enthusiast</span>
          </h2>
          <div className="mt-4 mx-auto h-1 w-16 rounded-full"
            style={{ background: 'linear-gradient(90deg, oklch(0.45 0.22 264), oklch(0.60 0.18 290))' }}
          />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left Column - Bio & Education */}
          <div className="space-y-8">
            {/* Bio */}
            <div className="section-reveal section-reveal-delay-1">
              <div
                className="p-7 rounded-2xl border shadow-lg"
                style={{
                  background: 'rgba(255,255,255,0.85)',
                  backdropFilter: 'blur(16px)',
                  borderColor: 'rgba(255,255,255,0.3)',
                  boxShadow: '0 8px 32px rgba(80,80,200,0.10), 0 1px 0 rgba(255,255,255,0.8) inset',
                }}
              >
                <p className="text-muted-foreground leading-relaxed text-base">
                  I'm a motivated and curious student developer with a growth mindset, always eager to
                  learn and apply new technologies. My journey in computer science has been driven by a
                  deep passion for understanding how things work and building solutions that matter.
                </p>
                <p className="text-muted-foreground leading-relaxed text-base mt-4">
                  I thrive at the intersection of AI and software development, combining theoretical
                  knowledge with hands-on project experience to create practical, real-world
                  applications.
                </p>
              </div>
            </div>

            {/* Education Card */}
            <div className="section-reveal section-reveal-delay-2">
              <div
                className="rounded-2xl border p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group"
                style={{
                  background: 'rgba(255,255,255,0.85)',
                  backdropFilter: 'blur(16px)',
                  borderColor: 'rgba(255,255,255,0.3)',
                  boxShadow: '0 8px 32px rgba(80,80,200,0.10)',
                }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center shadow-md"
                    style={{ background: 'linear-gradient(135deg, oklch(0.45 0.22 264), oklch(0.60 0.18 290))' }}
                  >
                    <GraduationCap className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="font-bold text-foreground text-base">Education</h3>
                </div>
                <div className="space-y-3">
                  <div>
                    <p className="font-semibold text-foreground text-sm">
                      B.Tech in Computer Science &amp; Engineering (AI)
                    </p>
                    <div className="flex flex-wrap gap-x-4 gap-y-1 mt-1.5">
                      <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <MapPin className="w-3 h-3" />
                        Parul University
                      </span>
                      <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <Calendar className="w-3 h-3" />
                        Expected Graduation: 2027
                      </span>
                      <span className="text-xs text-muted-foreground">
                        Current CGPA: 8.37
                      </span>
                    </div>
                  </div>
                  <div className="pt-2 border-t border-border">
                    <p className="text-xs text-muted-foreground">
                      Currently in 4th year, focusing on AI/ML coursework, web development, and
                      backend systems.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Interests */}
          <div className="space-y-4">
            <div className="section-reveal section-reveal-delay-1">
              <div className="flex items-center gap-2 mb-5">
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center"
                  style={{ background: 'linear-gradient(135deg, oklch(0.45 0.22 264), oklch(0.60 0.18 290))' }}
                >
                  <Lightbulb className="w-4 h-4 text-white" />
                </div>
                <h3 className="font-bold text-foreground">Areas of Interest</h3>
              </div>
            </div>

            {interests.map((item, index) => (
              <div
                key={item.label}
                className={`section-reveal section-reveal-delay-${index + 2}`}
              >
                <div
                  className="group flex gap-4 p-5 rounded-2xl border transition-all duration-300 cursor-default hover:-translate-y-1 hover:shadow-xl"
                  style={{
                    background: 'rgba(255,255,255,0.85)',
                    backdropFilter: 'blur(16px)',
                    borderColor: 'rgba(255,255,255,0.3)',
                    boxShadow: '0 4px 16px rgba(80,80,200,0.08)',
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = 'oklch(0.45 0.22 264 / 0.3)';
                    (e.currentTarget as HTMLElement).style.boxShadow = '0 12px 32px rgba(80,80,200,0.18)';
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.3)';
                    (e.currentTarget as HTMLElement).style.boxShadow = '0 4px 16px rgba(80,80,200,0.08)';
                  }}
                >
                  <div
                    className="flex-shrink-0 w-11 h-11 rounded-xl flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-300"
                    style={{ background: 'linear-gradient(135deg, oklch(0.45 0.22 264), oklch(0.60 0.18 290))' }}
                  >
                    <item.icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground text-sm mb-1">{item.label}</p>
                    <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              </div>
            ))}

            {/* Stats */}
            <div className="section-reveal section-reveal-delay-4">
              <div className="grid grid-cols-3 gap-3 mt-6">
                {[
                  { value: '3+', label: 'Projects' },
                  { value: '4th', label: 'Year' },
                  { value: '5+', label: 'Technologies' },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="text-center p-4 rounded-2xl border transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                    style={{
                      background: 'rgba(255,255,255,0.85)',
                      backdropFilter: 'blur(16px)',
                      borderColor: 'rgba(255,255,255,0.3)',
                      boxShadow: '0 4px 16px rgba(80,80,200,0.08)',
                    }}
                  >
                    <p
                      className="text-2xl font-extrabold"
                      style={{
                        background: 'linear-gradient(135deg, oklch(0.45 0.22 264), oklch(0.60 0.18 290))',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text',
                      }}
                    >
                      {stat.value}
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

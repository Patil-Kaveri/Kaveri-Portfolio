import { useEffect, useRef, useState } from 'react';
import { ArrowDown, Github, Linkedin, ExternalLink, Code2, Cpu, Database, Globe } from 'lucide-react';
import { SiCodechef, SiLeetcode, SiCodeforces } from 'react-icons/si';

const TAGLINES = [
  'B.Tech CSE–AI Student',
  'Web Developer',
  'AI & Backend Enthusiast',
  'Problem Solver',
];

const TECH_BADGES = [
  { icon: Code2, label: 'React', color: 'text-sky-500' },
  { icon: Cpu, label: 'AI/ML', color: 'text-violet-500' },
  { icon: Database, label: 'MongoDB', color: 'text-emerald-500' },
  { icon: Globe, label: 'Node.js', color: 'text-lime-600' },
];

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [taglineIndex, setTaglineIndex] = useState(0);
  const [taglineFading, setTaglineFading] = useState(false);

  // Staggered entrance animations
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const timer = setTimeout(() => {
      el.querySelectorAll('.hero-animate').forEach((child, i) => {
        (child as HTMLElement).style.animationDelay = `${i * 0.15}s`;
        child.classList.add('animate-slide-up');
      });
    }, 50);
    return () => clearTimeout(timer);
  }, []);

  // Tagline rotation
  useEffect(() => {
    const interval = setInterval(() => {
      setTaglineFading(true);
      setTimeout(() => {
        setTaglineIndex((prev) => (prev + 1) % TAGLINES.length);
        setTaglineFading(false);
      }, 350);
    }, 2600);
    return () => clearInterval(interval);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background pt-16"
    >
      {/* ── Animated mesh gradient background ── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Primary orb */}
        <div className="hero-orb hero-orb-1 absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full opacity-[0.13]"
          style={{ background: 'radial-gradient(circle at 40% 40%, oklch(0.55 0.22 264), oklch(0.65 0.15 290) 50%, transparent 75%)' }}
        />
        {/* Secondary orb */}
        <div className="hero-orb hero-orb-2 absolute -bottom-32 -left-32 w-[500px] h-[500px] rounded-full opacity-[0.10]"
          style={{ background: 'radial-gradient(circle at 60% 60%, oklch(0.60 0.18 220), oklch(0.70 0.12 250) 50%, transparent 75%)' }}
        />
        {/* Accent orb */}
        <div className="hero-orb hero-orb-3 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full opacity-[0.05]"
          style={{ background: 'radial-gradient(circle, oklch(0.50 0.20 270), transparent 65%)' }}
        />

        {/* Floating geometric shapes */}
        <div className="hero-float-1 absolute top-24 left-[8%] w-12 h-12 rounded-xl border border-primary/20 bg-primary/5 backdrop-blur-sm" />
        <div className="hero-float-2 absolute top-1/3 right-[6%] w-8 h-8 rounded-full border border-primary/25 bg-primary/8" />
        <div className="hero-float-3 absolute bottom-1/4 left-[12%] w-6 h-6 rotate-45 border border-primary/20 bg-accent/30" />
        <div className="hero-float-4 absolute top-2/3 right-[15%] w-10 h-10 rounded-lg border border-primary/15 bg-primary/5" />
        <div className="hero-float-5 absolute top-[15%] right-[25%] w-5 h-5 rounded-full bg-primary/10" />

        {/* Subtle dot grid */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `radial-gradient(circle, oklch(0.13 0.01 265) 1px, transparent 1px)`,
            backgroundSize: '32px 32px',
          }}
        />
      </div>

      <div ref={containerRef} className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-20">

          {/* ── Text Content ── */}
          <div className="flex-1 text-center lg:text-left">

            {/* Availability badge */}
            <div className="hero-animate opacity-0 inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/25 bg-primary/5 backdrop-blur-sm text-xs font-semibold text-primary mb-6 shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-60" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
              </span>
              Available for Internships &amp; Projects
            </div>

            {/* Name with gradient */}
            <h1 className="hero-animate opacity-0 text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight mb-3">
              <span className="text-foreground">Kaveri </span>
              <span
                className="relative inline-block"
                style={{
                  background: 'linear-gradient(135deg, oklch(0.45 0.22 264), oklch(0.60 0.18 290), oklch(0.50 0.20 240))',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                Suresh
              </span>
              <span className="text-foreground"> Patil</span>
            </h1>

            {/* Animated tagline */}
            <div className="hero-animate opacity-0 flex items-center gap-2 justify-center lg:justify-start mb-6 h-8">
              <span
                className="text-base sm:text-lg font-semibold transition-all duration-350"
                style={{
                  background: 'linear-gradient(90deg, oklch(0.45 0.22 264), oklch(0.60 0.18 290))',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  opacity: taglineFading ? 0 : 1,
                  transform: taglineFading ? 'translateY(-6px)' : 'translateY(0)',
                  transition: 'opacity 0.35s ease, transform 0.35s ease',
                }}
              >
                {TAGLINES[taglineIndex]}
              </span>
              <span className="hero-cursor w-0.5 h-5 bg-primary rounded-full animate-blink" />
            </div>

            {/* Intro */}
            <p className="hero-animate opacity-0 text-sm sm:text-base text-muted-foreground max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed">
              Hi! I'm Kaveri Patil, a 3rd year B.Tech CSE–AI student at Parul University. I enjoy
              exploring technology and building practical solutions. I'm passionate about AI, logical
              problem-solving, and creating real-world applications.
            </p>

            {/* CTA Buttons */}
            <div className="hero-animate opacity-0 flex flex-wrap gap-3 justify-center lg:justify-start mb-8">
              <button
                onClick={() => scrollTo('projects')}
                className="group inline-flex items-center gap-2 px-7 py-3 rounded-xl font-semibold text-sm text-white transition-all duration-300 hover:scale-105 hover:shadow-[0_8px_30px_rgba(80,80,200,0.35)] active:scale-95"
                style={{
                  background: 'linear-gradient(135deg, oklch(0.45 0.22 264), oklch(0.55 0.20 290))',
                  boxShadow: '0 4px 15px rgba(80,80,200,0.25)',
                }}
              >
                View Projects
                <ExternalLink className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
              <button
                onClick={() => scrollTo('contact')}
                className="group inline-flex items-center gap-2 px-7 py-3 rounded-xl font-semibold text-sm transition-all duration-300 hover:scale-105 active:scale-95 border-2 relative overflow-hidden"
                style={{
                  borderColor: 'oklch(0.45 0.22 264)',
                  color: 'oklch(0.45 0.22 264)',
                }}
                onMouseEnter={(e) => {
                  const btn = e.currentTarget;
                  btn.style.background = 'linear-gradient(135deg, oklch(0.45 0.22 264), oklch(0.55 0.20 290))';
                  btn.style.color = 'white';
                  btn.style.boxShadow = '0 8px 30px rgba(80,80,200,0.30)';
                }}
                onMouseLeave={(e) => {
                  const btn = e.currentTarget;
                  btn.style.background = 'transparent';
                  btn.style.color = 'oklch(0.45 0.22 264)';
                  btn.style.boxShadow = 'none';
                }}
              >
                Contact Me
              </button>
            </div>

            {/* Social Links */}
            <div className="hero-animate opacity-0 flex items-center gap-3 justify-center lg:justify-start">
              <a
                href="https://github.com/Patil-Kaveri"
                target="_blank"
                rel="noopener noreferrer"
                className="group p-2.5 rounded-xl border border-border bg-card text-muted-foreground hover:text-primary hover:border-primary hover:bg-primary/5 hover:scale-110 transition-all duration-200 shadow-sm"
                aria-label="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/kaveri-patil-72692233b/"
                target="_blank"
                rel="noopener noreferrer"
                className="group p-2.5 rounded-xl border border-border bg-card text-muted-foreground hover:text-primary hover:border-primary hover:bg-primary/5 hover:scale-110 transition-all duration-200 shadow-sm"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://www.codechef.com/users/patilkaveri313"
                target="_blank"
                rel="noopener noreferrer"
                className="group p-2.5 rounded-xl border border-border bg-card text-muted-foreground hover:text-primary hover:border-primary hover:bg-primary/5 hover:scale-110 transition-all duration-200 shadow-sm"
                aria-label="CodeChef"
              >
                <SiCodechef className="w-4 h-4" />
              </a>
              <a
                href="https://leetcode.com/u/Kaveripatil2004/"
                target="_blank"
                rel="noopener noreferrer"
                className="group p-2.5 rounded-xl border border-border bg-card text-muted-foreground hover:text-primary hover:border-primary hover:bg-primary/5 hover:scale-110 transition-all duration-200 shadow-sm"
                aria-label="LeetCode"
              >
                <SiLeetcode className="w-4 h-4" />
              </a>
              <a
                href="https://codeforces.com/profile/patilkaveri313"
                target="_blank"
                rel="noopener noreferrer"
                className="group p-2.5 rounded-xl border border-border bg-card text-muted-foreground hover:text-primary hover:border-primary hover:bg-primary/5 hover:scale-110 transition-all duration-200 shadow-sm"
                aria-label="Codeforces"
              >
                <SiCodeforces className="w-4 h-4" />
              </a>
              <div className="w-px h-5 bg-border mx-1" />
              <span className="text-xs text-muted-foreground">patilkaveri313@gmail.com</span>
            </div>
          </div>

          {/* ── Profile Image ── */}
          <div className="hero-animate opacity-0 flex-shrink-0 flex flex-col items-center gap-6">
            <div className="relative">
              {/* Outer glow ring - animated */}
              <div
                className="absolute inset-0 rounded-full hero-spin-slow"
                style={{
                  background: 'conic-gradient(from 0deg, oklch(0.45 0.22 264), oklch(0.65 0.15 290), oklch(0.55 0.18 240), oklch(0.45 0.22 264))',
                  padding: '3px',
                  borderRadius: '9999px',
                  transform: 'scale(1.12)',
                  opacity: 0.7,
                }}
              />
              {/* Glassmorphism ring */}
              <div
                className="absolute inset-0 rounded-full"
                style={{
                  transform: 'scale(1.07)',
                  background: 'linear-gradient(135deg, rgba(255,255,255,0.6) 0%, rgba(255,255,255,0.1) 100%)',
                  backdropFilter: 'blur(8px)',
                  border: '1px solid rgba(255,255,255,0.5)',
                  boxShadow: '0 8px 32px rgba(80,80,200,0.18), inset 0 1px 0 rgba(255,255,255,0.6)',
                }}
              />
              {/* Glow shadow */}
              <div
                className="absolute inset-0 rounded-full"
                style={{
                  transform: 'scale(1.04)',
                  boxShadow: '0 0 40px 8px rgba(100,80,220,0.20)',
                }}
              />
              {/* Image — circular mask via rounded-full + overflow-hidden */}
              <div className="relative w-56 h-56 sm:w-64 sm:h-64 lg:w-72 lg:h-72 rounded-full overflow-hidden border-4 border-white shadow-[0_8px_32px_rgba(80,80,200,0.20)]">
                <img
                  src="https://i.postimg.cc/G3GShkF2/kaveri-photo.jpg"
                  alt="Kaveri Suresh Patil - Professional Profile Photo"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Floating degree badge */}
              <div
                className="absolute -bottom-3 -right-3 flex items-center gap-1.5 bg-white border border-border rounded-2xl px-3 py-2 shadow-card text-xs font-bold text-foreground"
                style={{ boxShadow: '0 4px 16px rgba(80,80,200,0.15)' }}
              >
                🎓 B.Tech CSE–AI
              </div>

              {/* Floating year badge */}
              <div
                className="absolute -top-3 -left-3 flex items-center gap-1 bg-white border border-border rounded-2xl px-3 py-2 shadow-card text-xs font-bold"
                style={{ color: 'oklch(0.45 0.22 264)', boxShadow: '0 4px 16px rgba(80,80,200,0.15)' }}
              >
                ✨ 2027
              </div>
            </div>

            {/* Tech badge cluster */}
            <div className="flex flex-wrap gap-2 justify-center max-w-[280px]">
              {TECH_BADGES.map((badge, i) => (
                <div
                  key={badge.label}
                  className="hero-badge-animate flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-card border border-border shadow-sm text-xs font-semibold text-foreground hover:scale-105 hover:border-primary/40 hover:shadow-md transition-all duration-200 cursor-default"
                  style={{ animationDelay: `${0.6 + i * 0.1}s` }}
                >
                  <badge.icon className={`w-3.5 h-3.5 ${badge.color}`} />
                  {badge.label}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-muted-foreground">
          <span className="text-xs font-medium tracking-widest uppercase opacity-60">Scroll</span>
          <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex items-start justify-center pt-1.5">
            <div className="w-1 h-2 rounded-full bg-primary animate-scroll-dot" />
          </div>
        </div>
      </div>
    </section>
  );
}

import { useState, useEffect } from 'react';
import { Menu, X, Code2 } from 'lucide-react';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'DSA & Stats', href: '#coding' },
  { label: 'Certificates', href: '#certifications' },
  { label: 'Terminal', href: '#terminal' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
];

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Determine active section
      const sections = navLinks.map((l) => l.href.replace('#', ''));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 100) {
            setActiveSection(sections[i]);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setIsOpen(false);
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'shadow-lg border-b'
          : 'border-b border-slate-800'
      }`}
      style={
        scrolled
          ? {
              background: 'rgba(255,255,255,0.88)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              borderColor: 'rgba(255,255,255,0.3)',
              boxShadow: '0 4px 24px rgba(80,80,200,0.10)',
            }
          : {
              background: 'rgba(7,12,22,0.86)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              borderColor: 'rgba(148,163,184,0.14)',
            }
      }
    >
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button
            onClick={() => handleNavClick('#home')}
            className="flex items-center gap-2 group"
          >
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-200"
              style={{ background: 'linear-gradient(135deg, oklch(0.45 0.22 264), oklch(0.60 0.18 290))' }}
            >
              <Code2 className="w-4 h-4 text-white" />
            </div>
            <span className="text-sm font-bold tracking-tight" style={{ color: scrolled ? '#111827' : '#f8fafc' }}>
              Kaveri
              <span
                style={{
                  background: 'linear-gradient(135deg, oklch(0.45 0.22 264), oklch(0.60 0.18 290))',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                .
              </span>
            </span>
          </button>

          {/* Desktop Nav */}
          <ul className="hidden xl:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.replace('#', '');
              return (
                <li key={link.href}>
                  <button
                    onClick={() => handleNavClick(link.href)}
                    className="relative whitespace-nowrap px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 group"
                    style={{
                      color: isActive ? (scrolled ? 'oklch(0.45 0.22 264)' : '#67e8f9') : undefined,
                    }}
                  >
                    <span
                      className={`relative z-10 transition-colors duration-200 ${
                        isActive
                          ? ''
                          : scrolled
                            ? 'text-muted-foreground hover:text-foreground'
                            : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      {link.label}
                    </span>
                    {/* Active indicator */}
                    {isActive && (
                      <span
                        className="absolute bottom-0.5 left-1/2 -translate-x-1/2 h-0.5 w-4 rounded-full"
                        style={{ background: 'linear-gradient(90deg, oklch(0.45 0.22 264), oklch(0.60 0.18 290))' }}
                      />
                    )}
                    {/* Hover background */}
                    <span
                      className={`absolute inset-0 rounded-lg transition-opacity duration-200 ${
                        isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                      }`}
                      style={{ background: 'oklch(0.45 0.22 264 / 0.07)' }}
                    />
                  </button>
                </li>
              );
            })}
          </ul>

          {/* CTA Button */}
          <button
            onClick={() => handleNavClick('#contact')}
            className="hidden xl:inline-flex whitespace-nowrap items-center px-4 py-2 rounded-xl text-sm font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-lg"
            style={{
              background: 'linear-gradient(135deg, oklch(0.45 0.22 264), oklch(0.55 0.20 290))',
              boxShadow: '0 4px 12px rgba(80,80,200,0.25)',
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.boxShadow = '0 8px 24px rgba(80,80,200,0.40)';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.boxShadow = '0 4px 12px rgba(80,80,200,0.25)';
            }}
          >
            Hire Me
          </button>

          <div className="flex items-center gap-2 xl:hidden">
            <button
              onClick={() => handleNavClick('#contact')}
              className="inline-flex whitespace-nowrap items-center rounded-lg px-3 py-2 text-xs font-semibold text-white shadow-md transition-transform duration-200 hover:scale-105"
              style={{
                background: 'linear-gradient(135deg, oklch(0.45 0.22 264), oklch(0.55 0.20 290))',
              }}
            >
              Hire Me
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-lg transition-colors duration-200 ${
                scrolled ? 'text-muted-foreground hover:text-foreground' : 'text-slate-300 hover:text-white'
              }`}
              style={{ background: isOpen ? 'oklch(0.45 0.22 264 / 0.08)' : undefined }}
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div
            className="xl:hidden border-t py-3 px-2 space-y-1 rounded-b-2xl"
            style={{
              background: 'rgba(255,255,255,0.97)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              borderColor: 'rgba(255,255,255,0.3)',
              boxShadow: '0 16px 40px rgba(80,80,200,0.12)',
            }}
          >
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.replace('#', '');
              return (
                <button
                  key={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className="w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200"
                  style={{
                    color: isActive ? 'oklch(0.45 0.22 264)' : undefined,
                    background: isActive ? 'oklch(0.45 0.22 264 / 0.08)' : undefined,
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive) {
                      (e.currentTarget as HTMLElement).style.background = 'oklch(0.45 0.22 264 / 0.05)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) {
                      (e.currentTarget as HTMLElement).style.background = '';
                    }
                  }}
                >
                  {link.label}
                </button>
              );
            })}
            <div className="pt-2 px-2">
              <button
                onClick={() => handleNavClick('#contact')}
                className="w-full px-4 py-2.5 rounded-xl text-sm font-bold text-white transition-all duration-300 hover:shadow-lg"
                style={{
                  background: 'linear-gradient(135deg, oklch(0.45 0.22 264), oklch(0.55 0.20 290))',
                  boxShadow: '0 4px 12px rgba(80,80,200,0.25)',
                }}
              >
                Hire Me
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}

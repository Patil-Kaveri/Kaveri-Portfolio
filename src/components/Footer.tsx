import { Github, Linkedin, Heart } from 'lucide-react';
import { SiCodechef, SiLeetcode } from 'react-icons/si';

const socialLinks = [
  { icon: Linkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/in/kaveri-patil-72692233b/' },
  { icon: Github, label: 'GitHub', href: 'https://github.com/Patil-Kaveri' },
  { icon: SiCodechef, label: 'CodeChef', href: 'https://www.codechef.com/users/patilkaveri313' },
  { icon: SiLeetcode, label: 'LeetCode', href: 'https://leetcode.com/u/Kaveripatil2004/' },
];

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  const handleNavClick = (href: string) => {
    const id = href.replace('#', '');
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const appId = encodeURIComponent(
    typeof window !== 'undefined' ? window.location.hostname : 'kaveri-portfolio'
  );

  return (
    <footer className="relative overflow-hidden">
      {/* Gradient background */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(135deg, oklch(0.13 0.02 265) 0%, oklch(0.17 0.03 270) 50%, oklch(0.13 0.02 265) 100%)',
        }}
      />
      {/* Subtle mesh overlay */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `radial-gradient(circle, oklch(0.80 0.10 265) 1px, transparent 1px)`,
          backgroundSize: '28px 28px',
        }}
      />
      {/* Top accent line */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, oklch(0.45 0.22 264 / 0.5), oklch(0.60 0.18 290 / 0.5), transparent)' }}
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid sm:grid-cols-3 gap-8 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center shadow-md"
                style={{ background: 'linear-gradient(135deg, oklch(0.45 0.22 264), oklch(0.60 0.18 290))' }}
              >
                <span className="text-white text-xs font-bold">K</span>
              </div>
              <span className="font-bold text-sm" style={{ color: 'oklch(0.92 0.01 265)' }}>
                Kaveri Suresh Patil
              </span>
            </div>
            <p className="text-xs leading-relaxed max-w-xs" style={{ color: 'oklch(0.60 0.02 265)' }}>
              B.Tech CSE–AI Student at Parul University. Passionate about AI, web development, and
              building real-world solutions.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4
              className="text-xs font-semibold uppercase tracking-widest mb-4"
              style={{ color: 'oklch(0.50 0.04 265)' }}
            >
              Quick Links
            </h4>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => handleNavClick(link.href)}
                    className="text-xs transition-all duration-200 hover:translate-x-0.5"
                    style={{ color: 'oklch(0.60 0.02 265)' }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLElement).style.color = 'oklch(0.75 0.10 264)';
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLElement).style.color = 'oklch(0.60 0.02 265)';
                    }}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social */}
          <div>
            <h4
              className="text-xs font-semibold uppercase tracking-widest mb-4"
              style={{ color: 'oklch(0.50 0.04 265)' }}
            >
              Connect
            </h4>
            <p className="text-xs mb-1" style={{ color: 'oklch(0.60 0.02 265)' }}>
              kaveripatil124@gmail.com
            </p>
            <p className="text-xs mb-4" style={{ color: 'oklch(0.60 0.02 265)' }}>
              +91 7058285576
            </p>
            <div className="flex gap-2">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg"
                  style={{
                    border: '1px solid oklch(0.30 0.03 265)',
                    color: 'oklch(0.55 0.03 265)',
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.background = 'linear-gradient(135deg, oklch(0.45 0.22 264), oklch(0.60 0.18 290))';
                    el.style.color = 'white';
                    el.style.borderColor = 'transparent';
                    el.style.boxShadow = '0 4px 16px rgba(80,80,200,0.35)';
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.background = '';
                    el.style.color = 'oklch(0.55 0.03 265)';
                    el.style.borderColor = 'oklch(0.30 0.03 265)';
                    el.style.boxShadow = '';
                  }}
                >
                  <social.icon className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          className="pt-6 border-t flex flex-col sm:flex-row items-center justify-between gap-3"
          style={{ borderColor: 'oklch(0.25 0.02 265)' }}
        >
          <p className="text-xs" style={{ color: 'oklch(0.45 0.02 265)' }}>
            © {new Date().getFullYear()} Kaveri Suresh Patil. All rights reserved.
          </p>
          <p className="text-xs flex items-center gap-1" style={{ color: 'oklch(0.45 0.02 265)' }}>
            Built with{' '}
            <Heart className="w-3 h-3 fill-rose-400 text-rose-400" />{' '}
            using React, Vite & Tailwind
          </p>
        </div>
      </div>
    </footer>
  );
}

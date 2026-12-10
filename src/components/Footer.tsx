import { ArrowUp, Github, Heart, Linkedin } from 'lucide-react';
import { SiCodechef, SiLeetcode } from 'react-icons/si';

const socialLinks = [
  { icon: Github, label: 'GitHub', href: 'https://github.com/Patil-Kaveri' },
  { icon: Linkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/in/kaveri-patil-72692233b/' },
  { icon: SiCodechef, label: 'CodeChef', href: 'https://www.codechef.com/users/patilkaveri313' },
  { icon: SiLeetcode, label: 'LeetCode', href: 'https://leetcode.com/u/Kaveripatil2004/' },
];

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'DSA & Stats', href: '#coding' },
  { label: 'Certificates', href: '#certifications' },
  { label: 'Terminal', href: '#terminal' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  const handleBackToTop = () => {
    document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-slate-800 bg-[#040811] text-slate-300">
      <div className="mx-auto max-w-6xl px-4 py-7 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <a href="#home" className="flex items-center gap-2.5 self-start">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 text-xs font-bold text-white">
              KP
            </span>
            <span>
              <span className="block text-xs font-bold text-white">Kaveri Suresh Patil</span>
              <span className="mt-0.5 block text-[10px] text-slate-500">
                B.Tech CSE–AI Student · Parul University &apos;27
              </span>
            </span>
          </a>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-3 gap-y-2 lg:max-w-xl lg:justify-center">
            {navLinks.map((link, index) => (
              <span key={link.href} className="inline-flex items-center gap-3">
                <a
                  href={link.href}
                  className="text-[10px] text-slate-400 transition hover:text-cyan-300"
                >
                  {link.label}
                </a>
                {index < navLinks.length - 1 && <span className="text-[9px] text-slate-700">·</span>}
              </span>
            ))}
          </nav>

          <div className="flex items-center gap-2 self-start lg:self-auto">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/70 text-slate-400 transition hover:border-cyan-500/40 hover:text-cyan-300"
              >
                <social.icon className="h-3.5 w-3.5" />
              </a>
            ))}
            <button
              type="button"
              onClick={handleBackToTop}
              aria-label="Back to top"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/70 text-slate-400 transition hover:border-cyan-500/40 hover:text-cyan-300"
            >
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-2 border-t border-slate-800/80 pt-4 text-[10px] text-slate-600 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Kaveri Suresh Patil. All rights reserved.</p>
          <p className="inline-flex items-center gap-1">
            Built with <Heart className="h-3 w-3 fill-rose-400 text-rose-400" /> using React, Vite &amp; Tailwind
          </p>
        </div>
      </div>
    </footer>
  );
}

import {
  Award,
  ArrowRight,
  Code2,
  Download,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  Sparkles,
  Trophy,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { SiCodechef, SiCodeforces, SiLeetcode } from 'react-icons/si';

const RESUME_URL = 'https://drive.google.com/file/d/1xya6aJmws72ERHJU_9xpvSd_Ojg8kwIt/view?usp=drivesdk';
const EMAIL = 'patilkaveri313@gmail.com';
const EMAIL_COMPOSE_URL = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(EMAIL)}`;

const highlights = [
  { value: '8.37', label: 'B.Tech CGPA', detail: 'Parul University', icon: GraduationCap, accent: 'cyan' },
  { value: '500+', label: 'Problems solved', detail: 'LeetCode', icon: Trophy, accent: 'amber' },
  { value: '1,000+', label: 'Problem milestone', detail: 'CodeChef Diamond Batch', icon: Code2, accent: 'blue' },
  { value: '2027', label: 'Graduation', detail: 'B.Tech CSE–AI', icon: Award, accent: 'violet' },
];

const socialLinks = [
  { label: 'GitHub', href: 'https://github.com/Patil-Kaveri', icon: Github },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/kaveri-patil-72692233b/', icon: Linkedin },
  { label: 'LeetCode', href: 'https://leetcode.com/u/Kaveripatil2004/', icon: SiLeetcode },
  { label: 'CodeChef', href: 'https://www.codechef.com/users/patilkaveri313', icon: SiCodechef },
  { label: 'Codeforces', href: 'https://codeforces.com/profile/patilkaveri313', icon: SiCodeforces },
];

const rotatingRoles = [
  'B.Tech CSE–AI Student',
  'Full-Stack Developer',
  'Problem Solver',
  'AI & Computer Vision Enthusiast',
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setRoleIndex((currentIndex) => (currentIndex + 1) % rotatingRoles.length);
    }, 2200);

    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <section id="home" className="relative overflow-hidden pt-24 pb-16 sm:pt-28"
      style={{ background: '#070c16', color: '#f4f7ff' }}>
      <div className="absolute inset-0 pointer-events-none opacity-[0.035]"
        style={{ backgroundImage: 'radial-gradient(circle, #8ca3c7 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
      <div className="absolute -top-32 left-1/4 h-96 w-96 rounded-full pointer-events-none opacity-[0.12] blur-3xl"
        style={{ background: 'radial-gradient(circle, #2563eb, transparent 70%)' }} />
      <div className="absolute top-20 right-0 h-96 w-96 rounded-full pointer-events-none opacity-[0.08] blur-3xl"
        style={{ background: 'radial-gradient(circle, #8b5cf6, transparent 70%)' }} />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium text-slate-300"
              style={{ background: 'rgba(15,23,42,0.78)', borderColor: '#263449' }}>
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Open to internships and opportunities
            </div>

            <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              Hi, I’m{' '}
              <span className="bg-gradient-to-r from-sky-400 via-blue-400 to-violet-400 bg-clip-text text-transparent">
                Kaveri Patil
              </span>
            </h1>
            <h2 className="mt-3 min-h-8 text-xl font-semibold text-slate-200 sm:text-2xl" aria-live="polite">
              <span
                key={rotatingRoles[roleIndex]}
                className="hero-role-text inline-block bg-gradient-to-r from-cyan-300 to-violet-300 bg-clip-text text-transparent"
              >
                {rotatingRoles[roleIndex]}
              </span>
            </h2>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base lg:mx-0 mx-auto">
              Studying at <span className="font-semibold text-cyan-300">Parul University</span> with an{' '}
              <span className="font-semibold text-white">8.37 CGPA</span>. I enjoy building practical web
              applications, exploring AI, and solving programming challenges.
            </p>

            <div className="mt-7 flex flex-wrap justify-center gap-3 lg:justify-start">
              <a href={RESUME_URL} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold text-white shadow-lg transition-all hover:-translate-y-0.5 hover:shadow-cyan-900/40"
                style={{ background: 'linear-gradient(110deg, #0891b2, #2563eb)' }}>
                <Download className="h-4 w-4" />
                View Resume
              </a>
              <a href="#projects"
                className="inline-flex items-center gap-2 rounded-xl border px-5 py-3 text-sm font-semibold text-slate-100 transition-colors hover:border-cyan-400/50 hover:bg-slate-900"
                style={{ background: 'rgba(15,23,42,0.75)', borderColor: '#263449' }}>
                View Projects
                <ArrowRight className="h-4 w-4" />
              </a>
              <a href={EMAIL_COMPOSE_URL} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border px-5 py-3 text-sm font-semibold text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-cyan-200"
                style={{ borderColor: '#263449' }}>
                <Mail className="h-4 w-4" />
                Email Me
              </a>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-2 lg:justify-start">
              {['Python', 'React', 'TypeScript', 'AI / ML', 'Problem solving'].map((skill) => (
                <a key={skill} href="#skills"
                  className="rounded-full border px-3 py-1.5 text-[11px] font-medium text-slate-300 transition-colors hover:border-cyan-400/40 hover:text-cyan-200"
                  style={{ background: 'rgba(15,23,42,0.70)', borderColor: '#263449' }}>
                  {skill}
                </a>
              ))}
            </div>

            <div className="mt-7 flex items-center justify-center gap-2 lg:justify-start">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border text-slate-400 transition-all hover:-translate-y-0.5 hover:border-cyan-400/40 hover:bg-slate-900 hover:text-cyan-200"
                  style={{ background: 'rgba(15,23,42,0.72)', borderColor: '#263449' }}>
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-sm px-3 py-4 lg:max-w-md">
            <div className="absolute inset-4 rounded-full opacity-40 blur-2xl"
              style={{ background: 'linear-gradient(135deg, #0891b2, #4338ca, #7c3aed)' }} />
            <div className="hero-spin-slow absolute inset-2 rounded-full p-[3px]"
              style={{ background: 'conic-gradient(from 0deg, #22d3ee, #6366f1, #a78bfa, #22d3ee)' }}>
              <div className="h-full w-full rounded-full" style={{ background: '#070c16' }} />
            </div>
            <div className="absolute inset-4 rounded-full border border-white/10" />
            <div className="relative mx-auto aspect-square w-full max-w-[360px] overflow-hidden rounded-full border-[6px] border-[#0b1220] shadow-2xl">
              <img
                src="https://i.postimg.cc/G3GShkF2/kaveri-photo.jpg"
                alt="Kaveri Suresh Patil"
                className="h-full w-full object-cover"
                style={{ objectPosition: 'center 30%' }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
              <div className="absolute inset-x-5 bottom-9 text-center">
                <p className="text-base font-bold text-white sm:text-lg">Kaveri Suresh Patil</p>
                <p className="mt-1 text-[11px] text-slate-300">Parul University · Computer Science &amp; AI</p>
              </div>
            </div>
            <div className="absolute left-0 top-[15%] inline-flex items-center gap-1.5 rounded-2xl border px-3 py-2 text-xs font-bold text-cyan-200 shadow-xl backdrop-blur"
              style={{ background: 'rgba(11,18,32,0.94)', borderColor: '#263449' }}>
              <Sparkles className="h-3.5 w-3.5" />
              B.Tech CSE–AI
            </div>
            <div className="absolute right-0 top-[15%] inline-flex items-center gap-1.5 rounded-2xl border px-3 py-2 text-xs font-bold text-cyan-200 shadow-xl backdrop-blur"
              style={{ background: 'rgba(11,18,32,0.94)', borderColor: '#263449' }}>
              <GraduationCap className="h-3.5 w-3.5" />
              2027 Batch
            </div>
            <div className="absolute bottom-[13%] right-0 rounded-2xl border px-3 py-2 text-xs font-bold text-white shadow-xl backdrop-blur"
              style={{ background: 'rgba(11,18,32,0.94)', borderColor: '#263449' }}>
              <Code2 className="mr-1.5 inline h-3.5 w-3.5 text-cyan-300" />
              8.37 CGPA
            </div>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {highlights.map((highlight) => {
            const Icon = highlight.icon;
            const accentClass = {
              cyan: 'text-cyan-300',
              amber: 'text-amber-300',
              blue: 'text-blue-400',
              violet: 'text-violet-400',
            }[highlight.accent];

            return (
              <div
                key={highlight.label}
                className="relative min-h-32 rounded-2xl border p-4 pr-16 transition-colors sm:p-5 sm:pr-16"
                style={{ background: 'rgba(12,19,33,0.90)', borderColor: '#1e293b' }}
              >
                <span className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-xl border border-slate-700/80 bg-slate-800/80">
                  <Icon className={`h-5 w-5 ${accentClass}`} aria-hidden="true" />
                </span>
                <p className={`text-2xl font-extrabold sm:text-3xl ${accentClass}`}>
                  {highlight.value}
                </p>
                <p className="mt-1 text-xs font-semibold text-slate-100">{highlight.label}</p>
                <p className="mt-1 text-[10px] text-slate-500">{highlight.detail}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

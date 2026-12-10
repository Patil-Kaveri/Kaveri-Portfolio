import { useEffect, useRef } from 'react';
import {
  ArrowRight,
  Award,
  Brain,
  Calendar,
  CheckCircle2,
  Code,
  GraduationCap,
  Lightbulb,
  Mail,
} from 'lucide-react';

const profileLinks = {
  leetcode: 'https://leetcode.com/u/Kaveripatil2004/',
  codechef: 'https://www.codechef.com/users/patilkaveri313',
};
const EMAIL_COMPOSE_URL = 'https://mail.google.com/mail/?view=cm&fs=1&to=patilkaveri313%40gmail.com';

const focusAreas = [
  { icon: Code, title: 'Full-Stack Development', description: 'React interfaces, Flask APIs, and MongoDB Atlas integrations.' },
  { icon: Brain, title: 'AI & Computer Vision', description: 'Exploring practical browser-based AI features with TensorFlow.js.' },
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
      { threshold: 0.05, rootMargin: '0px 0px -40px 0px' }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="py-24 relative overflow-hidden"
      style={{ background: '#070c16', color: '#f4f7ff' }}>
      <div className="absolute inset-0 pointer-events-none opacity-[0.035]"
        style={{ backgroundImage: 'radial-gradient(circle, #8ca3c7 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
      <div className="absolute top-0 right-0 h-96 w-96 rounded-full pointer-events-none opacity-[0.08] blur-3xl"
        style={{ background: 'radial-gradient(circle, #2563eb, transparent 70%)', transform: 'translate(30%, -30%)' }} />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="section-reveal text-center mb-12">
          <span className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[10px] font-semibold tracking-widest uppercase text-cyan-300"
            style={{ background: 'rgba(8,145,178,0.10)', borderColor: 'rgba(34,211,238,0.18)' }}>
            <Lightbulb className="w-3 h-3" />
            My profile
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            Passionate Developer <span className="bg-gradient-to-r from-sky-400 to-violet-400 bg-clip-text text-transparent">&amp; AI Enthusiast</span>
          </h2>
          <p className="mt-3 text-slate-400 max-w-2xl mx-auto text-sm">
            Final-year Computer Science &amp; Engineering (AI) student at Parul University.
          </p>
        </div>

        <div className="grid items-start gap-5 lg:grid-cols-[1.2fr_0.9fr]">
          <div className="space-y-4">
            <article className="section-reveal section-reveal-delay-1 rounded-2xl border p-6 sm:p-7"
              style={{ background: 'rgba(12,19,33,0.94)', borderColor: '#1e293b', boxShadow: '0 12px 35px rgba(0,0,0,0.16)' }}>
              <div className="flex items-center gap-3 mb-4">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg"
                  style={{ background: 'rgba(34,211,238,0.10)', color: '#67e8f9' }}>
                  <Code className="h-4 w-4" />
                </div>
                <h3 className="text-base font-bold text-white">Building practical solutions with technology</h3>
              </div>
              <p className="text-sm leading-6 text-slate-300">
                I’m a final-year B.Tech CSE–AI student at Parul University with an <strong className="text-cyan-300">8.37 CGPA</strong>.
                I enjoy turning ideas into useful web applications and exploring how AI can support real-world solutions.
              </p>
              <p className="mt-4 text-sm leading-6 text-slate-400">
                My recent work includes an AI-based online exam proctoring system and a full-stack lead generation platform.
                Through these projects, I’ve worked with React, TypeScript, TensorFlow.js, Flask, REST APIs, and MongoDB Atlas.
              </p>
            </article>

            <div className="grid gap-4 sm:grid-cols-2">
              {focusAreas.map((area, index) => (
                <article key={area.title}
                  className={`section-reveal section-reveal-delay-${index + 2} rounded-2xl border p-5 transition-colors hover:border-cyan-400/30`}
                  style={{ background: 'rgba(12,19,33,0.94)', borderColor: '#1e293b' }}>
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg"
                    style={{ background: index === 0 ? 'rgba(34,211,238,0.10)' : 'rgba(167,139,250,0.12)', color: index === 0 ? '#67e8f9' : '#c4b5fd' }}>
                    <area.icon className="h-4 w-4" />
                  </div>
                  <h3 className="mt-4 text-sm font-bold text-white">{area.title}</h3>
                  <p className="mt-2 text-xs leading-5 text-slate-400">{area.description}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <article className="section-reveal section-reveal-delay-2 rounded-2xl border p-5 sm:p-6"
              style={{ background: 'linear-gradient(145deg, #0d1728, #080e1a)', borderColor: 'rgba(34,211,238,0.22)' }}>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="rounded-full border px-3 py-1 text-[10px] font-semibold uppercase tracking-wide text-cyan-300"
                  style={{ background: 'rgba(8,145,178,0.10)', borderColor: 'rgba(34,211,238,0.18)' }}>
                  Current education
                </span>
                <span className="inline-flex items-center gap-1.5 text-[11px] text-slate-400">
                  <Calendar className="h-3 w-3" />
                  Expected graduation: 2027
                </span>
              </div>

              <div className="mt-5 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl"
                  style={{ background: 'rgba(34,211,238,0.10)', color: '#67e8f9' }}>
                  <GraduationCap className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">Parul University</h3>
                  <p className="text-xs text-slate-400">B.Tech · Computer Science &amp; Engineering (AI)</p>
                </div>
              </div>

              <div className="mt-5 rounded-xl border p-4" style={{ background: '#050914', borderColor: '#1e293b' }}>
                <p className="text-[10px] uppercase tracking-wider text-slate-500">Cumulative Grade Point Average</p>
                <div className="mt-2 flex items-center justify-between gap-3">
                  <span className="text-sm text-slate-300">Current CGPA</span>
                  <span className="rounded-lg border px-3 py-1.5 text-sm font-extrabold text-emerald-300"
                    style={{ background: 'rgba(16,185,129,0.10)', borderColor: 'rgba(16,185,129,0.22)' }}>
                    8.37
                  </span>
                </div>
              </div>

              <div className="mt-5">
                <p className="mb-3 text-[10px] font-semibold uppercase tracking-wider text-slate-500">Academic &amp; coding highlights</p>
                <ul className="space-y-2.5">
                  <li>
                    <a href={profileLinks.leetcode} target="_blank" rel="noopener noreferrer"
                      className="flex items-center gap-2 text-xs text-slate-300 transition-colors hover:text-cyan-200">
                      <CheckCircle2 className="h-3.5 w-3.5 flex-shrink-0 text-cyan-400" />
                      550 LeetCode problems solved · 14 badges earned
                      <ArrowRight className="ml-auto h-3 w-3 flex-shrink-0" />
                    </a>
                  </li>
                  <li>
                    <a href={profileLinks.codechef} target="_blank" rel="noopener noreferrer"
                      className="flex items-center gap-2 text-xs text-slate-300 transition-colors hover:text-cyan-200">
                      <CheckCircle2 className="h-3.5 w-3.5 flex-shrink-0 text-cyan-400" />
                      CodeChef Diamond Batch · 1,000 problems
                      <ArrowRight className="ml-auto h-3 w-3 flex-shrink-0" />
                    </a>
                  </li>
                  <li className="flex items-center gap-2 text-xs text-slate-300">
                    <CheckCircle2 className="h-3.5 w-3.5 flex-shrink-0 text-cyan-400" />
                    CodeChef Diamond 100-day coding streak
                  </li>
                </ul>
              </div>
            </article>

            <div className="section-reveal section-reveal-delay-3 flex flex-wrap items-center justify-between gap-4 rounded-2xl border p-4 sm:px-5"
              style={{ background: 'rgba(12,19,33,0.94)', borderColor: '#1e293b' }}>
              <div>
                <p className="text-[10px] uppercase tracking-wider text-slate-500">Current focus</p>
                <p className="mt-1 text-sm font-semibold text-white">AI, software development &amp; backend systems</p>
              </div>
              <a href={EMAIL_COMPOSE_URL} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-cyan-400/40 hover:text-cyan-200"
                style={{ background: '#111c2c', borderColor: '#263449' }}>
                <Mail className="h-3.5 w-3.5" />
                Get in touch
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Award,
  BarChart3,
  CheckCircle2,
  Cloud,
  Code2,
  ExternalLink,
  Globe2,
  Network,
  ShieldCheck,
} from 'lucide-react';

const certificates = [
  {
    title: 'Introduction to Internet of Things',
    issuer: 'NPTEL',
    category: 'IoT & Networking',
    icon: Globe2,
    credentialId: 'NPTEL26CS161MANUAL0010369',
    url: 'https://drive.google.com/file/d/1q17T4nHGJQrILmu3BEabHQrSMOT3h8HW/view',
    skills: ['Internet of Things (IoT)', 'IoT Architecture', 'Smart Devices', 'Connected Systems'],
  },
  {
    title: 'Design and Analysis of Algorithms',
    issuer: 'CodeTantra',
    category: 'Programming & DSA',
    icon: Code2,
    credentialId: 'CT1941-uNPxBT1-c1F',
    skills: ['Data Structures and Algorithms', 'Algorithm Design', 'Complexity Analysis', 'Problem Solving'],
  },
  {
    title: 'Ultimate AWS Certified Cloud Practitioner CLF-C02 (2025)',
    issuer: 'Udemy',
    category: 'Cloud',
    icon: Cloud,
    credentialId: 'UC-43c7b334-c4b1-43fb-85b8-15dcedf14baa',
    url: 'https://ude.my/UC-43c7b334-c4b1-43fb-85b8-15dcedf14baa',
    skills: ['AWS Cloud Fundamentals', 'Cloud Computing', 'AWS Core Services', 'Cloud Security'],
  },
  {
    title: 'AWS Academy Cloud Foundations',
    issuer: 'AWS Academy',
    category: 'Cloud',
    icon: Cloud,
    url: 'https://www.credly.com/go/xB1jFKIt',
    skills: ['Amazon Web Services', 'Cloud Infrastructure', 'Cloud Computing', 'AWS Core Services'],
  },
  {
    title: 'Python for Beginners',
    issuer: 'Simplilearn SkillUp',
    category: 'Programming & DSA',
    icon: Code2,
    credentialId: '9716471',
    url: 'https://simpli-web.app.link/e/NVKJEQgYK8b',
    skills: ['Python Programming', 'Programming Fundamentals', 'Conditional Statements', 'Loops and Functions'],
  },
  {
    title: 'Data Analytics Job Simulation',
    issuer: 'Deloitte · Forage',
    category: 'Job Simulations',
    icon: BarChart3,
    skills: ['Data Analytics', 'Data Visualization', 'Analytical Thinking', 'Business Insights'],
  },
  {
    title: 'Advanced Software Engineering Job Simulation',
    issuer: 'Walmart Global Tech · Forage',
    category: 'Job Simulations',
    icon: Code2,
    skills: ['Software Engineering', 'Software Development', 'Problem Solving', 'Technical Analysis'],
  },
  {
    title: 'Computer Networks and Internet Protocol',
    issuer: 'NPTEL',
    category: 'IoT & Networking',
    icon: Network,
    credentialId: 'NPTEL25CS15S1259702831',
    url: 'https://archive.nptel.ac.in/content/noc/NOC25/SEM1/Ecertificates/106/noc25-cs15/Course/NPTEL25CS15S125970283104267769.pdf',
    skills: ['Computer Networking', 'Internet Protocol (IP)', 'Network Architecture', 'Network Communication'],
  },
];

const categories = ['All', 'Cloud', 'Programming & DSA', 'IoT & Networking', 'Job Simulations'] as const;
type CertificateCategory = (typeof categories)[number];

export default function Certificates() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeCategory, setActiveCategory] = useState<CertificateCategory>('All');

  const visibleCertificates = useMemo(
    () =>
      certificates.filter((certificate) => (
        activeCategory === 'All' || certificate.category === activeCategory
      )),
    [activeCategory]
  );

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
    <section id="certifications" ref={sectionRef} className="py-24 relative overflow-hidden"
      style={{ background: '#070c16', color: '#f4f7ff' }}>
      <div className="absolute inset-0 pointer-events-none opacity-[0.035]"
        style={{ backgroundImage: 'radial-gradient(circle, #8ca3c7 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="section-reveal text-center mb-10">
          <span className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[10px] font-semibold tracking-widest uppercase"
            style={{ color: '#c4b5fd', background: 'rgba(139,92,246,0.10)', borderColor: 'rgba(167,139,250,0.22)' }}>
            <Award className="w-3 h-3" />
            Learning milestones
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            Certificates <span className="bg-gradient-to-r from-sky-400 to-violet-400 bg-clip-text text-transparent">&amp; Credentials</span>
          </h2>
          <p className="mt-3 text-slate-400 max-w-2xl mx-auto text-sm">
            Course certificates and job simulations across cloud computing, programming, networking, and analytics.
          </p>
        </div>

        <div className="section-reveal flex flex-wrap justify-center gap-2 mb-7" role="group" aria-label="Filter certificates by category">
          {categories.map((category) => {
            const isActive = activeCategory === category;

            return (
              <button key={category} type="button" aria-pressed={isActive}
                onClick={() => setActiveCategory(category)}
                className={`rounded-full border px-4 py-2 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 ${
                  isActive ? 'text-white' : 'text-slate-400 hover:text-white'
                }`}
                style={isActive
                  ? { background: 'linear-gradient(135deg, #7c3aed, #2563eb)', borderColor: 'transparent' }
                  : { background: '#0b1220', borderColor: '#1e293b' }}>
                {category}
              </button>
            );
          })}
        </div>

        <p className="section-reveal mb-4 text-center text-xs text-slate-500">
          Showing {visibleCertificates.length} {visibleCertificates.length === 1 ? 'credential' : 'credentials'}
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleCertificates.map((certificate, index) => (
            <article key={certificate.title}
              className={`section-reveal section-reveal-delay-${Math.min((index % 3) + 1, 4)} group flex h-full flex-col rounded-2xl border p-5 transition-all duration-300 hover:-translate-y-1 hover:border-violet-400/40 hover:shadow-2xl`}
              style={{ background: 'rgba(12,19,33,0.94)', borderColor: '#1e293b', boxShadow: '0 8px 26px rgba(0,0,0,0.14)' }}>
              <div className="flex items-start justify-between gap-3">
                <span className="rounded-full border px-2.5 py-1 text-[10px] font-semibold text-violet-200"
                  style={{ background: 'rgba(139,92,246,0.12)', borderColor: 'rgba(167,139,250,0.24)' }}>
                  {certificate.issuer}
                </span>
                <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg"
                  style={{ background: 'rgba(139,92,246,0.12)', color: '#c4b5fd' }}>
                  <certificate.icon className="h-4 w-4" />
                </span>
              </div>

              <h3 className="mt-4 text-base font-bold leading-snug text-white">{certificate.title}</h3>
              <p className="mt-2 text-[11px] text-slate-400">Issued by {certificate.issuer}</p>

              <ul className="mt-4 flex-1 space-y-1.5">
                {certificate.skills.map((skill) => (
                  <li key={skill} className="flex items-start gap-2 text-xs text-slate-300">
                    <CheckCircle2 className="mt-0.5 h-3 w-3 flex-shrink-0 text-violet-400" />
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>

              {certificate.credentialId && (
                <div className="mt-4 rounded-lg border px-3 py-2"
                  style={{ background: '#080e1a', borderColor: '#1e293b' }}>
                  <p className="text-[9px] uppercase tracking-wider text-slate-500">Credential ID</p>
                  <p className="mt-1 break-all font-mono text-[10px] text-slate-300">{certificate.credentialId}</p>
                </div>
              )}

              <div className="mt-4 border-t pt-3" style={{ borderColor: '#1e293b' }}>
                {certificate.url ? (
                  <a href={certificate.url} target="_blank" rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-lg border px-3 py-2.5 text-xs font-semibold text-violet-200 transition-colors hover:border-violet-400/40 hover:bg-violet-500/10">
                    View Certificate
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <span className="flex items-center gap-2 px-1 py-2.5 text-xs text-slate-500">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Verification link not provided
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

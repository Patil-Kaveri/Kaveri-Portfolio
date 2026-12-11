import { useEffect, useRef } from 'react';
import {
  Award,
  CalendarCheck,
  Code2,
  ExternalLink,
  Flame,
  Github,
  Linkedin,
  Trophy,
} from 'lucide-react';
import { SiCodechef, SiLeetcode } from 'react-icons/si';

const profileLinks = {
  leetcode: 'https://leetcode.com/u/Kaveripatil2004/',
  codechef: 'https://www.codechef.com/users/patilkaveri313',
  codeforces: 'https://codeforces.com/profile/patilkaveri313',
  github: 'https://github.com/Patil-Kaveri',
  linkedin: 'https://www.linkedin.com/in/kaveri-patil-72692233b/',
};

const codechefAchievements = [
  { icon: Award, tier: 'Diamond Batch', detail: '1,000 problems' },
  { icon: Flame, tier: 'Gold', detail: '50-day streak' },
  { icon: CalendarCheck, tier: 'Diamond', detail: '100-day coding streak' },
];

const codechefCertificates = [
  {
    title: 'Amazon Coding Interview Questions',
    url: 'https://www.codechef.com/certificates/public/0c274ef',
  },
  {
    title: 'TCS Codevita Problems',
    url: 'https://www.codechef.com/certificates/public/a696770',
  },
  {
    title: 'Build with Flask: Web Development for Beginners',
    url: 'https://www.codechef.com/certificates/public/6a7c3ae',
  },
  {
    title: '500 Difficulty Rating',
    url: 'https://www.codechef.com/certificates/public/e9233d4',
  },
  {
    title: 'Practice Go',
    url: 'https://www.codechef.com/certificates/public/abad441',
  },
];

const cardStyle = {
  background: 'rgba(12,19,33,0.94)',
  borderColor: '#1e293b',
  boxShadow: '0 8px 26px rgba(0,0,0,0.16)',
};

const statStyle = {
  background: '#050914',
  borderColor: '#1e293b',
};

export default function CodingProfiles() {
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
    <section id="coding" ref={sectionRef} className="py-24 relative overflow-hidden"
      style={{ background: '#070c16', color: '#f4f7ff' }}>
      <div className="absolute inset-0 pointer-events-none opacity-[0.035]"
        style={{ backgroundImage: 'radial-gradient(circle, #8ca3c7 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
      <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full pointer-events-none opacity-[0.08] blur-3xl"
        style={{ background: 'radial-gradient(circle, #d99a22, transparent 70%)', transform: 'translate(-30%, 35%)' }} />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="section-reveal text-center mb-12">
          <span className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[10px] font-semibold tracking-widest uppercase"
            style={{ color: '#fbbf24', background: 'rgba(245,158,11,0.09)', borderColor: 'rgba(245,158,11,0.22)' }}>
            <Trophy className="w-3 h-3" />
            Algorithmic excellence
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            Competitive <span className="bg-gradient-to-r from-amber-300 to-orange-500 bg-clip-text text-transparent">Programming</span> &amp; DSA
          </h2>
          <p className="mt-3 text-slate-400 max-w-2xl mx-auto text-sm">
            550 problems solved on LeetCode, with contest stats and consistent practice milestones across platforms.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-5">
          <article className="section-reveal section-reveal-delay-1 group rounded-2xl border p-5 sm:p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-amber-400/40 hover:shadow-2xl"
            style={cardStyle}>
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center border"
                  style={{ background: 'rgba(245,158,11,0.10)', borderColor: 'rgba(245,158,11,0.20)', color: '#fbbf24' }}>
                  <SiLeetcode className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-white">LeetCode</h3>
                  <p className="text-[11px] text-slate-400">Kaveripatil2004 · Problem solving</p>
                </div>
              </div>
              <a href={profileLinks.leetcode} target="_blank" rel="noopener noreferrer"
                aria-label="Visit Kaveri's LeetCode profile"
                className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-slate-800 hover:text-amber-300">
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>

            <div className="grid grid-cols-2 gap-2 rounded-xl border p-3 sm:p-3.5" style={statStyle}>
              {[
                { label: 'Problems solved', value: '550' },
                { label: 'Badges earned', value: '14' },
                { label: 'Contest rating', value: '1,694' },
                { label: 'Rank', value: '#187,964' },
              ].map((stat, index) => (
                <div key={stat.label} className={`p-1.5 ${index > 1 ? 'border-t border-slate-800 pt-3' : ''}`}>
                  <p className="text-[9px] uppercase tracking-wider text-slate-500">{stat.label}</p>
                  <p className={`mt-1 text-lg font-extrabold ${index === 0 || index === 2 ? 'text-amber-300' : 'text-white'}`}>
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>

            <a href={profileLinks.leetcode} target="_blank" rel="noopener noreferrer"
              className="mt-4 block overflow-hidden rounded-xl border"
              style={{ background: '#080e1a', borderColor: '#1e293b' }}
              aria-label="Open Kaveri's LeetCode badge list">
              <img
                src="/badges/leetcode-badge-list.png"
                alt="LeetCode badges earned"
                className="mx-auto h-[150px] w-full rounded-xl object-contain"
              />
            </a>

            <p className="mt-4 text-xs leading-relaxed text-slate-400">
              Practice progress, earned badges, and current contest standing.
            </p>
            <a href={profileLinks.leetcode} target="_blank" rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-amber-300 transition-colors hover:text-amber-200">
              Verify LeetCode profile <ExternalLink className="w-3 h-3" />
            </a>
          </article>

          <article className="section-reveal section-reveal-delay-2 group rounded-2xl border p-5 sm:p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-amber-400/40 hover:shadow-2xl"
            style={{ ...cardStyle, borderColor: 'rgba(245,158,11,0.25)' }}>
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center border"
                  style={{ background: 'rgba(245,158,11,0.10)', borderColor: 'rgba(245,158,11,0.20)', color: '#fbbf24' }}>
                  <SiCodechef className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-white">CodeChef</h3>
                  <p className="text-[11px] text-slate-400">patilkaveri313 · Practice milestones</p>
                </div>
              </div>
              <a href={profileLinks.codechef} target="_blank" rel="noopener noreferrer"
                aria-label="Visit Kaveri's CodeChef profile"
                className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-slate-800 hover:text-amber-300">
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>

            <p className="mb-3 text-[10px] uppercase tracking-wider text-slate-500">Achievements</p>
            <div className="space-y-2.5">
              {codechefAchievements.map((achievement) => (
                <div key={achievement.detail} className="flex items-center gap-3 rounded-xl border p-3"
                  style={{ background: '#080e1a', borderColor: '#1e293b' }}>
                  <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg"
                    style={{ background: 'rgba(245,158,11,0.10)', color: '#fbbf24' }}>
                    <achievement.icon className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-100">{achievement.tier}</p>
                    <p className="text-xs text-slate-400">{achievement.detail}</p>
                  </div>
                  <Trophy className="ml-auto w-4 h-4 flex-shrink-0 text-amber-400/70" />
                </div>
              ))}
            </div>

            <a href={profileLinks.codechef} target="_blank" rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-amber-300 transition-colors hover:text-amber-200">
              Verify CodeChef profile <ExternalLink className="w-3 h-3" />
            </a>
          </article>

          <article className="section-reveal section-reveal-delay-3 group rounded-2xl border p-5 sm:p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-amber-400/40 hover:shadow-2xl"
            style={cardStyle}>
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center border"
                  style={{ background: 'rgba(245,158,11,0.10)', borderColor: 'rgba(245,158,11,0.20)', color: '#fbbf24' }}>
                  <Code2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-white">Codeforces</h3>
                  <p className="text-[11px] text-slate-400">patilkaveri313 · Active profile</p>
                </div>
              </div>
              <a href={profileLinks.codeforces} target="_blank" rel="noopener noreferrer"
                aria-label="Visit Kaveri's Codeforces profile"
                className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-slate-800 hover:text-amber-300">
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>

            <div className="grid grid-cols-2 gap-2 rounded-xl border p-3 sm:p-3.5" style={statStyle}>
              <div className="p-1.5">
                <p className="text-[9px] uppercase tracking-wider text-slate-500">Current rating</p>
                <p className="mt-1 text-xl font-extrabold text-amber-300">1,694</p>
              </div>
              <div className="border-l border-slate-800 p-1.5 pl-3">
                <p className="text-[9px] uppercase tracking-wider text-slate-500">Ranking</p>
                <p className="mt-1 text-base font-extrabold text-white">#129,881</p>
                <p className="text-[10px] text-slate-500">of 894,850</p>
              </div>
            </div>

            <p className="mt-4 text-xs leading-relaxed text-slate-400">
              Current contest rating and profile ranking.
            </p>
            <a href={profileLinks.codeforces} target="_blank" rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-amber-300 transition-colors hover:text-amber-200">
              Verify Codeforces profile <ExternalLink className="w-3 h-3" />
            </a>
          </article>
        </div>

        <div className="section-reveal section-reveal-delay-2 mt-5">
          <article className="rounded-2xl border p-5 sm:p-6"
            style={{ background: 'linear-gradient(120deg, #0d1524, #080d18)', borderColor: '#1e293b' }}>
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border"
                style={{ background: 'rgba(245,158,11,0.10)', borderColor: 'rgba(245,158,11,0.20)', color: '#fbbf24' }}>
                <SiCodechef className="h-5 w-5" />
              </div>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-widest text-amber-300">CodeChef certificates</p>
                <h3 className="mt-1 text-lg font-bold text-white">Completed courses &amp; practice milestones</h3>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {codechefCertificates.map((certificate) => (
                <a key={certificate.url} href={certificate.url} target="_blank" rel="noopener noreferrer"
                  className="group flex min-h-20 items-center gap-3 rounded-xl border p-4 transition-all duration-300 hover:-translate-y-1 hover:border-amber-400/40"
                  style={{ background: '#080e1a', borderColor: '#1e293b' }}>
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg"
                    style={{ background: 'rgba(245,158,11,0.10)', color: '#fbbf24' }}>
                    <Award className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-bold leading-snug text-slate-100">{certificate.title}</p>
                    <p className="mt-1 text-[11px] text-slate-500">CodeChef Certificate</p>
                  </div>
                  <ExternalLink className="h-4 w-4 flex-shrink-0 text-slate-500 transition-colors group-hover:text-amber-300" />
                </a>
              ))}
            </div>
          </article>
        </div>

        <div className="section-reveal section-reveal-delay-2 mt-5 grid gap-5 lg:grid-cols-[1.4fr_1fr]">
          <div className="rounded-2xl border p-5 sm:p-6"
            style={{ background: 'linear-gradient(120deg, #0d1524, #080d18)', borderColor: '#1e293b' }}>
            <p className="text-[10px] font-semibold uppercase tracking-widest text-cyan-300">
              <Code2 className="mr-1.5 inline h-3.5 w-3.5" />
              Consistent practice
            </p>
            <h3 className="mt-2 text-lg font-bold text-white">
              Building stronger problem-solving fundamentals.
            </h3>
            <p className="mt-2 max-w-xl text-xs leading-relaxed text-slate-400">
              I use coding challenges to practice algorithmic thinking, work through data-structure problems,
              and maintain a steady learning routine.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            <a href={profileLinks.github} target="_blank" rel="noopener noreferrer"
              className="group flex items-center gap-3 rounded-2xl border p-4 transition-colors hover:border-amber-400/30"
              style={{ background: '#0b1220', borderColor: '#1e293b' }}>
              <Github className="h-5 w-5 flex-shrink-0 text-slate-300" />
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-bold text-white">GitHub</span>
                <span className="block text-xs text-slate-400">Repositories &amp; coding contributions</span>
              </span>
              <ExternalLink className="h-4 w-4 flex-shrink-0 text-slate-500 group-hover:text-amber-300" />
            </a>
            <a href={profileLinks.linkedin} target="_blank" rel="noopener noreferrer"
              className="group flex items-center gap-3 rounded-2xl border p-4 transition-colors hover:border-amber-400/30"
              style={{ background: '#0b1220', borderColor: '#1e293b' }}>
              <Linkedin className="h-5 w-5 flex-shrink-0 text-slate-300" />
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-bold text-white">LinkedIn</span>
                <span className="block text-xs text-slate-400">Professional profile</span>
              </span>
              <ExternalLink className="h-4 w-4 flex-shrink-0 text-slate-500 group-hover:text-amber-300" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

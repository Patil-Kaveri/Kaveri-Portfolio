import { useEffect, useMemo, useRef, useState } from 'react';
import { Search } from 'lucide-react';

const skillGroups = [
  { title: 'Languages', skills: ['Python', 'C++', 'Java', 'JavaScript', 'TypeScript'] },
  {
    title: 'Frameworks & Libraries',
    skills: ['React', 'Next.js', 'Node.js', 'Express.js', 'FastAPI', 'Django', 'Flask', 'TensorFlow.js'],
  },
  {
    title: 'AI & Computer Vision',
    skills: ['Computer Vision', 'OpenCV', 'Face Detection', 'Audio Monitoring'],
  },
  {
    title: 'Databases & Storage',
    skills: ['MongoDB Atlas', 'MySQL', 'SQLite', 'PostgreSQL', 'Cloudinary'],
  },
  {
    title: 'Web & APIs',
    skills: ['HTML5', 'CSS3', 'Tailwind CSS', 'REST APIs', 'JWT', 'OAuth 2.0'],
  },
  {
    title: 'Cloud & Systems',
    skills: ['AWS', 'Linux', 'Computer Networks', 'Git & GitHub', 'Postman', 'VS Code'],
  },
  {
    title: 'Data Structures & Algorithms',
    skills: ['Data Structures', 'Algorithms', 'Problem Solving', 'Time & Space Complexity'],
  },
  {
    title: 'Professional Skills',
    skills: ['Communication', 'Teamwork', 'Problem-solving', 'Critical Thinking', 'Adaptability'],
  },
] as const;

type SkillCategory = (typeof skillGroups)[number]['title'];
type CategoryFilter = 'All' | SkillCategory;

const categories: CategoryFilter[] = ['All', ...skillGroups.map(({ title }) => title)];
const skills = skillGroups.flatMap(({ title, skills: groupSkills }) =>
  groupSkills.map((name) => ({ name, category: title }))
);

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const visibleSkills = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return skills.filter((skill) => {
      const matchesCategory = activeCategory === 'All' || skill.category === activeCategory;
      const matchesQuery =
        !query || skill.name.toLowerCase().includes(query) || skill.category.toLowerCase().includes(query);

      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, searchQuery]);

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
    <section
      id="skills"
      ref={sectionRef}
      className="py-24 relative overflow-hidden"
      style={{ background: '#070c16', color: '#f4f7ff' }}
    >
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.035]"
        style={{
          backgroundImage: 'radial-gradient(circle, #8ca3c7 1px, transparent 1px)',
          backgroundSize: '30px 30px',
        }}
      />
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[36rem] h-72 rounded-full pointer-events-none opacity-[0.10] blur-3xl"
        style={{ background: 'radial-gradient(circle, #3978ff, transparent 70%)' }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="section-reveal text-center mb-12">
          <span className="inline-block text-xs font-semibold tracking-widest uppercase mb-3 text-cyan-300">
            My toolkit
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            Skills <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-violet-400 bg-clip-text text-transparent">&amp; Technologies</span>
          </h2>
          <p className="mt-4 text-slate-400 max-w-2xl mx-auto text-sm">
            Technologies and capabilities I’ve worked with across projects, coursework, and problem-solving.
          </p>
        </div>

        <div className="section-reveal flex flex-col xl:flex-row xl:items-center gap-4 mb-7">
          <div
            className="flex-1 flex flex-wrap items-center gap-1 rounded-2xl border p-1.5"
            style={{ background: 'rgba(15,23,42,0.82)', borderColor: '#1e293b' }}
            role="group"
            aria-label="Filter skills by category"
          >
            {categories.map((category) => {
              const isActive = activeCategory === category;

              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`flex-shrink-0 rounded-xl px-3 py-2 text-xs font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                    isActive ? 'text-white shadow-md' : 'text-slate-400 hover:text-white hover:bg-slate-800'
                  }`}
                  style={isActive ? { background: 'linear-gradient(135deg, #0891b2, #2563eb)' } : undefined}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <label
            className="flex items-center gap-2 rounded-xl border px-3.5 py-2.5 xl:w-64"
            style={{ background: 'rgba(15,23,42,0.82)', borderColor: '#1e293b' }}
          >
            <Search className="w-4 h-4 flex-shrink-0 text-slate-500" aria-hidden="true" />
            <span className="sr-only">Search skills</span>
            <input
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search skills..."
              className="w-full bg-transparent text-xs text-white placeholder:text-slate-500 outline-none"
            />
          </label>
        </div>

        <div className="flex items-center justify-between mb-4 text-xs text-slate-500">
          <span>{visibleSkills.length} skills</span>
          {searchQuery && <span>Matching “{searchQuery}”</span>}
        </div>

        {visibleSkills.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3">
            {visibleSkills.map((skill) => (
              <article
                key={skill.name}
                className="group min-h-28 rounded-2xl border p-3.5 transition-all duration-200 hover:-translate-y-1 hover:border-cyan-500/50 hover:bg-slate-900"
                style={{ background: 'rgba(12,19,33,0.92)', borderColor: '#1e293b' }}
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="inline-flex max-w-[85%] truncate rounded-md px-2 py-1 text-[10px] font-medium text-cyan-200"
                    style={{ background: 'rgba(34,211,238,0.10)' }}>
                    {skill.category}
                  </span>
                  <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-emerald-400" aria-hidden="true" />
                </div>
                <h3 className="mt-3 text-sm font-semibold text-slate-100 group-hover:text-cyan-200 transition-colors">
                  {skill.name}
                </h3>
                <div className="mt-3 border-t pt-2 text-[10px] text-slate-500" style={{ borderColor: '#1e293b' }}>
                  {skill.category === 'Professional Skills' ? 'Professional skill' : 'Technology'}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border p-10 text-center text-sm text-slate-400"
            style={{ background: 'rgba(12,19,33,0.92)', borderColor: '#1e293b' }}>
            No skills match your search. Try another term or choose a different category.
          </div>
        )}
      </div>
    </section>
  );
}

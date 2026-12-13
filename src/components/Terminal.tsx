import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent, type ReactNode } from 'react';
import { ArrowRight, ExternalLink, RotateCcw, Terminal as TerminalIcon } from 'lucide-react';

interface CommandEntry {
  id: number;
  command: string;
  output: ReactNode;
  isError?: boolean;
}

const projectLinks = [
  {
    name: 'AI-Based Online Exam Proctoring System',
    github: 'https://github.com/Patil-Kaveri/Exam-Proctoring-System',
    demo: 'https://exam-proctoring-system-seven.vercel.app/',
  },
  {
    name: 'AI Lead Generation System',
    github: 'https://github.com/Patil-Kaveri/AI-Lead-Generation-System',
    demo: 'https://ai-lead-generation-system-kaveri.vercel.app/',
  },
];

const profileLinks = {
  leetcode: 'https://leetcode.com/u/Kaveripatil2004/',
  codechef: 'https://www.codechef.com/users/patilkaveri313',
  codeforces: 'https://codeforces.com/profile/patilkaveri313',
  github: 'https://github.com/Patil-Kaveri',
  linkedin: 'https://www.linkedin.com/in/kaveri-patil-72692233b/',
};

const commandExamples = ['help', 'skills', 'projects', 'coding', 'contact'];

export default function Terminal() {
  const sectionRef = useRef<HTMLElement>(null);
  const outputRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const nextId = useRef(1);
  const [command, setCommand] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [entries, setEntries] = useState<CommandEntry[]>([
    {
      id: 0,
      command: '',
      output: (
        <div className="space-y-1">
          <p className="text-emerald-300">Welcome to Kaveri Patil&apos;s interactive portfolio shell.</p>
          <p className="text-slate-300">
            Type <code className="text-cyan-300">help</code> to view available commands, or try{' '}
            <code className="text-cyan-300">skills</code>.
          </p>
        </div>
      ),
    },
  ]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      (observations) => {
        observations.forEach((observation) => {
          if (observation.isIntersecting) {
            section.querySelectorAll('.section-reveal').forEach((element) => {
              element.classList.add('visible');
            });
          }
        });
      },
      { threshold: 0.05, rootMargin: '0px 0px -40px 0px' }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const output = outputRef.current;
    if (output) output.scrollTop = output.scrollHeight;
  }, [entries]);

  const getOutput = (name: string): { output: ReactNode; isError?: boolean } => {
    switch (name) {
      case 'help':
        return {
          output: (
            <div>
              <p className="text-emerald-300 mb-2">Available commands</p>
              <div className="grid sm:grid-cols-2 gap-x-8 gap-y-1">
                {[
                  ['about', 'A little about me'],
                  ['skills', 'Languages and technical skills'],
                  ['projects', 'Featured projects and links'],
                  ['coding', 'Competitive programming stats'],
                  ['contact', 'Email and professional profiles'],
                  ['hire', 'Get in touch about an opportunity'],
                  ['clear', 'Clear the terminal output'],
                ].map(([commandName, description]) => (
                  <p key={commandName}>
                    <code className="text-cyan-300">{commandName}</code>
                    <span className="text-slate-500"> — {description}</span>
                  </p>
                ))}
              </div>
            </div>
          ),
        };
      case 'about':
      case 'whoami':
        return {
          output: (
            <p className="text-slate-300 leading-relaxed">
              I’m Kaveri Patil, a fourth-year B.Tech Computer Science &amp; Engineering (AI) student at
              Parul University, expected to graduate in 2027. I enjoy building practical web and AI projects.
            </p>
          ),
        };
      case 'skills':
        return {
          output: (
            <div className="space-y-1">
              <p><span className="text-violet-300">Languages:</span> Python, C++, Java, JavaScript, TypeScript</p>
              <p><span className="text-violet-300">Frameworks:</span> React, Next.js, Node.js, Express.js, FastAPI, Django, Flask</p>
              <p><span className="text-violet-300">AI:</span> TensorFlow.js, Computer Vision, OpenCV, face detection, audio monitoring</p>
              <p><span className="text-violet-300">Data &amp; storage:</span> MongoDB Atlas, MySQL, SQLite, PostgreSQL, Cloudinary</p>
              <p><span className="text-violet-300">Web &amp; security:</span> HTML5, CSS3, Tailwind CSS, REST APIs, JWT, OAuth 2.0</p>
              <p><span className="text-violet-300">Cloud &amp; systems:</span> AWS, Linux, Computer Networks, Git, Postman, VS Code</p>
              <p><span className="text-violet-300">Core CS:</span> Data Structures and Algorithms</p>
            </div>
          ),
        };
      case 'projects':
        return {
          output: (
            <div className="space-y-3">
              {projectLinks.map((project) => (
                <div key={project.name}>
                  <p className="text-slate-100 font-semibold">{project.name}</p>
                  <div className="flex flex-wrap gap-x-4 gap-y-1 mt-1">
                    <a className="inline-flex items-center gap-1 text-cyan-300 hover:text-cyan-200 underline underline-offset-2"
                      href={project.demo} target="_blank" rel="noopener noreferrer">
                      Live demo <ExternalLink className="w-3 h-3" />
                    </a>
                    <a className="inline-flex items-center gap-1 text-cyan-300 hover:text-cyan-200 underline underline-offset-2"
                      href={project.github} target="_blank" rel="noopener noreferrer">
                      GitHub repository <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          ),
        };
      case 'coding':
      case 'dsa':
      case 'achievements':
        return {
          output: (
            <div className="space-y-1">
              <p>LeetCode: 550 problems solved · 14 badges · rating 1,694 · rank #187,964</p>
              <p>CodeChef: Diamond 1,000 Problems · Gold 50-Day Streak · Diamond 100-Day Coding Streak</p>
              <p>Codeforces: rating 1,694 · rank #129,881 of 894,850</p>
              <div className="flex flex-wrap gap-x-4 gap-y-1 pt-1">
                {[
                  ['LeetCode', profileLinks.leetcode],
                  ['CodeChef', profileLinks.codechef],
                  ['Codeforces', profileLinks.codeforces],
                ].map(([label, href]) => (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-cyan-300 hover:text-cyan-200 underline underline-offset-2">
                    {label} <ExternalLink className="w-3 h-3" />
                  </a>
                ))}
              </div>
            </div>
          ),
        };
      case 'contact':
        return {
          output: (
            <div className="space-y-1">
              <p>Email: <a className="text-cyan-300 hover:underline" href="mailto:patilkaveri313@gmail.com">patilkaveri313@gmail.com</a></p>
              <p>LinkedIn: <a className="text-cyan-300 hover:underline" href={profileLinks.linkedin} target="_blank" rel="noopener noreferrer">kaveri-patil-72692233b</a></p>
              <p>GitHub: <a className="text-cyan-300 hover:underline" href={profileLinks.github} target="_blank" rel="noopener noreferrer">Patil-Kaveri</a></p>
            </div>
          ),
        };
      case 'hire':
        return {
          output: (
            <div>
              <p className="text-emerald-300 font-semibold">Let’s build something together.</p>
              <p className="text-slate-300 mt-1">Use the link below to reach out about an opportunity.</p>
              <a href="#contact"
                className="mt-3 inline-flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-emerald-300"
                style={{ background: '#34d399' }}>
                Contact Kaveri <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          ),
        };
      default:
        return {
          isError: true,
          output: (
            <p className="text-rose-300">
              Command “{name}” not found. Type <code>help</code> to see available commands.
            </p>
          ),
        };
    }
  };

  const runCommand = (rawCommand: string) => {
    const trimmedCommand = rawCommand.trim();
    if (!trimmedCommand) return;

    const [name] = trimmedCommand.toLowerCase().split(/\s+/);
    setHistory((previous) =>
      previous[previous.length - 1] === trimmedCommand ? previous : [...previous, trimmedCommand]
    );
    setHistoryIndex(-1);
    setCommand('');

    if (name === 'clear') {
      setEntries([]);
      return;
    }

    const result = getOutput(name);
    setEntries((previous) => [
      ...previous,
      { id: nextId.current++, command: trimmedCommand, ...result },
    ]);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    runCommand(command);
  };

  const handleInputKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowUp' && history.length > 0) {
      event.preventDefault();
      const nextIndex = historyIndex < 0 ? history.length - 1 : Math.max(0, historyIndex - 1);
      setHistoryIndex(nextIndex);
      setCommand(history[nextIndex]);
    } else if (event.key === 'ArrowDown' && historyIndex >= 0) {
      event.preventDefault();
      const nextIndex = historyIndex + 1;
      if (nextIndex >= history.length) {
        setHistoryIndex(-1);
        setCommand('');
      } else {
        setHistoryIndex(nextIndex);
        setCommand(history[nextIndex]);
      }
    }
  };

  return (
    <section id="terminal" ref={sectionRef} className="py-24 relative overflow-hidden"
      style={{ background: '#070c16', color: '#f4f7ff' }}>
      <div className="absolute inset-0 pointer-events-none opacity-[0.035]"
        style={{ backgroundImage: 'radial-gradient(circle, #8ca3c7 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="section-reveal text-center mb-10">
          <span className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[10px] font-semibold tracking-widest uppercase text-cyan-300"
            style={{ background: 'rgba(8,145,178,0.12)', borderColor: 'rgba(34,211,238,0.18)' }}>
            <TerminalIcon className="w-3 h-3" />
            Developer console
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            Interactive <span className="bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-transparent">CLI Shell</span>
          </h2>
          <p className="mt-3 text-slate-400 max-w-2xl mx-auto text-sm">
            Explore my background, skills, projects, and coding achievements with a few commands.
          </p>
        </div>

        <div className="section-reveal mx-auto max-w-4xl overflow-hidden rounded-2xl border shadow-2xl"
          style={{ background: '#050914', borderColor: '#1e293b', boxShadow: '0 24px 70px rgba(0,0,0,0.35)' }}>
          <div className="flex h-11 items-center justify-between border-b px-4"
            style={{ background: '#0f172a', borderColor: '#1e293b' }}>
            <div className="flex items-center gap-2.5">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-500" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
              <span className="ml-2 font-mono text-[11px] text-slate-400">kaveri@portfolio: ~ (zsh)</span>
            </div>
            <button type="button" onClick={() => { setEntries([]); setCommand(''); }}
              aria-label="Clear terminal output"
              className="rounded-md p-1.5 text-slate-500 transition-colors hover:bg-slate-800 hover:text-slate-200">
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>

          <div ref={outputRef} className="h-[320px] overflow-y-auto px-4 py-4 font-mono text-xs leading-relaxed sm:px-5 sm:text-[13px]"
            aria-live="polite">
            {entries.map((entry) => (
              <div key={entry.id} className="mb-4">
                {entry.command && (
                  <p className="mb-1.5 break-words">
                    <span className="text-cyan-400">kaveri@portfolio:~$</span>
                    <span className="ml-2 text-slate-100">{entry.command}</span>
                  </p>
                )}
                <div className={entry.isError ? 'text-rose-300' : 'text-slate-300'}>{entry.output}</div>
              </div>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="flex items-center gap-2 border-t px-3 py-2.5 sm:px-4"
            style={{ background: '#0b1220', borderColor: '#1e293b' }}>
            <span className="hidden flex-shrink-0 font-mono text-[11px] text-cyan-400 sm:inline">
              kaveri@portfolio:~$
            </span>
            <input
              ref={inputRef}
              value={command}
              onChange={(event) => setCommand(event.target.value)}
              onKeyDown={handleInputKeyDown}
              onClick={() => inputRef.current?.focus()}
              autoComplete="off"
              spellCheck={false}
              aria-label="Enter a portfolio command"
              placeholder="type 'help', 'skills', 'projects', 'coding'..."
              className="min-w-0 flex-1 bg-transparent py-1 font-mono text-xs text-slate-100 placeholder:text-slate-600 outline-none"
            />
            <button type="submit"
              className="inline-flex flex-shrink-0 items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold text-slate-950 transition-colors hover:bg-cyan-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
              style={{ background: '#67e8f9' }}>
              Run <ArrowRight className="w-3 h-3" />
            </button>
          </form>
        </div>

        <div className="section-reveal mt-5 flex flex-wrap items-center justify-center gap-2 text-[11px]">
          <span className="text-slate-500">Try a command:</span>
          {commandExamples.map((example) => (
            <button key={example} type="button" onClick={() => runCommand(example)}
              className="rounded-md border px-2.5 py-1 font-mono text-cyan-300 transition-colors hover:border-cyan-500/50 hover:bg-cyan-500/10"
              style={{ borderColor: '#1e293b' }}>
              {example}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

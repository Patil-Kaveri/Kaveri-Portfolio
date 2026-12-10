import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Clock3,
  Copy,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  Phone,
  Send,
} from 'lucide-react';

const EMAILJS_SERVICE_ID = 'service_kabtig2';
const EMAILJS_TEMPLATE_ID = 'template_sv6xe15';
const EMAILJS_PUBLIC_KEY = '2d78xs0UXaYosR7xu';

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const initialForm: FormData = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

async function sendEmailViaEmailJS(templateParams: Record<string, string>): Promise<void> {
  const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      service_id: EMAILJS_SERVICE_ID,
      template_id: EMAILJS_TEMPLATE_ID,
      user_id: EMAILJS_PUBLIC_KEY,
      template_params: templateParams,
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(errorText || `Request failed with status ${response.status}`);
  }
}

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const [form, setForm] = useState<FormData>(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [copyFeedback, setCopyFeedback] = useState<string | null>(null);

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

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      await sendEmailViaEmailJS({
        from_name: form.name,
        from_email: form.email,
        nationality: 'India',
        purpose: form.subject || 'General Message',
        urgency: 'Not specified',
        topics: 'Not specified',
        rating: 'Not rated',
        message: form.message,
      });
      setSubmitted(true);
    } catch {
      setSubmitError('Failed to send your message. Please try again or email me directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopy = async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopyFeedback(`${label} copied`);
    } catch {
      setCopyFeedback(`Could not copy ${label.toLowerCase()}. Please select and copy it.`);
    }
  };

  const contactDetails = [
    {
      icon: Mail,
      label: 'Email Address',
      value: 'patilkaveri313@gmail.com',
      href: 'mailto:patilkaveri313@gmail.com',
      copyable: true,
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+91 7058285576',
      href: 'tel:+917058285576',
      copyable: true,
    },
    {
      icon: Linkedin,
      label: 'LinkedIn Profile',
      value: 'linkedin.com/in/kaveri-patil-72692233b',
      href: 'https://www.linkedin.com/in/kaveri-patil-72692233b/',
      copyable: false,
    },
    {
      icon: Github,
      label: 'GitHub Profile',
      value: 'github.com/Patil-Kaveri',
      href: 'https://github.com/Patil-Kaveri',
      copyable: false,
    },
  ];

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#050a14] py-20 text-slate-100 sm:py-24"
    >
      <div
        className="pointer-events-none absolute -right-36 top-0 h-96 w-96 rounded-full opacity-10 blur-3xl"
        style={{ background: 'radial-gradient(circle, #2563eb, transparent 70%)' }}
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <header className="section-reveal mb-10 text-center sm:mb-12">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/25 bg-cyan-500/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-cyan-300">
            <Send className="h-3 w-3" />
            Let&apos;s connect
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Get In <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Touch</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-slate-400">
            I&apos;m open to internships, projects, and collaboration in AI, software development,
            and backend systems. Let&apos;s build something meaningful.
          </p>
        </header>

        <div className="mx-auto grid max-w-5xl gap-5 lg:grid-cols-[0.95fr_1.35fr] lg:gap-6">
          <div className="section-reveal section-reveal-delay-1 space-y-3">
            {contactDetails.map((detail) => (
              <div
                key={detail.label}
                className="flex items-center gap-3 rounded-xl border border-slate-800 bg-[#0b1322] p-3.5 transition hover:border-slate-700"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-cyan-500/20 bg-cyan-500/10 text-cyan-300">
                  <detail.icon className="h-4 w-4" />
                </div>
                <a
                  href={detail.href}
                  target={detail.copyable ? undefined : '_blank'}
                  rel={detail.copyable ? undefined : 'noopener noreferrer'}
                  className="min-w-0 flex-1"
                >
                  <span className="block text-[10px] text-slate-500">{detail.label}</span>
                  <span className="block truncate text-xs font-semibold text-slate-200 transition hover:text-cyan-300">
                    {detail.value}
                  </span>
                </a>
                {detail.copyable ? (
                  <button
                    type="button"
                    onClick={() => void handleCopy(detail.label, detail.value)}
                    aria-label={`Copy ${detail.label.toLowerCase()}`}
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-slate-400 transition hover:bg-slate-800 hover:text-cyan-300"
                  >
                    {copyFeedback === `${detail.label} copied` ? (
                      <Check className="h-3.5 w-3.5" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                ) : (
                  <ExternalLink className="h-3.5 w-3.5 shrink-0 text-slate-500" />
                )}
              </div>
            ))}

            {copyFeedback && (
              <p role="status" className="px-1 text-[11px] text-cyan-300">
                {copyFeedback}
              </p>
            )}

            <div className="rounded-xl border border-slate-800 bg-[#0b1322] p-3.5">
              <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-wider text-cyan-300">
                <Clock3 className="h-3.5 w-3.5" />
                Response &amp; availability
              </div>
              <p className="mt-2 text-[11px] leading-5 text-slate-400">
                I usually respond within a few days. Open to internships, freelance projects, and
                collaborative work.
              </p>
            </div>
          </div>

          <div className="section-reveal section-reveal-delay-2 rounded-2xl border border-slate-800 bg-[#0b1322] p-5 sm:p-6">
            {submitted ? (
              <div className="flex min-h-[330px] flex-col items-center justify-center text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-300">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-white">Message Sent!</h3>
                <p className="mt-2 max-w-xs text-sm leading-6 text-slate-400">
                  Thanks for reaching out. I&apos;ll get back to you as soon as I can.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setForm(initialForm);
                    setSubmitError(null);
                  }}
                  className="mt-5 rounded-lg border border-slate-700 px-4 py-2 text-xs font-semibold text-slate-200 transition hover:border-cyan-500/50 hover:text-cyan-300"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <>
                <div className="mb-5">
                  <h3 className="flex items-center gap-2 text-sm font-bold text-white">
                    <Mail className="h-4 w-4 text-cyan-400" />
                    Send a Direct Message
                  </h3>
                  <p className="mt-1.5 text-[11px] leading-5 text-slate-400">
                    Have a question, opportunity, or exciting project? Send me a message below.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="mb-1.5 block text-[10px] font-medium uppercase tracking-wide text-slate-400">
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        autoComplete="name"
                        required
                        value={form.name}
                        onChange={(event) => setForm({ ...form, name: event.target.value })}
                        placeholder="Your name"
                        disabled={isSubmitting}
                        className="h-10 w-full rounded-lg border border-slate-800 bg-[#060c18] px-3 text-xs text-slate-100 outline-none transition placeholder:text-slate-600 focus:border-cyan-500/60 disabled:opacity-60"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="mb-1.5 block text-[10px] font-medium uppercase tracking-wide text-slate-400">
                        Your Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        autoComplete="email"
                        required
                        value={form.email}
                        onChange={(event) => setForm({ ...form, email: event.target.value })}
                        placeholder="you@example.com"
                        disabled={isSubmitting}
                        className="h-10 w-full rounded-lg border border-slate-800 bg-[#060c18] px-3 text-xs text-slate-100 outline-none transition placeholder:text-slate-600 focus:border-cyan-500/60 disabled:opacity-60"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-subject" className="mb-1.5 block text-[10px] font-medium uppercase tracking-wide text-slate-400">
                      Subject / Role Title
                    </label>
                    <input
                      id="contact-subject"
                      value={form.subject}
                      onChange={(event) => setForm({ ...form, subject: event.target.value })}
                      placeholder="e.g. Internship opportunity"
                      disabled={isSubmitting}
                      className="h-10 w-full rounded-lg border border-slate-800 bg-[#060c18] px-3 text-xs text-slate-100 outline-none transition placeholder:text-slate-600 focus:border-cyan-500/60 disabled:opacity-60"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="mb-1.5 block text-[10px] font-medium uppercase tracking-wide text-slate-400">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      required
                      rows={4}
                      value={form.message}
                      onChange={(event) => setForm({ ...form, message: event.target.value })}
                      placeholder="Write your message here..."
                      disabled={isSubmitting}
                      className="w-full resize-y rounded-lg border border-slate-800 bg-[#060c18] px-3 py-2.5 text-xs leading-5 text-slate-100 outline-none transition placeholder:text-slate-600 focus:border-cyan-500/60 disabled:opacity-60"
                    />
                  </div>

                  {submitError && (
                    <p role="alert" className="flex items-center gap-2 rounded-lg border border-rose-900/70 bg-rose-950/30 p-3 text-xs text-rose-300">
                      <AlertCircle className="h-4 w-4 shrink-0" />
                      {submitError}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-3 text-xs font-semibold text-white shadow-lg shadow-cyan-950/30 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <Send className="h-3.5 w-3.5" />
                    {isSubmitting ? 'Sending…' : 'Send Inquiry'}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

import { useState, useRef, useEffect } from 'react';
import { Mail, Phone, Linkedin, Github, Send, CheckCircle2, Star, Loader2, AlertCircle } from 'lucide-react';
import { SiCodechef, SiLeetcode } from 'react-icons/si';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';

// EmailJS credentials
const EMAILJS_SERVICE_ID = 'service_kabtig2';
const EMAILJS_TEMPLATE_ID = 'template_sv6xe15';
const EMAILJS_PUBLIC_KEY = '2d78xs0UXaYosR7xu';

interface FormData {
  name: string;
  email: string;
  nationality: string;
  purpose: string;
  urgency: string;
  topics: string[];
  rating: number;
  message: string;
}

const initialForm: FormData = {
  name: '',
  email: '',
  nationality: 'India',
  purpose: '',
  urgency: '',
  topics: [],
  rating: 0,
  message: '',
};

const topicOptions = ['AI', 'Web Dev', 'Projects'];

async function sendEmailViaEmailJS(templateParams: Record<string, string>): Promise<void> {
  const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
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
  const [hoverRating, setHoverRating] = useState(0);
  const [submitError, setSubmitError] = useState<string | null>(null);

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

  const handleTopicToggle = (topic: string) => {
    setForm((prev) => ({
      ...prev,
      topics: prev.topics.includes(topic)
        ? prev.topics.filter((t) => t !== topic)
        : [...prev.topics, topic],
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError(null);

    const templateParams: Record<string, string> = {
      from_name: form.name,
      from_email: form.email,
      nationality: form.nationality,
      purpose: form.purpose || 'Not specified',
      urgency: form.urgency || 'Not specified',
      topics: form.topics.length > 0 ? form.topics.join(', ') : 'None selected',
      rating: form.rating > 0 ? `${form.rating}/5` : 'Not rated',
      message: form.message,
    };

    try {
      await sendEmailViaEmailJS(templateParams);
      setIsSubmitting(false);
      setSubmitted(true);
    } catch (err) {
      setIsSubmitting(false);
      setSubmitError('Failed to send message. Please try again.');
    }
  };

  const contactDetails = [
    {
      icon: Mail,
      label: 'Email',
      value: 'patilkaveri313@gmail.com',
      href: 'mailto:patilkaveri313@gmail.com',
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+91 7058285576',
      href: 'tel:+917058285576',
    },
  ];

  const socialLinks = [
    { icon: Linkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/in/kaveri-patil-72692233b/' },
    { icon: Github, label: 'GitHub', href: 'https://github.com/Patil-Kaveri' },
    { icon: SiCodechef, label: 'CodeChef', href: 'https://www.codechef.com/users/patilkaveri313' },
    { icon: SiLeetcode, label: 'LeetCode', href: 'https://leetcode.com/u/Kaveripatil2004/' },
  ];

  return (
    <section id="contact" ref={sectionRef} className="py-24 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-[0.04] pointer-events-none"
        style={{ background: 'radial-gradient(circle, oklch(0.45 0.22 264), transparent 70%)', transform: 'translate(30%, -30%)' }}
      />
      <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full opacity-[0.04] pointer-events-none"
        style={{ background: 'radial-gradient(circle, oklch(0.60 0.18 290), transparent 70%)', transform: 'translate(-30%, 30%)' }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <div className="section-reveal text-center mb-16">
          <span className="inline-block text-xs font-semibold tracking-widest uppercase mb-3"
            style={{ color: 'oklch(0.45 0.18 264)' }}>
            Contact
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            <span
              style={{
                background: 'linear-gradient(135deg, oklch(0.45 0.22 264), oklch(0.60 0.18 290))',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Let's Work
            </span>
            <span className="text-foreground"> Together</span>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto text-sm">
            Have a project in mind or want to connect? I'd love to hear from you.
          </p>
          <div className="mt-4 mx-auto h-1 w-16 rounded-full"
            style={{ background: 'linear-gradient(90deg, oklch(0.45 0.22 264), oklch(0.60 0.18 290))' }}
          />
        </div>

        <div className="grid lg:grid-cols-5 gap-10">
          {/* Contact Details Panel */}
          <div className="lg:col-span-2 space-y-6">
            <div className="section-reveal section-reveal-delay-1">
              <div
                className="p-6 rounded-2xl border shadow-lg"
                style={{
                  background: 'rgba(255,255,255,0.90)',
                  backdropFilter: 'blur(16px)',
                  borderColor: 'rgba(255,255,255,0.3)',
                  boxShadow: '0 8px 32px rgba(80,80,200,0.10)',
                }}
              >
                <h3 className="font-bold text-foreground mb-5 text-base">Get In Touch</h3>

                <div className="space-y-4">
                  {contactDetails.map((detail) => (
                    <a
                      key={detail.label}
                      href={detail.href}
                      className="flex items-center gap-3 group"
                    >
                      <div
                        className="w-11 h-11 rounded-xl flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-300 flex-shrink-0"
                        style={{ background: 'linear-gradient(135deg, oklch(0.45 0.22 264), oklch(0.60 0.18 290))' }}
                      >
                        <detail.icon className="w-4 h-4 text-white" />
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">{detail.label}</p>
                        <p
                          className="text-sm font-semibold text-foreground transition-colors duration-200"
                          onMouseEnter={(e) => {
                            (e.currentTarget as HTMLElement).style.color = 'oklch(0.45 0.22 264)';
                          }}
                          onMouseLeave={(e) => {
                            (e.currentTarget as HTMLElement).style.color = '';
                          }}
                        >
                          {detail.value}
                        </p>
                      </div>
                    </a>
                  ))}
                </div>

                <div className="mt-6 pt-5 border-t border-border">
                  <p className="text-xs text-muted-foreground mb-3 font-medium">Find me on</p>
                  <div className="flex gap-2">
                    {socialLinks.map((social) => (
                      <a
                        key={social.label}
                        href={social.href}
                        aria-label={social.label}
                        className="w-10 h-10 rounded-xl border flex items-center justify-center text-muted-foreground transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
                        style={{ borderColor: 'rgba(0,0,0,0.10)' }}
                        onMouseEnter={(e) => {
                          const el = e.currentTarget as HTMLElement;
                          el.style.background = 'linear-gradient(135deg, oklch(0.45 0.22 264), oklch(0.60 0.18 290))';
                          el.style.color = 'white';
                          el.style.borderColor = 'transparent';
                        }}
                        onMouseLeave={(e) => {
                          const el = e.currentTarget as HTMLElement;
                          el.style.background = '';
                          el.style.color = '';
                          el.style.borderColor = 'rgba(0,0,0,0.10)';
                        }}
                      >
                        <social.icon className="w-4 h-4" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Availability note */}
            <div className="section-reveal section-reveal-delay-2">
              <div
                className="p-5 rounded-2xl border"
                style={{
                  background: 'rgba(255,255,255,0.85)',
                  backdropFilter: 'blur(16px)',
                  borderColor: 'rgba(255,255,255,0.3)',
                  boxShadow: '0 4px 16px rgba(80,80,200,0.08)',
                }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-xs font-semibold text-foreground">Available for Opportunities</span>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Open to internships, freelance projects, and collaborative work in web development,
                  AI/ML, and backend development.
                </p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-3">
            <div className="section-reveal section-reveal-delay-2">
              <div
                className="p-6 sm:p-8 rounded-2xl border shadow-2xl"
                style={{
                  background: 'rgba(255,255,255,0.95)',
                  backdropFilter: 'blur(20px)',
                  borderColor: 'rgba(255,255,255,0.4)',
                  boxShadow: '0 16px 48px rgba(80,80,200,0.12)',
                }}
              >
                {submitted ? (
                  <div className="flex flex-col items-center justify-center py-12 text-center">
                    <div
                      className="w-16 h-16 rounded-full flex items-center justify-center mb-4 shadow-lg"
                      style={{ background: 'linear-gradient(135deg, oklch(0.50 0.16 160), oklch(0.65 0.14 180))' }}
                    >
                      <CheckCircle2 className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-2">Message Sent!</h3>
                    <p className="text-sm text-muted-foreground max-w-xs">
                      Thank you for reaching out! I'll get back to you as soon as possible.
                    </p>
                    <button
                      onClick={() => { setSubmitted(false); setForm(initialForm); setSubmitError(null); }}
                      className="mt-6 px-5 py-2 rounded-xl border text-sm font-semibold text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-all duration-200 hover:scale-105"
                      style={{ borderColor: 'rgba(0,0,0,0.12)' }}
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    {/* Name & Email */}
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <Label htmlFor="name" className="text-xs font-semibold">Your Name *</Label>
                        <Input
                          id="name"
                          placeholder="Kaveri Patil"
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          required
                          disabled={isSubmitting}
                          className="rounded-xl text-sm focus:ring-2 transition-all duration-200"
                          style={{ '--tw-ring-color': 'oklch(0.45 0.22 264 / 0.3)' } as React.CSSProperties}
                        />
                      </div>
                      <div className="space-y-1.5">
                        <Label htmlFor="email" className="text-xs font-semibold">Email *</Label>
                        <Input
                          id="email"
                          type="email"
                          placeholder="you@example.com"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          required
                          disabled={isSubmitting}
                          className="rounded-xl text-sm focus:ring-2 transition-all duration-200"
                        />
                      </div>
                    </div>

                    {/* Nationality & Purpose */}
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <Label htmlFor="nationality" className="text-xs font-semibold">Nationality</Label>
                        <Input
                          id="nationality"
                          placeholder="India"
                          value={form.nationality}
                          onChange={(e) => setForm({ ...form, nationality: e.target.value })}
                          disabled={isSubmitting}
                          className="rounded-xl text-sm focus:ring-2 transition-all duration-200"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <Label className="text-xs font-semibold">Purpose</Label>
                        <Select
                          value={form.purpose}
                          onValueChange={(val) => setForm({ ...form, purpose: val })}
                          disabled={isSubmitting}
                        >
                          <SelectTrigger className="rounded-xl text-sm">
                            <SelectValue placeholder="Select purpose" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="general">General Message</SelectItem>
                            <SelectItem value="internship">Internship Inquiry</SelectItem>
                            <SelectItem value="project">Project Collaboration</SelectItem>
                            <SelectItem value="feedback">Feedback</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    {/* Urgency */}
                    <div className="space-y-2">
                      <Label className="text-xs font-semibold">Urgency</Label>
                      <RadioGroup
                        value={form.urgency}
                        onValueChange={(val) => setForm({ ...form, urgency: val })}
                        className="flex gap-4"
                        disabled={isSubmitting}
                      >
                        {['Low', 'Medium', 'High'].map((level) => (
                          <div key={level} className="flex items-center gap-1.5">
                            <RadioGroupItem value={level.toLowerCase()} id={`urgency-${level}`} />
                            <Label htmlFor={`urgency-${level}`} className="text-xs cursor-pointer">
                              {level}
                            </Label>
                          </div>
                        ))}
                      </RadioGroup>
                    </div>

                    {/* Topics */}
                    <div className="space-y-2">
                      <Label className="text-xs font-semibold">Topics</Label>
                      <div className="flex flex-wrap gap-3">
                        {topicOptions.map((topic) => (
                          <div key={topic} className="flex items-center gap-1.5">
                            <Checkbox
                              id={`topic-${topic}`}
                              checked={form.topics.includes(topic)}
                              onCheckedChange={() => handleTopicToggle(topic)}
                              disabled={isSubmitting}
                            />
                            <Label htmlFor={`topic-${topic}`} className="text-xs cursor-pointer">
                              {topic}
                            </Label>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Rate My Portfolio */}
                    <div className="space-y-2">
                      <Label className="text-xs font-semibold">Rate My Portfolio (Optional)</Label>
                      <div className="flex gap-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            type="button"
                            onClick={() => setForm({ ...form, rating: star })}
                            onMouseEnter={() => setHoverRating(star)}
                            onMouseLeave={() => setHoverRating(0)}
                            disabled={isSubmitting}
                            className="p-0.5 transition-transform hover:scale-110 disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            <Star
                              className={`w-5 h-5 transition-colors ${
                                star <= (hoverRating || form.rating)
                                  ? 'fill-amber-400 text-amber-400'
                                  : 'text-border'
                              }`}
                            />
                          </button>
                        ))}
                        {form.rating > 0 && (
                          <span className="ml-2 text-xs text-muted-foreground self-center">
                            {form.rating}/5
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Message */}
                    <div className="space-y-1.5">
                      <Label htmlFor="message" className="text-xs font-semibold">Message *</Label>
                      <Textarea
                        id="message"
                        placeholder="Tell me about your project or inquiry..."
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        required
                        disabled={isSubmitting}
                        rows={4}
                        className="rounded-xl text-sm resize-none focus:ring-2 transition-all duration-200"
                      />
                    </div>

                    {/* Error Message */}
                    {submitError && (
                      <div
                        className="flex items-center gap-2 p-3 rounded-xl border text-sm"
                        style={{
                          background: 'oklch(0.97 0.02 20)',
                          borderColor: 'oklch(0.75 0.15 20)',
                          color: 'oklch(0.45 0.18 20)',
                        }}
                      >
                        <AlertCircle className="w-4 h-4 flex-shrink-0" />
                        <span>{submitError}</span>
                      </div>
                    )}

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3 px-6 rounded-xl font-semibold text-sm text-white flex items-center justify-center gap-2 transition-all duration-300 hover:scale-[1.02] hover:shadow-lg active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:scale-100"
                      style={{
                        background: isSubmitting
                          ? 'oklch(0.55 0.18 264)'
                          : 'linear-gradient(135deg, oklch(0.45 0.22 264), oklch(0.60 0.18 290))',
                        boxShadow: isSubmitting ? 'none' : '0 4px 20px rgba(80,80,200,0.30)',
                      }}
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          Sending…
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          Send Message
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

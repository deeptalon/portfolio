import { useRef, useState, type FormEvent } from 'react';
import {
  Check,
  Copy,
  Github,
  Linkedin,
  Loader2,
  Mail,
  Send,
  AlertCircle,
} from 'lucide-react';
import { PROFILE } from '../data/profile';
import { SectionHeading, SectionReveal } from './MotionPrimitives';

type SubmitState =
  | { status: 'idle' }
  | { status: 'submitting' }
  | { status: 'sent'; message: string }
  | { status: 'unconfigured'; message: string }
  | { status: 'error'; message: string };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Contact() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [copied, setCopied] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitState, setSubmitState] = useState<SubmitState>({ status: 'idle' });
  const formLoadedAt = useRef<number>(Date.now());

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable; ignore gracefully
    }
  };

  const buildMailtoHref = () => {
    const subj = encodeURIComponent(subject.trim() || `Portfolio Inquiry from ${fullName.trim() || 'Visitor'}`);
    const bodyLines = [
      fullName.trim() ? `Name: ${fullName.trim()}` : '',
      email.trim() ? `Reply-To: ${email.trim()}` : '',
      '',
      message.trim(),
    ].filter(Boolean);
    return `mailto:${PROFILE.email}?subject=${subj}&body=${encodeURIComponent(bodyLines.join('\n'))}`;
  };

  const validate = () => {
    const errs: Record<string, string> = {};
    if (fullName.trim().length < 2) errs.fullName = 'Please enter your full name.';
    if (!EMAIL_RE.test(email.trim())) errs.email = 'Please enter a valid email address.';
    if (subject.trim().length < 3) errs.subject = 'Please enter a short subject.';
    if (message.trim().length < 15) errs.message = 'Please include a brief message (at least 15 characters).';
    setFieldErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitState({ status: 'submitting' });

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: fullName.trim(),
          email: email.trim(),
          subject: subject.trim(),
          message: message.trim(),
          company: honeypot,
          elapsedMs: Date.now() - formLoadedAt.current,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (response.ok && data?.ok) {
        setSubmitState({
          status: 'sent',
          message: 'Your message has been delivered. Thank you for reaching out — I will respond shortly.',
        });
        setFullName('');
        setEmail('');
        setSubject('');
        setMessage('');
        setFieldErrors({});
        formLoadedAt.current = Date.now();
        return;
      }

      if (response.status === 503 || data?.configured === false) {
        setSubmitState({
          status: 'unconfigured',
          message:
            data?.error ??
            `Direct server email delivery is not configured yet. Please send your message directly to ${PROFILE.email}.`,
        });
        return;
      }

      setSubmitState({
        status: 'error',
        message: data?.error ?? 'Could not deliver your message right now. Please try emailing directly.',
      });
    } catch {
      setSubmitState({
        status: 'error',
        message: `Network error reaching the contact service. You can reach me directly at ${PROFILE.email}.`,
      });
    }
  };

  const inputBase =
    'mt-2 w-full rounded-lg border bg-[#08090D] px-4 py-3 text-sm text-[#F5F5F7] placeholder:text-[#9295A1]/55 transition-colors focus:border-[#477BFF] focus:outline-none';

  return (
    <section
      id="contact"
      className="border-t border-white/[0.06] bg-[#08090D] py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Info & Direct Links */}
          <SectionReveal className="lg:col-span-5">
            <SectionHeading
              eyebrow="Contact"
              title="Have an Interesting Opportunity? Let's Build Something Meaningful."
              description="I'm always interested in connecting with people working on exciting problems in Data Science, Artificial Intelligence, and Machine Learning. Whether it's an internship opportunity, research collaboration, technical discussion, or an interesting project, feel free to reach out."
            />

            <div className="mt-10 space-y-4 border-t border-white/[0.08] pt-8">
              <div className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#15171F] p-4">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex min-w-0 items-center gap-3 text-sm font-medium text-[#F5F5F7] hover:text-[#477BFF]"
                >
                  <Mail className="h-4.5 w-4.5 shrink-0 text-[#477BFF]" aria-hidden="true" />
                  <span className="truncate">{PROFILE.email}</span>
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label="Copy email address"
                  className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-md border border-white/[0.1] bg-white/[0.03] px-2.5 text-xs text-[#9295A1] transition-colors hover:text-[#F5F5F7]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#22C55E]" aria-hidden="true" />
                      <span className="text-[#22C55E]">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-[#15171F] p-4 text-sm font-medium text-[#F5F5F7] transition-colors hover:border-white/[0.18]"
              >
                <span className="flex items-center gap-3">
                  <Github className="h-4.5 w-4.5 text-[#9295A1]" aria-hidden="true" />
                  <span>GitHub</span>
                </span>
                <span className="font-mono text-xs text-[#9295A1]">@deeptalon</span>
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-[#15171F] p-4 text-sm font-medium text-[#F5F5F7] transition-colors hover:border-white/[0.18]"
              >
                <span className="flex items-center gap-3">
                  <Linkedin className="h-4.5 w-4.5 text-[#9295A1]" aria-hidden="true" />
                  <span>LinkedIn</span>
                </span>
                <span className="font-mono text-xs text-[#9295A1]">deepak-prasad-gond</span>
              </a>
            </div>
          </SectionReveal>

          {/* Right Column: Validated Backend Contact Form */}
          <SectionReveal delay={0.08} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-white/[0.08] bg-[#15171F] p-6 sm:p-8"
            >
              {/* Hidden honeypot for spam bots */}
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="contact-company">Company</label>
                <input
                  id="contact-company"
                  name="company"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-[#F5F5F7]"
                  >
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your name"
                    className={`${inputBase} ${
                      fieldErrors.fullName ? 'border-red-400/70' : 'border-white/[0.1]'
                    }`}
                  />
                  {fieldErrors.fullName && (
                    <p className="mt-1.5 text-xs text-red-400">{fieldErrors.fullName}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-[#F5F5F7]"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className={`${inputBase} ${
                      fieldErrors.email ? 'border-red-400/70' : 'border-white/[0.1]'
                    }`}
                  />
                  {fieldErrors.email && (
                    <p className="mt-1.5 text-xs text-red-400">{fieldErrors.email}</p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-medium text-[#F5F5F7]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Internship opportunity, research collaboration, or project discussion"
                  className={`${inputBase} ${
                    fieldErrors.subject ? 'border-red-400/70' : 'border-white/[0.1]'
                  }`}
                />
                {fieldErrors.subject && (
                  <p className="mt-1.5 text-xs text-red-400">{fieldErrors.subject}</p>
                )}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-[#F5F5F7]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me a little about the role, project, or question..."
                  className={`${inputBase} resize-y ${
                    fieldErrors.message ? 'border-red-400/70' : 'border-white/[0.1]'
                  }`}
                />
                {fieldErrors.message && (
                  <p className="mt-1.5 text-xs text-red-400">{fieldErrors.message}</p>
                )}
              </div>

              {/* Feedback Banners */}
              {submitState.status === 'sent' && (
                <div
                  role="status"
                  className="mt-5 flex items-start gap-3 rounded-xl border border-[#22C55E]/30 bg-[#22C55E]/10 p-4 text-xs leading-relaxed text-[#F5F5F7]"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#22C55E]" aria-hidden="true" />
                  <span>{submitState.message}</span>
                </div>
              )}

              {(submitState.status === 'unconfigured' || submitState.status === 'error') && (
                <div
                  role="alert"
                  className="mt-5 rounded-xl border border-amber-400/30 bg-amber-400/10 p-4 text-xs leading-relaxed text-[#F5F5F7]"
                >
                  <div className="flex items-start gap-3">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" aria-hidden="true" />
                    <div>
                      <p>{submitState.message}</p>
                      <a
                        href={buildMailtoHref()}
                        className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-[#F5F5F7] px-3.5 py-1.5 text-xs font-semibold text-[#08090D] transition-colors hover:bg-white"
                      >
                        <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Open Pre-filled Email Draft</span>
                      </a>
                    </div>
                  </div>
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={submitState.status === 'submitting'}
                  className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#477BFF] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#3A6DF0] disabled:cursor-not-allowed disabled:opacity-65"
                >
                  {submitState.status === 'submitting' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>

                <p className="text-xs text-[#9295A1]">
                  Validated &amp; rate-limited server endpoint.
                </p>
              </div>
            </form>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}

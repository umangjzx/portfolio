import { useState, type FormEvent } from 'react';
import { PROFILE } from '../../data/profile';
import { copyText } from '../../lib/hooks';
import { Calendar, Check, Copy, Download, GitHub, Instagram, LinkedIn, Mail, WhatsApp } from '../../lib/icons';
import { BentoTile, CopyEmail, MagneticLink, Reveal } from '../ui';

const TOPICS = ['AI/ML Role', 'Internship', 'Research', 'Project / Freelance', 'Say Hello'];

export function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState(TOPICS[0]);
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'opened' | 'copied'>('idle');
  const [error, setError] = useState('');

  const buildBody = () =>
    `Hi Umang,\n\n${message.trim()}\n\n—\n${name.trim()}\n${email.trim()}\nTopic: ${topic}`;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please fill in your name, email, and a short message.');
      return;
    }
    setError('');
    const subject = encodeURIComponent(`[${topic}] Inquiry from ${name.trim()}`);
    const body = encodeURIComponent(buildBody());
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setStatus('opened');
    setTimeout(() => setStatus('idle'), 4000);
  };

  const handleCopyDraft = async () => {
    if (!message.trim()) {
      setError('Write a short message first to copy the draft.');
      return;
    }
    setError('');
    const ok = await copyText(buildBody());
    if (ok) {
      setStatus('copied');
      setTimeout(() => setStatus('idle'), 3000);
    }
  };

  return (
    <section id="contact" aria-labelledby="contact-title" className="wrap py-16 sm:py-24">
      <Reveal>
        <BentoTile className="border-accent/30 p-6 sm:p-10 lg:p-12">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left info */}
            <div className="flex flex-col lg:col-span-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-line bg-bg/70 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
                  <span className="text-accent">08</span> Contact
                </span>
                <span className="inline-flex items-center gap-2 rounded-full bg-signal-soft px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-signal">
                  Replies within 24h
                </span>
              </div>

              <h2 id="contact-title" className="mt-6 font-display text-[clamp(2.4rem,5vw,4.2rem)] font-bold leading-[0.98] tracking-[-0.035em]">
                Let’s build something <span className="text-cyber-gradient">worth shipping.</span>
              </h2>
              <p className="mt-4 max-w-lg text-[16px] leading-relaxed text-muted">
                Open to AI/ML roles, internships, research collaborations, and ambitious engineering problems.
              </p>

              <div className="mt-7 flex flex-wrap gap-2.5">
                <MagneticLink
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-accent-fg shadow-[0_0_28px_-8px_var(--accent)]"
                >
                  <Mail width={15} height={15} /> Email me
                </MagneticLink>
                <a
                  href={PROFILE.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-4 py-3 text-sm font-semibold text-[#052e16] transition-opacity hover:opacity-90"
                >
                  <WhatsApp width={15} height={15} /> WhatsApp
                </a>
                <CopyEmail className="inline-flex items-center gap-2 rounded-xl border border-line bg-bg/70 px-4 py-3 text-sm font-medium text-fg transition-colors hover:border-accent hover:text-accent" />
                <a
                  href={PROFILE.calendly}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-line bg-bg/70 px-4 py-3 text-sm font-medium text-fg transition-colors hover:border-accent hover:text-accent"
                >
                  <Calendar width={15} height={15} /> Book 30 min
                </a>
              </div>

              <div className="mt-auto pt-10">
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line pt-5 font-mono text-xs text-muted">
                  <a href={`mailto:${PROFILE.email}`} className="transition-colors hover:text-fg">{PROFILE.email}</a>
                  <a href={`tel:${PROFILE.phone}`} className="transition-colors hover:text-fg">+91 80984 68572</a>
                </div>
                <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-muted">
                  <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 transition-colors hover:text-accent">
                    <LinkedIn width={15} height={15} /> LinkedIn
                  </a>
                  <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 transition-colors hover:text-accent">
                    <GitHub width={15} height={15} /> GitHub
                  </a>
                  <a href={PROFILE.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 transition-colors hover:text-accent">
                    <Instagram width={15} height={15} /> Instagram
                  </a>
                  <a href={PROFILE.resumeUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 transition-colors hover:text-accent">
                    <Download width={15} height={15} /> Resume PDF
                  </a>
                </div>
              </div>
            </div>

            {/* Right form */}
            <form onSubmit={handleSubmit} noValidate className="rounded-2xl border border-line bg-bg/65 p-5 sm:p-7 lg:col-span-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
                Direct message composer
              </p>

              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-muted">Name</span>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Sharma"
                    className="mt-1.5 w-full rounded-xl border border-line bg-surface/80 px-3.5 py-2.5 text-sm text-fg outline-none placeholder:text-muted/60 focus:border-accent"
                  />
                </label>
                <label className="block">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-muted">Email</span>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@company.com"
                    className="mt-1.5 w-full rounded-xl border border-line bg-surface/80 px-3.5 py-2.5 text-sm text-fg outline-none placeholder:text-muted/60 focus:border-accent"
                  />
                </label>
              </div>

              <div className="mt-4">
                <span className="font-mono text-[10px] uppercase tracking-wider text-muted">Topic</span>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {TOPICS.map((t) => {
                    const active = topic === t;
                    return (
                      <button
                        key={t}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setTopic(t)}
                        className={`rounded-lg border px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider transition-colors ${
                          active
                            ? 'border-accent bg-accent font-semibold text-accent-fg'
                            : 'border-line bg-surface/50 text-muted hover:border-line-strong hover:text-fg'
                        }`}
                      >
                        {t}
                      </button>
                    );
                  })}
                </div>
              </div>

              <label className="mt-4 block">
                <span className="font-mono text-[10px] uppercase tracking-wider text-muted">Message</span>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me briefly about the role, project, or problem…"
                  className="mt-1.5 w-full resize-none rounded-xl border border-line bg-surface/80 px-3.5 py-2.5 text-sm text-fg outline-none placeholder:text-muted/60 focus:border-accent"
                />
              </label>

              {error && (
                <p role="alert" className="mt-3 text-xs text-rose-400">
                  {error}
                </p>
              )}

              <div className="mt-5 flex flex-wrap items-center gap-2.5">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-accent-fg shadow-[0_0_24px_-8px_var(--accent)] transition-opacity hover:opacity-90"
                >
                  <Mail width={15} height={15} />
                  {status === 'opened' ? 'Draft opened' : 'Open email draft'}
                </button>
                <button
                  type="button"
                  onClick={() => void handleCopyDraft()}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-surface/70 px-4 py-2.5 text-sm font-medium text-fg transition-colors hover:border-accent hover:text-accent"
                >
                  {status === 'copied' ? <Check width={14} height={14} className="text-signal" /> : <Copy width={14} height={14} />}
                  {status === 'copied' ? 'Copied' : 'Copy draft'}
                </button>
              </div>
              <p className="mt-3 font-mono text-[10px] text-muted">
                Opens your email client pre-filled — zero third-party tracking.
              </p>
              <span role="status" aria-live="polite" className="sr-only">
                {status === 'opened' ? 'Email draft opened in your mail client' : status === 'copied' ? 'Message draft copied to clipboard' : ''}
              </span>
            </form>
          </div>
        </BentoTile>
      </Reveal>
    </section>
  );
}

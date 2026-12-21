import { PROFILE } from '../../data/profile';
import { Calendar, GitHub, LinkedIn, Mail, WhatsApp } from '../../lib/icons';
import { CopyEmail, MagneticLink, Reveal } from '../ui';

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="wrap pb-24 pt-8">
      <Reveal>
        <div className="relative overflow-hidden rounded-[32px] bg-fg px-6 py-16 text-bg sm:px-14 sm:py-24">
          <div aria-hidden className="pointer-events-none absolute -right-32 -top-32 h-[28rem] w-[28rem] rounded-full bg-accent opacity-40 blur-3xl" />
          <p className="relative font-mono text-xs uppercase tracking-[0.18em] opacity-70">07 / Contact</p>
          <h2 id="contact-title" className="relative mt-5 max-w-5xl font-display text-[clamp(3rem,7.5vw,7.5rem)] leading-[0.92] tracking-[-0.01em]">
            Hiring, building something, or just curious? <em className="opacity-70">Say hello.</em>
          </h2>
          <p className="relative mt-6 max-w-xl text-lg opacity-75">
            I reply within a day or two. A short note about the role or the problem is the best way to start.
          </p>
          <div className="relative mt-10 flex flex-wrap gap-3">
            <MagneticLink href={`mailto:${PROFILE.email}`} className="inline-flex items-center gap-2 rounded-full bg-bg px-7 py-4 font-medium text-fg">
              <Mail /> Email me
            </MagneticLink>
            <a
              href={PROFILE.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-4 font-medium text-[#0b2e17] transition-transform hover:-translate-y-0.5"
            >
              <WhatsApp /> WhatsApp
            </a>
            <CopyEmail className="inline-flex items-center gap-2 rounded-full border border-bg/25 px-6 py-4 font-medium transition-colors hover:border-bg/60" />
            <a
              href={PROFILE.calendly}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-bg/25 px-6 py-4 font-medium transition-colors hover:border-bg/60"
            >
              <Calendar /> Book 30 min
            </a>
          </div>
          <div className="relative mt-14 grid gap-4 border-t border-bg/15 pt-6 text-sm sm:grid-cols-2 lg:grid-cols-4">
            <a href={`mailto:${PROFILE.email}`} className="opacity-80 transition-opacity hover:opacity-100">{PROFILE.email}</a>
            <a href={`tel:${PROFILE.phone}`} className="opacity-80 transition-opacity hover:opacity-100">+91 80984 68572</a>
            <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 opacity-80 transition-opacity hover:opacity-100">
              <LinkedIn width={15} height={15} /> linkedin.com/in/umang-jaiswal-n
            </a>
            <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 opacity-80 transition-opacity hover:opacity-100">
              <GitHub width={15} height={15} /> github.com/{PROFILE.githubUser}
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

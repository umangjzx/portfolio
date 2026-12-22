import { useEffect, useState } from 'react';
import { PROFILE } from '../data/profile';
import { NAV } from '../data/nav';
import { GitHub, Instagram, LinkedIn, WhatsApp } from '../lib/icons';

export function Footer() {
  return (
    <footer className="border-t border-line bg-surface/50 backdrop-blur-md">
      <div className="wrap py-10">
        <div className="grid gap-8 md:grid-cols-[1.5fr_1fr_auto] md:items-start">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="grid h-7 w-7 place-items-center rounded-lg bg-accent font-mono text-[11px] font-bold text-accent-fg">
                UJ
              </span>
              <p className="font-display text-lg font-bold tracking-[-0.02em] text-fg">{PROFILE.fullName}</p>
            </div>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
              AI/ML engineer building production LLM, RAG, evaluation, and full-stack systems. Based in {PROFILE.location}.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="grid grid-cols-2 gap-x-8 gap-y-2 font-mono text-xs uppercase tracking-wider text-muted">
            {NAV.map((n) => (
              <a key={n.id} href={`#${n.id}`} className="transition-colors hover:text-accent">
                {n.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event('open-resume'))}
              className="text-left uppercase transition-colors hover:text-accent"
            >
              Resume
            </button>
          </nav>

          <div className="flex flex-col items-start gap-4 md:items-end">
            <div className="flex items-center gap-2">
              <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="grid h-9 w-9 place-items-center rounded-lg border border-line bg-bg/60 text-muted transition-colors hover:border-accent hover:text-accent">
                <GitHub width={15} height={15} />
              </a>
              <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="grid h-9 w-9 place-items-center rounded-lg border border-line bg-bg/60 text-muted transition-colors hover:border-accent hover:text-accent">
                <LinkedIn width={15} height={15} />
              </a>
              <a href={PROFILE.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="grid h-9 w-9 place-items-center rounded-lg border border-line bg-bg/60 text-muted transition-colors hover:border-accent hover:text-accent">
                <WhatsApp width={15} height={15} />
              </a>
              <a href={PROFILE.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="grid h-9 w-9 place-items-center rounded-lg border border-line bg-bg/60 text-muted transition-colors hover:border-accent hover:text-accent">
                <Instagram width={15} height={15} />
              </a>
            </div>
            <a href="#top" className="rounded-lg border border-line bg-bg/60 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider text-fg transition-colors hover:border-accent hover:text-accent">
              Top ↑
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-line pt-5 font-mono text-[10px] uppercase tracking-wider text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {PROFILE.name} · React 19 · TypeScript · Tailwind v4 · Canvas 2D</p>
          <p className="inline-flex items-center gap-2 text-signal">
            <span className="h-1.5 w-1.5 rounded-full bg-signal" aria-hidden />
            {PROFILE.availability}
          </p>
        </div>
      </div>
    </footer>
  );
}

/** Floating WhatsApp shortcut, bottom-right; appears after the hero, hides near the contact section. */
export function WhatsAppFab() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => {
      const contact = document.getElementById('contact');
      const nearContact = contact ? contact.getBoundingClientRect().top < window.innerHeight * 0.8 : false;
      setShow(window.scrollY > window.innerHeight * 0.6 && !nearContact);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <a
      href={PROFILE.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      aria-hidden={!show}
      tabIndex={show ? 0 : -1}
      className={`no-print group fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-30 flex items-center gap-2 rounded-xl bg-[#25D366] p-3 text-[#052e16] shadow-[0_14px_32px_-10px_rgba(37,211,102,0.75)] transition-all duration-300 hover:pr-4 sm:bottom-5 sm:right-5 ${
        show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
      }`}
    >
      <WhatsApp width={20} height={20} />
      <span className="max-w-0 overflow-hidden whitespace-nowrap font-mono text-xs font-semibold uppercase tracking-wider transition-all duration-300 group-hover:max-w-[110px]">
        WhatsApp
      </span>
    </a>
  );
}

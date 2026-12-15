import { useEffect, useState } from 'react';
import { PROFILE } from '../data/profile';
import { GitHub, Instagram, LinkedIn, WhatsApp } from '../lib/icons';

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="wrap flex flex-col gap-6 py-10 text-sm text-muted md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-display text-2xl text-fg">{PROFILE.name}</p>
          <p className="mt-1">
            © {new Date().getFullYear()} · {PROFILE.location} · Designed and built by hand with React, TypeScript and Canvas.
          </p>
        </div>
        <div className="flex items-center gap-5">
          <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="transition-colors hover:text-fg"><GitHub /></a>
          <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="transition-colors hover:text-fg"><LinkedIn /></a>
          <a href={PROFILE.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="transition-colors hover:text-fg"><WhatsApp /></a>
          <a href={PROFILE.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="transition-colors hover:text-fg"><Instagram /></a>
          <a href="#top" className="ml-2 rounded-full border border-line px-4 py-2 text-fg transition-colors hover:border-accent">Back to top ↑</a>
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
      className={`no-print group fixed bottom-5 right-5 z-30 flex items-center gap-2 rounded-full bg-[#25D366] p-3.5 text-[#0b2e17] shadow-[0_12px_30px_-10px_rgba(37,211,102,0.8)] transition-all duration-300 hover:pr-5 ${
        show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
      }`}
    >
      <WhatsApp width={24} height={24} />
      <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold transition-all duration-300 group-hover:max-w-[120px]">Chat with me</span>
    </a>
  );
}

import { ExternalLink, Menu, X } from 'lucide-react';
import { GitHubIcon } from './BrandIcons';
import { useEffect, useState } from 'react';
import { profile } from '../data/projects';

const links = [
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills-education' },
  { label: 'About & Contact', href: '#about-contact' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onResize = () => {
      if (window.innerWidth >= 768) setOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [open]);

  const navTo = (href: string) => {
    setOpen(false);
    const el = document.querySelector(href);
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (el) el.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-200 ${
        scrolled || open
          ? 'border-b border-slate-200/80 bg-white/92 shadow-sm backdrop-blur-md'
          : 'border-b border-transparent bg-white/70 backdrop-blur-sm'
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-6 lg:px-8">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            navTo('#top');
          }}
          className="text-sm font-semibold tracking-tight text-slate-900"
        >
          {profile.name.split(' ')[0]}
          <span className="text-sky-600">.</span>
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={(e) => {
                e.preventDefault();
                navTo(l.href);
              }}
              className="text-sm text-slate-600 transition-colors hover:text-slate-900"
            >
              {l.label}
            </a>
          ))}
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-1.5 text-sm text-slate-600 transition-colors hover:text-slate-900"
          >
            <GitHubIcon width={15} height={15} />
            <span>GitHub</span>
            <ExternalLink size={13} className="text-slate-400" aria-hidden="true" />
          </a>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-md text-slate-700 hover:bg-slate-100 md:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {open && (
        <div
          id="mobile-nav"
          className="border-t border-slate-200/80 bg-white/96 px-5 py-4 backdrop-blur-md md:hidden"
        >
          <div className="mx-auto flex max-w-6xl flex-col gap-3">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={(e) => {
                  e.preventDefault();
                  navTo(l.href);
                }}
                className="rounded-md px-1 py-3 text-sm text-slate-700 hover:bg-slate-50 hover:text-slate-900"
              >
                {l.label}
              </a>
            ))}
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-2 rounded-md px-1 py-3 text-sm text-slate-700 hover:bg-slate-50"
            >
              <GitHubIcon width={15} height={15} />
              GitHub
            </a>
          </div>
        </div>
      )}
    </header>
  );
}


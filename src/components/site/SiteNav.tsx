import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import studioData from '../../data/studio.json';
import type { StudioConfig } from '../../types/portfolio';

const studio = studioData as StudioConfig;

const LINKS = [
  { href: '/#projects', label: 'Projects' },
  { href: '/works', label: 'Works' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export function SiteNav() {
  const location = useLocation();
  const isHome = location.pathname === '/';
  const [open, setOpen] = useState(false);
  const [introReady, setIntroReady] = useState(!isHome);

  useEffect(() => {
    if (!isHome) {
      setIntroReady(true);
      return;
    }
    setIntroReady(false);
    const timer = window.setTimeout(() => setIntroReady(true), 3200);
    return () => window.clearTimeout(timer);
  }, [isHome]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-opacity duration-700 ${
        introReady ? 'opacity-100' : 'pointer-events-none opacity-0'
      } ${
        isHome ? 'bg-gradient-to-b from-void/70 to-transparent' : 'border-b border-line bg-void/90 backdrop-blur-md'
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-6 md:px-10" aria-label="Main navigation">
        <Link to="/" className="font-display text-2xl tracking-wide text-ivory">
          {studio.shortName}
          <span className="ml-2 align-middle text-[10px] uppercase tracking-[0.2em] text-gold">Design Studio</span>
        </Link>

        <div className="hidden items-center gap-7 md:flex">
          {LINKS.map((link) => (
            <Link key={link.href} to={link.href} className="ui-label text-sand transition-colors hover:text-ivory">
              {link.label}
            </Link>
          ))}
          <a href={`tel:${studio.phone}`} className="ui-label text-gold hover:text-ivory">
            {studio.phone}
          </a>
        </div>

        <button
          type="button"
          className="ui-label text-ivory md:hidden"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </nav>

      {open && (
        <div className="border-t border-line bg-void px-6 py-5 md:hidden">
          <div className="flex flex-col gap-4">
            {LINKS.map((link) => (
              <Link key={link.href} to={link.href} onClick={() => setOpen(false)} className="ui-label text-sand">
                {link.label}
              </Link>
            ))}
            <a href={`tel:${studio.phone}`} className="ui-label text-gold">
              Call {studio.phone}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

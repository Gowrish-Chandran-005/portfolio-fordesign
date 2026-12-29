import React, { useEffect } from 'react';
import { DRIFTER_IMAGES } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

export type PageRoute = 'home' | 'work' | 'services' | 'project' | 'about' | 'contact' | 'drifter' | 'not-found';

interface NavbarProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
}

const NAV_ITEMS: { id: PageRoute; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'work', label: 'Work' },
  { id: 'services', label: 'Services' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

export const Navbar: React.FC<NavbarProps> = ({
  currentRoute,
  onNavigate,
  mobileMenuOpen,
  setMobileMenuOpen,
}) => {
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileMenuOpen, setMobileMenuOpen]);

  const isActive = (id: PageRoute) => {
    if (id === 'work' && currentRoute === 'project') return true;
    return currentRoute === id;
  };

  return (
    <>
      <header className="sticky top-sm sm:top-md lg:top-lg z-40 px-md sm:px-lg md:px-xl lg:px-3xl">
        <nav
          aria-label="Primary"
          className="max-w-7xl mx-auto bg-surface-card border-2 border-ink rounded-full px-md md:px-lg lg:px-xl py-sm shadow-nav flex items-center justify-between gap-md lg:gap-lg"
        >
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home');
            }}
            className="group inline-flex items-center font-display text-display-md-mobile text-ink tracking-tight whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded transition-transform duration-150 hover:scale-[1.03]"
          >
            <span>G</span>
            <span className="relative inline-flex items-center justify-center">
              <span>O</span>
              <svg
                className="w-2.5 h-2.5 md:w-3 md:h-3 text-secondary absolute transition-transform duration-300 group-hover:rotate-45 group-hover:scale-125"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" />
              </svg>
            </span>
            <span>WRISH</span>
          </a>

          <ul className="hidden md:flex items-center gap-lg lg:gap-xl">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.id);
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.id);
                    }}
                    className={`group relative font-label text-label-lg uppercase pb-xs whitespace-nowrap shrink-0 transition-colors ${
                      active ? 'text-primary' : 'text-on-surface hover:text-primary'
                    }`}
                  >
                    <span className="inline-block transition-transform duration-150 group-hover:-translate-y-0.5">
                      {item.label}
                    </span>
                    {active ? (
                      <svg
                        className="absolute left-0 -bottom-xs w-full h-2 text-primary"
                        viewBox="0 0 60 8"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M2 5.5C18 2.5 42 2.5 58 5.5"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                        />
                      </svg>
                    ) : (
                      <span
                        aria-hidden="true"
                        className="absolute left-0 -bottom-0.5 h-0.5 w-full bg-primary origin-left scale-x-0 transition-transform duration-200 group-hover:scale-x-100 rounded-full"
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-sm shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="hidden md:inline-flex items-center justify-center gap-sm bg-primary text-on-primary border-2 border-ink rounded px-md lg:px-lg py-sm shadow-hard uppercase font-label text-label-lg btn-tactile cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Let&apos;s Talk</span>
            </button>

            <button
              type="button"
              aria-label="Open menu"
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen(true)}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 bg-primary text-on-primary border-2 border-ink rounded-full shadow-hard-sm btn-tactile cursor-pointer"
            >
              <span className="material-symbols-outlined">menu</span>
            </button>
          </div>
        </nav>
      </header>

      {/* FULL-SCREEN MOBILE MENU SHEET */}
      {mobileMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 z-50 bg-surface p-md sm:p-lg flex flex-col justify-between gap-lg overflow-y-auto md:hidden"
        >
          <div className="flex items-center justify-between">
            <span className="font-display text-display-md-mobile text-ink">GOWRISH</span>
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex items-center justify-center w-11 h-11 bg-surface-card text-ink border-2 border-ink rounded-full shadow-hard-sm cursor-pointer"
            >
              <span className="material-symbols-outlined">close</span>
            </button>
          </div>

          <ul className="flex flex-col gap-lg">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.id);
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      setMobileMenuOpen(false);
                      onNavigate(item.id);
                    }}
                    className={`font-display text-display-xl-mobile uppercase block py-xs ${
                      active ? 'text-primary' : 'text-ink'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center justify-between pt-lg border-t-2 border-ink">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onNavigate('contact');
              }}
              className="inline-flex items-center justify-center bg-primary text-on-primary border-2 border-ink rounded px-lg py-md shadow-hard font-label text-label-lg uppercase cursor-pointer"
            >
              <span>Let&apos;s Talk</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onNavigate('drifter');
              }}
              className="inline-flex items-center gap-xs bg-blob-peach border-2 border-ink rounded-full px-sm py-xs cursor-pointer"
            >
              <ResilientImage
                src={DRIFTER_IMAGES.pointing}
                alt="Tiny waving Drifter"
                className="w-8 h-8 rounded-full object-cover object-top border border-ink"
              />
              <span className="font-caption italic text-caption text-ink">Howdy!</span>
            </button>
          </div>
        </div>
      )}
    </>
  );
};

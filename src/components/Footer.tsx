import React from 'react';
import { buildWhatsAppUrl, CONTACT_CONFIG, isWhatsAppConfigured } from '../config/contact';
import { DRIFTER_IMAGES } from '../data/portfolioData';
import { ScrollReveal } from './motion/ScrollReveal';
import { PageRoute } from './Navbar';
import { ResilientImage } from './ResilientImage';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="relative z-10 border-t-2 border-ink bg-surface-card">
      <ScrollReveal
        variant="fadeIn"
        amount={0.1}
        className="max-w-7xl mx-auto px-md sm:px-lg md:px-xl lg:px-3xl py-xl flex flex-wrap items-center justify-between gap-md sm:gap-lg"
      >
        <div className="flex items-center gap-md sm:gap-lg">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="font-display text-display-md-mobile text-ink cursor-pointer transition-colors hover:text-primary"
          >
            GOWRISH
          </button>
          <span className="font-caption italic text-caption text-on-surface-variant">
            © 2026 Gowrish
          </span>
        </div>

        <nav aria-label="Footer" className="flex flex-wrap items-center gap-md sm:gap-lg">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home');
            }}
            className="font-label text-label-sm uppercase text-on-surface hover:text-primary transition-colors"
          >
            Home
          </a>
          <a
            href="#work"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('work');
            }}
            className="font-label text-label-sm uppercase text-on-surface hover:text-primary transition-colors"
          >
            Work
          </a>
          <a
            href="#services"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('services');
            }}
            className="font-label text-label-sm uppercase text-on-surface hover:text-primary transition-colors"
          >
            Services
          </a>
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('about');
            }}
            className="font-label text-label-sm uppercase text-on-surface hover:text-primary transition-colors"
          >
            About
          </a>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('contact');
            }}
            className="font-label text-label-sm uppercase text-on-surface hover:text-primary transition-colors"
          >
            Contact
          </a>
        </nav>

        <div className="flex flex-wrap items-center gap-sm sm:gap-md">
          <a
            href="https://www.instagram.com/dark_passenger.103/"
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram (@dark_passenger.103)"
            className="inline-flex items-center justify-center w-11 h-11 bg-surface border-2 border-ink rounded-full text-ink hover:bg-blob-peach chip-tactile"
          >
            <span className="material-symbols-outlined">photo_camera</span>
          </a>
          <a
            href="https://www.linkedin.com/in/gowrish-chandran-s-16bb64328/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn (/in/gowrish-chandran-s-16bb64328)"
            className="inline-flex items-center justify-center w-11 h-11 bg-surface border-2 border-ink rounded-full text-ink hover:bg-blob-peach chip-tactile"
          >
            <span className="material-symbols-outlined">work</span>
          </a>
          <a
            href={`mailto:${CONTACT_CONFIG.email}`}
            aria-label={`Email ${CONTACT_CONFIG.email}`}
            className="inline-flex items-center justify-center w-11 h-11 bg-surface border-2 border-ink rounded-full text-ink hover:bg-blob-peach chip-tactile"
          >
            <span className="material-symbols-outlined">mail</span>
          </a>
          {isWhatsAppConfigured() && buildWhatsAppUrl() && (
            <a
              href={buildWhatsAppUrl() || '#'}
              target="_blank"
              rel="noreferrer"
              aria-label="Chat on WhatsApp"
              className="inline-flex items-center justify-center w-11 h-11 bg-surface border-2 border-ink rounded-full text-ink hover:bg-blob-peach chip-tactile"
            >
              <span className="material-symbols-outlined">chat</span>
            </a>
          )}

          <button
            type="button"
            onClick={() => onNavigate('drifter')}
            title="View The Drifter Character Sheet & States"
            className="group inline-flex items-center gap-xs bg-blob-peach border-2 border-ink rounded-full px-sm py-xs hover:bg-blob-rose chip-tactile cursor-pointer"
          >
            <ResilientImage
              src={DRIFTER_IMAGES.pointing}
              alt="Small Drifter sticker"
              className="w-7 h-7 rounded-full object-cover object-top border border-ink transition-transform duration-200 group-hover:rotate-6"
            />
            <span className="font-caption italic text-caption text-ink">See ya!</span>
          </button>
        </div>
      </ScrollReveal>
    </footer>
  );
};

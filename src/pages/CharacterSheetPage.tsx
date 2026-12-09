import React, { useState } from 'react';
import { DRIFTER_IMAGES } from '../data/portfolioData';
import { getRowStaggerDelay, STAGGER_TIMING } from '../components/motion/motionConfig';
import { ScaleReveal, ScrollReveal, SlideUp } from '../components/motion/ScrollReveal';
import { PageRoute } from '../components/Navbar';
import { ResilientImage } from '../components/ResilientImage';

interface CharacterSheetPageProps {
  onNavigate: (route: PageRoute) => void;
  forceReducedMotion: boolean;
  onToggleReducedMotion: () => void;
}

const BUBBLES = [
  '"Well, look who\'s here."',
  '"Take a look around."',
  '"Pleased to meet ya."',
  '"Nice one."',
  '"Right this way."',
];

export const CharacterSheetPage: React.FC<CharacterSheetPageProps> = ({
  onNavigate,
  forceReducedMotion,
  onToggleReducedMotion,
}) => {
  const [hatTipPreview, setHatTipPreview] = useState(false);
  const [activeBubbleIdx, setActiveBubbleIdx] = useState(0);

  return (
    <div className="max-w-7xl mx-auto px-md sm:px-lg md:px-xl lg:px-3xl pt-lg sm:pt-xl md:pt-2xl pb-2xl md:pb-3xl flex flex-col gap-xl sm:gap-2xl md:gap-3xl">
      {/* HEADER */}
      <ScrollReveal
        variant="heading"
        immediate
        className="border-b-2 border-ink pb-lg flex flex-wrap items-end justify-between gap-lg"
      >
        <div>
          <span className="font-label text-label-sm uppercase text-primary block mb-xs">
            Character &amp; Motion Spec
          </span>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface uppercase">
            &ldquo;The Drifter&rdquo; <span className="text-primary">Master Sheet</span> &amp; States
          </h1>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="font-label text-label-sm uppercase text-ink underline decoration-2 underline-offset-4 hover:text-primary hover:underline-offset-8 transition-all duration-150 cursor-pointer"
        >
          ← Back to Portfolio Home
        </button>
      </ScrollReveal>

      {/* MASTER POSE SHEET */}
      <section className="flex flex-col gap-md">
        <ScrollReveal variant="heading" delay={0.08} immediate className="flex flex-wrap items-baseline justify-between gap-sm">
          <h2 className="font-display text-display-md-mobile md:text-display-md uppercase text-on-surface">
            01 Character Pose &amp; Expression Sheet
          </h2>
          <span className="font-label text-label-sm uppercase text-on-surface-variant">
            10 Poses + 5 Expressions · #2A2220 Ink
          </span>
        </ScrollReveal>
        <ScaleReveal kind="artwork" delay={0.14} immediate>
          <div className="bg-surface-card border-2 border-ink rounded-card p-md md:p-lg shadow-hard">
            <ResilientImage
              src={DRIFTER_IMAGES.poseSheet}
              alt="Master 10-pose and 5-expression sheet for The Drifter"
              className="w-full rounded-md border-2 border-ink"
            />
          </div>
        </ScaleReveal>
      </section>

      {/* STATES & TRANSITION FRAMES */}
      <section className="flex flex-col gap-md">
        <ScrollReveal variant="heading">
          <h2 className="font-display text-display-md-mobile md:text-display-md uppercase text-on-surface">
            02 States &amp; Transition Storyboard
          </h2>
        </ScrollReveal>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg">
          {/* Frame 1: Idle -> Hat-Tip */}
          <ScrollReveal variant="card" delay={getRowStaggerDelay(0, 3, STAGGER_TIMING.base)}>
            <article
              onMouseEnter={() => setHatTipPreview(true)}
              onMouseLeave={() => setHatTipPreview(false)}
              onClick={() => setHatTipPreview((v) => !v)}
              className="bg-surface-card paper-dots border-2 border-ink rounded-card p-lg flex flex-col gap-sm h-full card-lift cursor-pointer"
            >
              <span className="font-label text-label-sm uppercase text-primary">
                Frame 01 · Idle → Hat-Tip (Hover/Tap)
              </span>
              <div className="bg-blob-peach border-2 border-ink rounded-md p-md h-40 flex items-center justify-around">
                <ResilientImage
                  src={hatTipPreview ? DRIFTER_IMAGES.pointing : DRIFTER_IMAGES.signboard}
                  alt="Drifter idle and hat-tip pose"
                  className="h-32 object-contain mix-blend-multiply transition-transform duration-200"
                />
                <span className="font-caption italic text-caption text-ink">
                  {hatTipPreview ? 'Hat-Tip Active' : 'Idle Breath'}
                </span>
              </div>
              <p className="font-body text-body-md text-on-surface-variant">
                Subtle 4s idle breath shifts into a crisp hat-tip when hovering the hero blob.
              </p>
            </article>
          </ScrollReveal>

          {/* Frame 2: Page Transition Walking */}
          <ScrollReveal variant="card" delay={getRowStaggerDelay(1, 3, STAGGER_TIMING.base)}>
            <article className="bg-surface-card paper-dots border-2 border-ink rounded-card p-lg flex flex-col gap-sm h-full card-lift">
              <span className="font-label text-label-sm uppercase text-primary">
                Frame 02 · Page Transition
              </span>
              <div className="bg-blob-sand border-2 border-ink rounded-md p-md h-40 flex flex-col justify-end relative overflow-hidden">
                <div className="flex items-center justify-between border-t-2 border-ink pt-sm">
                  <span className="font-caption italic text-caption text-ink">Dust-puff trail</span>
                  <ResilientImage
                    src={DRIFTER_IMAGES.pointing}
                    alt="Walking across bottom"
                    className="w-12 h-16 object-contain mix-blend-multiply"
                  />
                </div>
              </div>
              <p className="font-body text-body-md text-on-surface-variant">
                Editorial route fade-settle paired with contextual bottom-right companion poses.
              </p>
            </article>
          </ScrollReveal>

          {/* Frame 3: Hover Reaction */}
          <ScrollReveal variant="card" delay={getRowStaggerDelay(2, 3, STAGGER_TIMING.base)}>
            <article className="bg-surface-card paper-dots border-2 border-ink rounded-card p-lg flex flex-col gap-sm h-full card-lift group">
              <span className="font-label text-label-sm uppercase text-primary">
                Frame 03 · Card Hover Reaction
              </span>
              <div className="bg-surface border-2 border-ink rounded-md p-md h-40 relative flex items-center justify-center">
                <div className="bg-blob-rose border-2 border-ink rounded-md px-md py-sm shadow-hard group-hover:-translate-y-1 transition-transform">
                  <span className="font-label text-label-sm uppercase text-primary">
                    View Case →
                  </span>
                </div>
                <span className="absolute top-sm right-sm bg-surface-card border-2 border-ink rounded-full px-sm py-xs font-caption italic text-caption">
                  &ldquo;Nice one.&rdquo;
                </span>
              </div>
              <p className="font-body text-body-md text-on-surface-variant">
                Card lifts, offset shadow deepens, and peeking Drifter pops a micro-bubble.
              </p>
            </article>
          </ScrollReveal>

          {/* Frame 4: Speech Bubble Variants */}
          <ScrollReveal variant="card" delay={getRowStaggerDelay(3, 3, STAGGER_TIMING.base)}>
            <article
              onClick={() => setActiveBubbleIdx((i) => (i + 1) % BUBBLES.length)}
              className="bg-surface-card paper-dots border-2 border-ink rounded-card p-lg flex flex-col gap-sm h-full card-lift cursor-pointer"
            >
              <span className="font-label text-label-sm uppercase text-primary">
                Frame 04 · Speech Bubbles (Click to cycle)
              </span>
              <div className="bg-blob-peach border-2 border-ink rounded-md p-md h-40 flex flex-col justify-center gap-xs">
                <span className="self-start bg-surface-card border-2 border-ink rounded-full px-sm py-xs font-caption italic text-caption">
                  {BUBBLES[activeBubbleIdx]}
                </span>
                <span className="self-end bg-surface-card border-2 border-ink rounded-full px-sm py-xs font-caption italic text-caption">
                  {BUBBLES[(activeBubbleIdx + 1) % BUBBLES.length]}
                </span>
              </div>
              <p className="font-body text-body-md text-on-surface-variant">
                Instrument Serif italic inside pill containers with 2px ink borders.
              </p>
            </article>
          </ScrollReveal>

          {/* Frame 5: Mobile Menu Open */}
          <ScrollReveal variant="card" delay={getRowStaggerDelay(4, 3, STAGGER_TIMING.base)}>
            <article className="bg-surface-card paper-dots border-2 border-ink rounded-card p-lg flex flex-col gap-sm h-full card-lift">
              <span className="font-label text-label-sm uppercase text-primary">
                Frame 05 · Mobile Sheet Open
              </span>
              <div className="bg-surface border-2 border-ink rounded-md p-md h-40 flex flex-col justify-between">
                <div className="font-display text-display-md-mobile text-primary uppercase leading-none">
                  HOME / WORK / ABOUT
                </div>
                <div className="flex justify-between items-center">
                  <button
                    type="button"
                    onClick={() => onNavigate('contact')}
                    className="px-sm py-xs bg-primary text-on-primary border-2 border-ink rounded font-label text-label-sm uppercase btn-tactile cursor-pointer"
                  >
                    Let&apos;s Talk
                  </button>
                  <span className="font-caption italic text-caption">Tiny waving sticker</span>
                </div>
              </div>
              <p className="font-body text-body-md text-on-surface-variant">
                Full-screen sheet with condensed display links and 44px+ touch targets.
              </p>
            </article>
          </ScrollReveal>

          {/* Frame 6: Reduced Motion */}
          <ScrollReveal variant="card" delay={getRowStaggerDelay(5, 3, STAGGER_TIMING.base)}>
            <article className="bg-surface-card paper-dots border-2 border-ink rounded-card p-lg flex flex-col gap-sm h-full card-lift">
              <span className="font-label text-label-sm uppercase text-primary">
                Frame 06 · Reduced Motion
              </span>
              <div className="bg-blob-sand border-2 border-ink rounded-md p-md h-40 flex flex-col items-center justify-center gap-xs">
                <ResilientImage
                  src={DRIFTER_IMAGES.crate}
                  alt="Static pose"
                  className="w-16 h-16 object-contain mix-blend-multiply"
                />
                <button
                  type="button"
                  onClick={onToggleReducedMotion}
                  aria-pressed={forceReducedMotion}
                  className={`px-md py-xs border-2 border-ink rounded-full font-label text-label-sm uppercase chip-tactile cursor-pointer ${
                    forceReducedMotion
                      ? 'bg-primary text-on-primary'
                      : 'bg-surface-card text-ink'
                  }`}
                >
                  {forceReducedMotion ? 'Reduced Motion: ON' : 'Reduced Motion: OFF'}
                </button>
              </div>
              <p className="font-body text-body-md text-on-surface-variant">
                Honours prefers-reduced-motion: disables scroll reveals, character drift, and marquee scroll.
              </p>
            </article>
          </ScrollReveal>
        </div>
      </section>

      {/* DESIGN vs BUILD NOTE */}
      <SlideUp>
        <section className="bg-blob-sand border-2 border-ink rounded-card p-lg md:p-2xl grid grid-cols-1 md:grid-cols-2 gap-xl">
          <div>
            <span className="font-label text-label-sm uppercase text-primary block mb-xs">
              Visual Architecture
            </span>
            <h2 className="font-display text-display-md-mobile md:text-display-md uppercase text-on-surface mb-sm">
              Editorial Craft
            </h2>
            <p className="font-body text-body-md text-on-surface">
              Responsive 1440px &amp; 390px grids, warm paper textures, three-voice typography (Anton, DM Sans, Instrument Serif), and character placement rules across every view.
            </p>
          </div>
          <div>
            <span className="font-label text-label-sm uppercase text-primary block mb-xs">
              Global Motion System
            </span>
            <h2 className="font-display text-display-md-mobile md:text-display-md uppercase text-on-surface mb-sm">
              Live Behaviour
            </h2>
            <p className="font-body text-body-md text-on-surface">
              Unified ScrollReveal, StaggerContainer, and ScaleReveal primitives using smooth ease-out curves, once-only viewport triggers, contextual Drifter poses, and full prefers-reduced-motion support.
            </p>
          </div>
        </section>
      </SlideUp>
    </div>
  );
};

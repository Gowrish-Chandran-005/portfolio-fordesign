import React, { useState } from 'react';
import {
  DRIFTER_IMAGES,
  PROJECTS,
  ProjectCategory,
  TOOLS_AND_SOFTWARE,
} from '../data/portfolioData';
import { MarqueeRibbon } from '../components/MarqueeRibbon';
import {
  FadeIn,
  ScaleReveal,
  ScrollReveal,
  SlideUp,
  StaggerContainer,
  StaggerItem,
} from '../components/motion/ScrollReveal';
import { STAGGER_TIMING } from '../components/motion/motionConfig';
import { PageRoute } from '../components/Navbar';
import { ProjectCard } from '../components/ProjectCard';
import { ResilientImage } from '../components/ResilientImage';

interface HomePageProps {
  onNavigate: (route: PageRoute) => void;
  onSelectProject: (slug: string) => void;
  onOpenCategory: (category: ProjectCategory) => void;
  forceReducedMotion?: boolean;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onSelectProject,
  onOpenCategory,
  forceReducedMotion = false,
}) => {
  const [drifterHovered, setDrifterHovered] = useState(false);

  const featuredProjects = PROJECTS.filter((p) => p.featuredOnHome).slice(0, 3);
  const socialMediaProjects = PROJECTS.filter(
    (p) => p.category === 'Social Media Creatives'
  );
  const videoProjects = PROJECTS.filter(
    (p) => p.category === 'Video Editing & Motion Graphics'
  );
  const homeTools = TOOLS_AND_SOFTWARE.filter((t) => t.featuredHome);

  const scrollToFeatured = () => {
    const el = document.getElementById('featured-work');
    if (el) {
      el.scrollIntoView({ behavior: forceReducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <div className="overflow-x-hidden">
      {/* HERO SECTION */}
      <section className="relative max-w-7xl mx-auto px-md sm:px-lg md:px-xl lg:px-3xl pt-lg sm:pt-xl lg:pt-3xl pb-xl sm:pb-2xl lg:pb-3xl">
        {/* Subtle background rose blob */}
        <div
          className="hidden md:block absolute -left-2xl top-2xl w-80 h-80 bg-blob-rose opacity-60 blob-shape-2 -z-10"
          aria-hidden="true"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-lg lg:gap-xl items-center">
          {/* Left Column: Display Headline & CTAs */}
          <div className="lg:col-span-7 flex flex-col gap-lg lg:gap-xl">
            <ScrollReveal variant="heading" immediate className="relative">
              {/* Hand-drawn sparkle doodle */}
              <svg
                className="hidden md:block w-8 h-8 text-ink mb-sm"
                viewBox="0 0 32 32"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M16 2L18.5 13.5L30 16L18.5 18.5L16 30L13.5 18.5L2 16L13.5 13.5L16 2Z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
              </svg>
              <h1 className="font-display text-display-xl-mobile md:text-display-xl text-on-surface uppercase text-balance">
                Designing ideas into <span className="text-primary">visual experiences.</span>
              </h1>
            </ScrollReveal>

            {/* Mobile supporting text */}
            <ScrollReveal variant="paragraph" delay={0.1} immediate className="lg:hidden">
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                Graphic designer exploring visual identities, experimental posters, typography and digital experiences.
              </p>
            </ScrollReveal>

            {/* Mobile & Tablet Centered Cowboy Blob */}
            <ScaleReveal kind="illustration" delay={0.15} immediate className="lg:hidden flex justify-center py-xs">
              <div
                onClick={() => setDrifterHovered((v) => !v)}
                className="relative bg-blob-peach border-2 border-ink blob-shape-1 p-md sm:p-lg w-52 sm:w-64 md:w-72 flex flex-col items-center cursor-pointer"
              >
                <div className="bg-surface-card border-2 border-ink rounded-full px-sm py-xs shadow-hard-sm -mt-md mb-xs text-center">
                  <span className="font-caption italic text-caption text-ink">
                    {drifterHovered ? '"Tip o\' the hat, partner."' : '"Well, look who\'s here."'}
                  </span>
                </div>
                <ResilientImage
                  src={DRIFTER_IMAGES.signboard}
                  alt="The Drifter leaning on PORTFOLIO '26 signboard"
                  className={`w-36 h-44 sm:w-44 sm:h-56 md:w-52 md:h-64 object-contain mix-blend-multiply ${
                    forceReducedMotion ? '' : 'animate-drifter-idle'
                  }`}
                />
              </div>
            </ScaleReveal>

            <ScrollReveal
              variant="paragraph"
              delay={0.16}
              immediate
              className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-md lg:gap-lg pt-xs lg:pt-sm"
            >
              <button
                type="button"
                onClick={() => onNavigate('work')}
                className="group w-full sm:w-auto min-h-12 inline-flex items-center justify-center gap-sm bg-primary text-on-primary border-2 border-ink rounded px-xl py-md shadow-hard uppercase font-label text-label-lg btn-tactile cursor-pointer"
              >
                <span>Explore Selected Work</span>
                <span
                  className="material-symbols-outlined text-lg transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                >
                  arrow_forward
                </span>
              </button>

              <a
                href="#about"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('about');
                }}
                className="min-h-11 inline-flex items-center justify-center gap-xs font-label text-label-lg uppercase text-ink underline decoration-2 underline-offset-4 hover:text-primary hover:underline-offset-8 transition-all duration-150"
              >
                <span>About me</span>
              </a>

              <button
                type="button"
                onClick={scrollToFeatured}
                aria-label="Scroll to selected work"
                className="hidden sm:inline-flex items-center justify-center w-12 h-12 bg-surface-card text-ink border-2 border-ink rounded-full shadow-hard-sm hover:bg-blob-peach btn-tactile cursor-pointer"
              >
                <span className="material-symbols-outlined">arrow_downward</span>
              </button>
            </ScrollReveal>
          </div>

          {/* Right Column (Desktop): Rotated Intro Block + Peach Blob + The Drifter */}
          <div className="hidden lg:flex lg:col-span-5 relative flex-col items-end">
            <SlideUp delay={0.12} immediate className="w-full flex justify-end mb-lg z-20">
              <div className="bg-surface-card border-2 border-ink rounded-md p-md w-full max-w-[320px] -rotate-2 shadow-hard-sm transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:rotate-0 hover:-translate-y-1 hover:shadow-hard">
                <p className="font-body text-body-md text-on-surface text-pretty">
                  Graphic designer exploring visual identities, experimental posters, typography and digital experiences.
                </p>
              </div>
            </SlideUp>

            <ScaleReveal kind="illustration" delay={0.2} immediate className="relative w-full flex justify-center">
              <div
                onMouseEnter={() => setDrifterHovered(true)}
                onMouseLeave={() => setDrifterHovered(false)}
                className="relative bg-blob-peach border-2 border-ink blob-shape-1 p-lg w-full max-w-[448px] flex flex-col items-center transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.01]"
              >
                {/* Speech Bubble */}
                <div className="self-start -ml-md -mt-md bg-surface-card border-2 border-ink rounded-full px-md py-sm shadow-hard-sm z-20 transition-transform duration-200">
                  <p className="font-accent italic text-accent-serif text-ink">
                    {drifterHovered ? '"Tip o\' the hat, partner."' : '"Well, look who\'s here."'}
                  </p>
                </div>

                <ResilientImage
                  src={DRIFTER_IMAGES.signboard}
                  alt="The Drifter cowboy mascot leaning on a wooden signboard reading PORTFOLIO '26"
                  className={`w-72 h-96 object-contain mix-blend-multiply -mt-sm transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    drifterHovered && !forceReducedMotion ? '-rotate-1 scale-[1.02]' : ''
                  } ${forceReducedMotion ? '' : 'animate-drifter-idle'}`}
                />

                {/* Hand-drawn squiggle arrow pointing toward CTA */}
                <svg
                  className="w-24 h-12 text-ink -ml-2xl -mt-md"
                  viewBox="0 0 100 48"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M92 8C72 6 62 28 42 24C28 21 20 34 8 38"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M16 30L6 39L18 44"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </ScaleReveal>
          </div>
        </div>
      </section>

      {/* TILTED GOLD MARQUEE RIBBON */}
      <FadeIn>
        <MarqueeRibbon forceReducedMotion={forceReducedMotion} />
      </FadeIn>

      {/* FEATURED WORK SECTION */}
      <section id="featured-work" className="relative max-w-7xl mx-auto px-md sm:px-lg md:px-xl lg:px-3xl py-xl sm:py-2xl lg:py-section">
        <div className="relative mb-xl md:mb-2xl">
          <ScrollReveal variant="heading">
            <span
              className="font-display text-display-lg-mobile md:text-display-xl uppercase ghost-outline-mobile md:ghost-outline select-none pointer-events-none block leading-none"
              aria-hidden="true"
            >
              SELECTED
            </span>
          </ScrollReveal>
          <div className="-mt-md md:-mt-xl flex flex-wrap items-end justify-between gap-md">
            <ScrollReveal variant="heading" delay={0.05}>
              <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface uppercase">
                Featured <span className="text-primary">Work</span>
              </h2>
            </ScrollReveal>
            <ScrollReveal variant="paragraph" delay={0.14}>
              <button
                type="button"
                onClick={() => onNavigate('work')}
                className="font-label text-label-lg uppercase text-ink underline decoration-2 underline-offset-4 hover:text-primary hover:underline-offset-8 transition-all duration-150 cursor-pointer"
              >
                View all {PROJECTS.length} projects →
              </button>
            </ScrollReveal>
          </div>
        </div>

        {/* 3 Large Stacked-Paper Project Cards — 1 col mobile, balanced 2-col tablet, 3-col desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-xl items-start">
          {featuredProjects[0] && (
            <ScrollReveal variant="card" delay={0} className="md:col-span-1 lg:col-span-4">
              <ProjectCard
                project={featuredProjects[0]}
                onSelect={onSelectProject}
                imageHeightClass="h-72 sm:h-80 lg:h-[400px]"
                labelOverride={featuredProjects[0].homeLabel}
              />
            </ScrollReveal>
          )}

          {featuredProjects[1] && (
            <ScrollReveal variant="card" delay={0.1} className="md:col-span-1 lg:col-span-4 lg:mt-xl">
              <ProjectCard
                project={featuredProjects[1]}
                onSelect={onSelectProject}
                imageHeightClass="h-72 sm:h-80 lg:h-[380px]"
                labelOverride={featuredProjects[1].homeLabel}
              />
            </ScrollReveal>
          )}

          {featuredProjects[2] && (
            <ScrollReveal variant="card" delay={0.2} className="md:col-span-2 md:max-w-[calc(50%-16px)] md:mx-auto md:w-full lg:max-w-none lg:col-span-4">
              <ProjectCard
                project={featuredProjects[2]}
                onSelect={onSelectProject}
                imageHeightClass="h-72 sm:h-80 lg:h-[360px]"
                labelOverride={featuredProjects[2].homeLabel}
              />
            </ScrollReveal>
          )}
        </div>

        {/* SOCIAL MEDIA CREATIVES CATEGORY LANDING SECTION */}
        <section
          aria-labelledby="social-media-creatives-heading"
          className="mt-2xl md:mt-3xl pt-2xl border-t-2 border-ink"
        >
          <div className="relative mb-xl md:mb-2xl">
            <ScrollReveal variant="heading">
              <span
                className="font-display text-display-lg-mobile md:text-display-xl uppercase ghost-outline-mobile md:ghost-outline select-none pointer-events-none block leading-none"
                aria-hidden="true"
              >
                CAMPAIGNS
              </span>
            </ScrollReveal>
            <div className="-mt-md md:-mt-xl flex flex-wrap items-end justify-between gap-md">
              <ScrollReveal variant="heading" delay={0.05}>
                <h2
                  id="social-media-creatives-heading"
                  className="font-display text-display-lg-mobile md:text-display-lg text-on-surface uppercase"
                >
                  Social Media <span className="text-primary">Creatives</span>
                </h2>
              </ScrollReveal>
              <ScrollReveal variant="paragraph" delay={0.14}>
                <button
                  type="button"
                  onClick={() => onOpenCategory('Social Media Creatives')}
                  className="font-label text-label-lg uppercase text-ink underline decoration-2 underline-offset-4 hover:text-primary hover:underline-offset-8 transition-all duration-150 cursor-pointer"
                >
                  Open full category ({socialMediaProjects.length} campaigns) →
                </button>
              </ScrollReveal>
            </div>
            <ScrollReveal variant="paragraph" delay={0.1} className="mt-md">
              <p className="font-body text-body-md md:text-body-lg text-on-surface-variant max-w-prose text-pretty">
                Brand launches, product advertisements, multi-slide carousels, cultural festival identities, and conceptual concert visuals—art-directed for social feeds with distinct typography and colour systems.
              </p>
            </ScrollReveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-xl items-start">
            {socialMediaProjects.map((project, idx) => (
              <ScrollReveal
                key={project.id}
                variant="card"
                delay={(idx % 3) * 0.08}
                className={
                  idx < 2
                    ? 'md:col-span-1 lg:col-span-6'
                    : 'md:col-span-1 lg:col-span-4'
                }
              >
                <ProjectCard
                  project={project}
                  onSelect={onSelectProject}
                  imageHeightClass={
                    idx < 2
                      ? 'h-72 sm:h-80 lg:h-[420px]'
                      : 'h-72 sm:h-80 lg:h-[340px]'
                  }
                  labelOverride={project.homeLabel}
                />
              </ScrollReveal>
            ))}
          </div>
        </section>

        {/* VIDEO EDITING & MOTION GRAPHICS SECTION */}
        {videoProjects.length > 0 && (
          <section
            aria-labelledby="video-motion-heading"
            className="mt-2xl md:mt-3xl pt-2xl border-t-2 border-ink"
          >
            <div className="relative mb-xl md:mb-2xl">
              <ScrollReveal variant="heading">
                <span
                  className="font-display text-display-lg-mobile md:text-display-xl uppercase ghost-outline-mobile md:ghost-outline select-none pointer-events-none block leading-none"
                  aria-hidden="true"
                >
                  MOTION
                </span>
              </ScrollReveal>
              <div className="-mt-md md:-mt-xl flex flex-wrap items-end justify-between gap-md">
                <ScrollReveal variant="heading" delay={0.05}>
                  <h2
                    id="video-motion-heading"
                    className="font-display text-display-lg-mobile md:text-display-lg text-on-surface uppercase"
                  >
                    Video Editing &amp; <span className="text-primary">Motion Graphics</span>
                  </h2>
                </ScrollReveal>
                <ScrollReveal variant="paragraph" delay={0.14}>
                  <button
                    type="button"
                    onClick={() => onOpenCategory('Video Editing & Motion Graphics')}
                    className="font-label text-label-lg uppercase text-ink underline decoration-2 underline-offset-4 hover:text-primary hover:underline-offset-8 transition-all duration-150 cursor-pointer"
                  >
                    Open Video &amp; Motion ({videoProjects.length}) →
                  </button>
                </ScrollReveal>
              </div>
              <ScrollReveal variant="paragraph" delay={0.1} className="mt-md">
                <p className="font-body text-body-md md:text-body-lg text-on-surface-variant max-w-prose text-pretty">
                  Retention-driven 9:16 Reels, kinetic typography, animated HUD counters, and crisp story pacing edited in DaVinci Resolve.
                </p>
              </ScrollReveal>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-xl items-start">
              {videoProjects.map((project, idx) => (
                <ScrollReveal
                  key={project.id}
                  variant="card"
                  delay={(idx % 2) * 0.08}
                  className="md:col-span-1 lg:col-span-6"
                >
                  <ProjectCard
                    project={project}
                    onSelect={onSelectProject}
                    imageHeightClass="h-72 sm:h-80 lg:h-[420px]"
                    labelOverride={project.homeLabel}
                  />
                </ScrollReveal>
              ))}
            </div>
          </section>
        )}

        {/* SKILLS & TOOLS STRIP */}
        <div className="mt-2xl md:mt-3xl pt-xl border-t-2 border-ink flex flex-wrap items-center justify-between gap-md">
          <ScrollReveal variant="paragraph">
            <span className="font-label text-label-lg uppercase text-on-surface-variant">
              Tools &amp; Craft
            </span>
          </ScrollReveal>
          <StaggerContainer
            stagger={STAGGER_TIMING.tight}
            className="flex flex-wrap items-center gap-sm"
          >
            {homeTools.map((tool) => (
              <StaggerItem key={tool.name} variant="slideUp">
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="group inline-flex items-center gap-sm px-md py-sm bg-surface-card text-ink border-2 border-ink rounded-full font-label text-label-sm uppercase hover:bg-primary-container chip-tactile cursor-pointer"
                >
                  <span
                    className="material-symbols-outlined text-primary transition-transform duration-200 group-hover:scale-110"
                    aria-hidden="true"
                  >
                    {tool.icon}
                  </span>
                  <span>{tool.name}</span>
                </button>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* CLOSING CTA BAND */}
      <section className="max-w-7xl mx-auto px-md sm:px-lg md:px-xl lg:px-3xl pb-xl sm:pb-2xl lg:pb-3xl">
        <SlideUp>
          <div className="relative bg-blob-sand border-2 border-ink rounded-card p-lg md:p-2xl grid grid-cols-1 lg:grid-cols-12 gap-lg lg:gap-xl items-center">
            <div className="lg:col-span-7 flex flex-col gap-md">
              <ScrollReveal variant="paragraph">
                <span className="hidden md:block font-label text-label-sm uppercase text-primary">
                  Available for commissions &amp; collaborations
                </span>
              </ScrollReveal>
              <ScrollReveal variant="heading" delay={0.06}>
                <div className="flex items-center gap-md lg:block">
                  <ResilientImage
                    src={DRIFTER_IMAGES.crate}
                    alt="The Drifter sitting on wooden crate"
                    className="lg:hidden w-16 h-16 rounded-full border-2 border-ink object-cover bg-surface shrink-0"
                  />
                  <h2 className="font-display text-display-md-mobile md:text-display-lg text-on-surface uppercase">
                    Got something <span className="text-primary">in mind?</span>
                  </h2>
                </div>
              </ScrollReveal>
              <ScrollReveal variant="paragraph" delay={0.12}>
                <p className="hidden md:block font-body text-body-lg text-on-surface max-w-prose">
                  From bold exhibition posters to complete brand identities, let&apos;s build something tactile and unforgettable.
                </p>
              </ScrollReveal>
              <ScrollReveal variant="paragraph" delay={0.18} className="pt-xs md:pt-sm">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="group w-full sm:w-auto min-h-12 inline-flex items-center justify-center gap-sm bg-primary text-on-primary border-2 border-ink rounded px-xl py-md shadow-hard uppercase font-label text-label-lg btn-tactile cursor-pointer"
                >
                  <span>Start a Project</span>
                  <span
                    className="material-symbols-outlined transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  >
                    arrow_forward
                  </span>
                </button>
              </ScrollReveal>
            </div>

            <ScaleReveal kind="illustration" delay={0.14} className="hidden lg:flex lg:col-span-5 justify-end">
              <div className="bg-surface border-2 border-ink rounded-card p-md shadow-hard-sm transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-hard">
                <ResilientImage
                  src={DRIFTER_IMAGES.crate}
                  alt="The Drifter sitting on a wooden crate"
                  className="w-56 h-56 object-contain mix-blend-multiply"
                />
              </div>
            </ScaleReveal>
          </div>
        </SlideUp>
      </section>
    </div>
  );
};

import React, { useMemo, useState } from 'react';
import {
  CATEGORIES,
  DRIFTER_IMAGES,
  PROJECTS,
  ProjectCategory,
} from '../data/portfolioData';
import { MarqueeRibbon } from '../components/MarqueeRibbon';
import { getRowStaggerDelay, STAGGER_TIMING } from '../components/motion/motionConfig';
import {
  FadeIn,
  ScaleReveal,
  ScrollReveal,
  StaggerContainer,
  StaggerItem,
} from '../components/motion/ScrollReveal';
import { ProjectCard } from '../components/ProjectCard';
import { ResilientImage } from '../components/ResilientImage';

interface SelectedWorkPageProps {
  onSelectProject: (slug: string) => void;
  selectedCategory?: ProjectCategory;
  onCategoryChange?: (category: ProjectCategory) => void;
  forceReducedMotion?: boolean;
}

export const SelectedWorkPage: React.FC<SelectedWorkPageProps> = ({
  onSelectProject,
  selectedCategory: controlledCategory,
  onCategoryChange,
  forceReducedMotion = false,
}) => {
  const [internalCategory, setInternalCategory] = useState<ProjectCategory>('All');
  const selectedCategory = controlledCategory ?? internalCategory;
  const setSelectedCategory = onCategoryChange ?? setInternalCategory;

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return PROJECTS;
    return PROJECTS.filter((project) => project.category === selectedCategory);
  }, [selectedCategory]);

  const getColumnSpanClass = (span: 'wide' | 'tall' | 'square', idx: number) => {
    if (selectedCategory !== 'All') {
      return idx === 0 && filteredProjects.length > 1 ? 'md:col-span-6' : 'md:col-span-6';
    }
    if (span === 'wide') return 'lg:col-span-8 md:col-span-6';
    return 'lg:col-span-4 md:col-span-6';
  };

  const getHeightClass = (span: 'wide' | 'tall' | 'square') => {
    if (span === 'tall') return 'h-72 sm:h-80 md:h-[400px] lg:h-[420px]';
    if (span === 'wide') return 'h-72 sm:h-80 md:h-[380px] lg:h-[400px]';
    return 'h-72 sm:h-80';
  };

  return (
    <div className="max-w-7xl mx-auto px-md sm:px-lg md:px-xl lg:px-3xl pt-lg sm:pt-xl md:pt-2xl pb-xl sm:pb-2xl md:pb-3xl">
      {/* HEADER WITH GHOST "WORK" & COWBOY POINTING AT LEFT */}
      <section className="relative mb-xl md:mb-2xl grid grid-cols-1 lg:grid-cols-12 gap-lg lg:gap-xl items-end">
        <ScaleReveal
          kind="illustration"
          immediate
          className="lg:col-span-4 flex flex-wrap sm:flex-nowrap items-end gap-sm sm:gap-md order-2 lg:order-1"
        >
          <ResilientImage
            src={DRIFTER_IMAGES.pointing}
            alt="The Drifter pointing toward the work grid"
            className={`w-28 h-36 sm:w-32 sm:h-40 md:w-44 md:h-56 object-contain mix-blend-multiply shrink-0 ${
              forceReducedMotion ? '' : 'animate-drifter-idle'
            }`}
          />
          <div className="bg-surface-card border-2 border-ink rounded-full px-md py-sm shadow-hard-sm mb-sm sm:mb-lg md:mb-2xl -ml-2 sm:-ml-4 md:-ml-lg max-w-full">
            <p className="font-accent italic text-accent-serif text-ink">
              &ldquo;Take a look around.&rdquo;
            </p>
          </div>
        </ScaleReveal>

        <ScrollReveal variant="heading" delay={0.06} immediate className="lg:col-span-8 order-1 lg:order-2">
          <span
            className="font-display text-display-lg-mobile md:text-display-xl uppercase ghost-outline-mobile md:ghost-outline select-none pointer-events-none block leading-none"
            aria-hidden="true"
          >
            WORK
          </span>
          <h1 className="font-display text-display-xl-mobile md:text-display-xl text-on-surface uppercase -mt-md md:-mt-xl">
            Selected <span className="text-primary">Work</span>
          </h1>
        </ScrollReveal>
      </section>

      {/* FILTER CHIPS */}
      <section aria-label="Project categories" className="mb-2xl">
        <StaggerContainer
          immediate
          stagger={STAGGER_TIMING.tight}
          delayChildren={0.1}
          className="flex flex-wrap items-center gap-sm md:gap-md"
        >
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <StaggerItem key={category} variant="slideUp" duration={0.48}>
                <button
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`inline-flex items-center px-md py-sm border-2 border-ink rounded-full font-label text-label-sm uppercase chip-tactile cursor-pointer whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-primary text-on-primary shadow-hard-sm'
                      : 'bg-surface-card text-ink hover:bg-primary-container'
                  }`}
                >
                  <span>{category}</span>
                </button>
              </StaggerItem>
            );
          })}
          <StaggerItem variant="fadeIn" className="w-full sm:w-auto sm:ml-auto pt-xs sm:pt-0">
            <span className="font-caption italic text-caption text-on-surface-variant tabular-nums">
              Showing {filteredProjects.length}{' '}
              {filteredProjects.length === 1 ? 'project' : 'projects'}
            </span>
          </StaggerItem>
        </StaggerContainer>
      </section>

      {/* CATEGORY LANDING INTRO WHEN SOCIAL MEDIA CREATIVES IS SELECTED */}
      {selectedCategory === 'Social Media Creatives' && (
        <section className="mb-2xl bg-blob-sand border-2 border-ink rounded-card p-lg md:p-xl shadow-hard-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-lg items-center">
            <div className="lg:col-span-8 flex flex-col gap-sm">
              <span className="font-label text-label-sm uppercase text-primary">
                Curated Category · 05 Campaigns · 16 Creatives
              </span>
              <h2 className="font-display text-display-md-mobile md:text-display-lg text-on-surface uppercase">
                Social Media <span className="text-primary">Creatives</span>
              </h2>
              <p className="font-body text-body-md md:text-body-lg text-on-surface-variant max-w-prose text-pretty">
                Coordinated brand campaigns, Instagram promotional posts, product advertisements, multi-slide carousels, and event &amp; concert identities—each built with its own typography system, colour theory, and visual storytelling.
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-wrap gap-xs lg:justify-end">
              {[
                'Brand Campaigns',
                'Product Ads',
                'Carousels',
                'Festival Systems',
                'Concert Key Visuals',
              ].map((tag) => (
                <span
                  key={tag}
                  className="px-sm py-xs bg-surface-card border-2 border-ink rounded-full font-label text-label-sm uppercase text-ink"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CATEGORY LANDING INTRO WHEN VIDEO EDITING & MOTION GRAPHICS IS SELECTED */}
      {selectedCategory === 'Video Editing & Motion Graphics' && (
        <section className="mb-2xl bg-blob-rose border-2 border-ink rounded-card p-lg md:p-xl shadow-hard-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-lg items-center">
            <div className="lg:col-span-8 flex flex-col gap-sm">
              <span className="font-label text-label-sm uppercase text-primary">
                Curated Category · Short-Form Reels &amp; Motion UI
              </span>
              <h2 className="font-display text-display-md-mobile md:text-display-lg text-on-surface uppercase">
                Video Editing &amp; <span className="text-primary">Motion Graphics</span>
              </h2>
              <p className="font-body text-body-md md:text-body-lg text-on-surface-variant max-w-prose text-pretty">
                Short-form vertical edits, retention-focused hook pacing, kinetic captions, UI motion overlays, and sound design built for modern social feeds.
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-wrap gap-xs lg:justify-end">
              {[
                '9:16 Reels',
                'Kinetic Captions',
                'Motion UI Overlays',
                'Retention Pacing',
                'Sound Design',
              ].map((tag) => (
                <span
                  key={tag}
                  className="px-sm py-xs bg-surface-card border-2 border-ink rounded-full font-label text-label-sm uppercase text-ink"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ASYMMETRIC MASONRY GRID — each project card has its own independent ScrollReveal & capped row stagger */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-xl items-start mb-3xl">
        {filteredProjects.map((project, idx) => (
          <ScrollReveal
            key={`${selectedCategory}-${project.id}`}
            variant="card"
            delay={getRowStaggerDelay(idx, 3, STAGGER_TIMING.base)}
            className={getColumnSpanClass(project.masonrySpan, idx)}
          >
            <ProjectCard
              project={project}
              onSelect={onSelectProject}
              imageHeightClass={getHeightClass(project.masonrySpan)}
            />
          </ScrollReveal>
        ))}
      </section>

      {/* MARQUEE DIVIDER */}
      <FadeIn>
        <MarqueeRibbon forceReducedMotion={forceReducedMotion} />
      </FadeIn>
    </div>
  );
};

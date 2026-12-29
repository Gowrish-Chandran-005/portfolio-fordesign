import React, { useEffect, useRef, useState } from 'react';
import { DRIFTER_IMAGES, PROJECTS, ProjectItem } from '../data/portfolioData';
import { STAGGER_TIMING } from '../components/motion/motionConfig';
import {
  FadeIn,
  ScaleReveal,
  ScrollReveal,
  StaggerContainer,
  StaggerItem,
} from '../components/motion/ScrollReveal';
import { ProjectArtwork } from '../components/ProjectArtwork';
import { ResilientImage } from '../components/ResilientImage';

interface ProjectDetailPageProps {
  project: ProjectItem;
  onBack: () => void;
  onSelectProject: (slug: string) => void;
}

const CASE_SECTIONS = [
  { id: 'overview', label: '01 Overview' },
  { id: 'brief', label: '02 The Brief' },
  { id: 'strategy', label: '03 Creative Strategy' },
  { id: 'execution', label: '04 Design Execution' },
  { id: 'applications', label: '05 Applications' },
  { id: 'reflection', label: '06 Reflection' },
];

export const ProjectDetailPage: React.FC<ProjectDetailPageProps> = ({
  project,
  onBack,
  onSelectProject,
}) => {
  const [activeSection, setActiveSection] = useState<string>('overview');
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [lightboxImage, setLightboxImage] = useState<{ src: string; alt: string } | null>(null);
  const touchStartXRef = useRef<number | null>(null);

  const currentIdx = PROJECTS.findIndex((p) => p.slug === project.slug);
  const nextProject = PROJECTS[(currentIdx + 1) % PROJECTS.length];
  const coverSrc = project.coverImage || project.image;

  const lightboxIndex = lightboxImage
    ? project.galleryImages.findIndex((item) => item.src === lightboxImage.src)
    : -1;

  const stepLightbox = (delta: number) => {
    if (project.galleryImages.length <= 1 || lightboxIndex === -1) return;
    const nextIdx =
      (lightboxIndex + delta + project.galleryImages.length) % project.galleryImages.length;
    const nextItem = project.galleryImages[nextIdx];
    setLightboxImage({ src: nextItem.src, alt: nextItem.alt });
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxImage(null);
      } else if (e.key === 'ArrowRight' && lightboxImage) {
        stepLightbox(1);
      } else if (e.key === 'ArrowLeft' && lightboxImage) {
        stepLightbox(-1);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxImage, lightboxIndex]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-25% 0px -60% 0px' }
    );

    CASE_SECTIONS.forEach((sec) => {
      const el = document.getElementById(sec.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [project.slug]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection(id);
    }
  };

  const handleCopyHex = (hex: string) => {
    navigator.clipboard?.writeText(hex);
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 1500);
  };

  const titleWords = (project.shortTitle || project.title).split(' ');
  const lastWord = titleWords.pop();
  const leadingWords = titleWords.join(' ');
  const additionalGallery =
    project.galleryImages.length > 1
      ? project.galleryImages
      : project.galleryImages;

  return (
    <div className="max-w-7xl mx-auto px-md sm:px-lg md:px-xl lg:px-3xl pt-lg sm:pt-xl md:pt-2xl pb-xl sm:pb-2xl md:pb-3xl">
      {/* HERO COVER + TITLE + META ROW */}
      <section className="mb-xl sm:mb-2xl md:mb-3xl">
        <FadeIn immediate className="mb-lg flex flex-wrap items-center justify-between gap-sm sm:gap-md">
          <button
            type="button"
            onClick={onBack}
            className="min-h-11 inline-flex items-center gap-xs font-label text-label-lg uppercase text-ink hover:text-primary transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined">arrow_back</span>{' '}
            {project.category === 'Social Media Creatives'
              ? 'Back to Social Media Creatives'
              : project.category === 'Video Editing & Motion Graphics'
                ? 'Back to Video Editing & Motion Graphics'
                : 'Back to Selected Work'}
          </button>
          <span className="font-caption italic text-caption text-on-surface-variant">
            {project.subtitleMeta}
          </span>
        </FadeIn>

        <ScrollReveal variant="heading" delay={0.05} immediate>
          <div className="mb-sm flex flex-wrap items-center gap-xs">
            <span className="px-sm py-xs bg-blob-peach border-2 border-ink rounded-full font-label text-label-sm uppercase text-ink">
              {project.status}
            </span>
            <span className="px-sm py-xs bg-surface-card border-2 border-ink rounded-full font-label text-label-sm uppercase text-primary">
              {project.category}
            </span>
          </div>
          <h1 className="font-display text-display-xl-mobile md:text-display-xl text-on-surface uppercase mb-lg text-balance">
            {leadingWords} <span className="text-primary">{lastWord}</span>
          </h1>
        </ScrollReveal>

        {/* Meta Row — Role, Tools, Industry, Type */}
        <StaggerContainer
          immediate
          stagger={STAGGER_TIMING.tight}
          delayChildren={0.1}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-md sm:gap-lg border-y-2 border-ink py-md mb-xl"
        >
          <StaggerItem variant="paragraph">
            <span className="font-label text-label-sm uppercase text-on-surface-variant block">
              Role
            </span>
            <span className="font-headline text-body-lg font-bold text-on-surface break-words">
              {project.role}
            </span>
          </StaggerItem>
          <StaggerItem variant="paragraph">
            <span className="font-label text-label-sm uppercase text-on-surface-variant block">
              Tools Used
            </span>
            <span className="font-headline text-body-lg font-bold text-on-surface break-words">
              {project.tools}
            </span>
          </StaggerItem>
          <StaggerItem variant="paragraph">
            <span className="font-label text-label-sm uppercase text-on-surface-variant block">
              Industry
            </span>
            <span className="font-headline text-body-lg font-bold text-on-surface break-words">
              {project.industry}
            </span>
          </StaggerItem>
          <StaggerItem variant="paragraph">
            <span className="font-label text-label-sm uppercase text-on-surface-variant block">
              Project Type
            </span>
            <span className="font-headline text-body-lg font-bold text-on-surface break-words">
              {project.projectType}
            </span>
          </StaggerItem>
        </StaggerContainer>

        {/* Project Cover Artwork or Video Player (Uncropped) */}
        <ScaleReveal kind="artwork" delay={0.14} immediate>
          {project.videoUrl ? (
            <div className="overflow-hidden rounded-card border-2 border-ink shadow-hard bg-ink p-sm sm:p-md md:p-lg flex flex-col items-center">
              <video
                src={project.videoUrl}
                poster={project.videoPoster}
                controls
                playsInline
                preload="metadata"
                aria-label={`${project.title} video player`}
                className="w-full max-h-[540px] sm:max-h-[620px] rounded-md object-contain bg-ink"
              />
            </div>
          ) : (
            <div
              role={coverSrc ? 'button' : undefined}
              tabIndex={coverSrc ? 0 : undefined}
              aria-label={coverSrc ? `Inspect ${project.title} cover artwork` : undefined}
              onClick={() =>
                coverSrc &&
                setLightboxImage({ src: coverSrc, alt: project.imageAlt })
              }
              onKeyDown={(e) => {
                if (coverSrc && (e.key === 'Enter' || e.key === ' ')) {
                  e.preventDefault();
                  setLightboxImage({ src: coverSrc, alt: project.imageAlt });
                }
              }}
              className={`overflow-hidden rounded-card border-2 border-ink shadow-hard bg-blob-sand relative group ${
                coverSrc ? 'cursor-zoom-in' : ''
              }`}
            >
              <ProjectArtwork
                project={project}
                className="w-full h-[300px] sm:h-[440px] md:h-[520px] lg:h-[560px] object-contain p-sm sm:p-md md:p-xl transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
              />
              {coverSrc && (
                <span className="absolute bottom-sm right-sm sm:bottom-md sm:right-md bg-surface-card text-ink border-2 border-ink rounded-full px-sm sm:px-md py-xs shadow-hard-sm font-label text-label-sm uppercase opacity-90 lg:opacity-0 lg:group-hover:opacity-100 lg:group-focus-visible:opacity-100 transition-opacity duration-200 inline-flex items-center gap-xs">
                  <span className="material-symbols-outlined text-base">zoom_in</span> Inspect Artwork
                </span>
              )}
            </div>
          )}
        </ScaleReveal>
      </section>

      {/* MOBILE / TABLET CASE INDEX PILL RAIL */}
      <nav
        aria-label="Case study sections"
        className="lg:hidden flex items-center gap-xs overflow-x-auto pb-sm mb-xl border-b-2 border-ink/15"
      >
        {CASE_SECTIONS.map((item) => {
          const active = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollToSection(item.id)}
              className={`px-md py-xs border-2 border-ink rounded-full font-label text-label-sm uppercase whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                active
                  ? 'bg-primary text-on-primary shadow-hard-sm'
                  : 'bg-surface-card text-ink hover:bg-primary-container'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>

      {/* TWO-COLUMN CASE STUDY LAYOUT WITH STICKY MINI PROGRESS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl lg:gap-2xl items-start">
        {/* Sticky Progress Indicator */}
        <aside className="lg:col-span-3 sticky top-28 hidden lg:block">
          <FadeIn delay={0.15} className="bg-surface-card border-2 border-ink rounded-card p-lg">
            <span className="font-label text-label-sm uppercase text-primary block mb-md">
              Case Index
            </span>
            <ol className="flex flex-col gap-xs font-label text-label-sm uppercase">
              {CASE_SECTIONS.map((item) => {
                const active = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => scrollToSection(item.id)}
                      className={`text-left w-full py-0.5 transition-colors cursor-pointer ${
                        active
                          ? 'text-ink font-bold underline decoration-primary decoration-2 underline-offset-4'
                          : 'text-on-surface-variant hover:text-primary'
                      }`}
                    >
                      {item.label}
                    </button>
                  </li>
                );
              })}
            </ol>
          </FadeIn>
        </aside>

        {/* Main Vertical Case Study */}
        <div className="lg:col-span-9 flex flex-col gap-2xl md:gap-3xl">
          {/* 01 OVERVIEW */}
          <section id="overview" className="scroll-mt-28 flex flex-col gap-lg">
            <ScrollReveal variant="heading" className="flex items-center gap-md">
              <span className="px-sm py-xs bg-secondary text-on-secondary border-2 border-ink rounded font-label text-label-sm">
                01
              </span>
              <h2 className="font-display text-display-md-mobile md:text-display-md uppercase text-on-surface">
                Project Overview
              </h2>
              <ResilientImage
                src={DRIFTER_IMAGES.pointing}
                alt="Small Drifter stamp"
                className="w-10 h-10 rounded-full border-2 border-ink object-cover object-top ml-auto"
              />
            </ScrollReveal>

            <ScrollReveal variant="paragraph" delay={0.08}>
              <p className="font-body text-body-lg text-on-surface max-w-prose">
                {project.overview}
              </p>
            </ScrollReveal>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-sm pt-xs">
              <div className="bg-surface-card border-2 border-ink rounded-md p-sm">
                <span className="font-label text-label-sm uppercase text-on-surface-variant block">
                  Category
                </span>
                <span className="font-body text-body-md font-semibold text-ink">
                  {project.category}
                </span>
              </div>
              <div className="bg-surface-card border-2 border-ink rounded-md p-sm">
                <span className="font-label text-label-sm uppercase text-on-surface-variant block">
                  Status
                </span>
                <span className="font-body text-body-md font-semibold text-primary">
                  {project.status}
                </span>
              </div>
              <div className="bg-surface-card border-2 border-ink rounded-md p-sm">
                <span className="font-label text-label-sm uppercase text-on-surface-variant block">
                  Industry
                </span>
                <span className="font-body text-body-md font-semibold text-ink">
                  {project.industry}
                </span>
              </div>
              <div className="bg-surface-card border-2 border-ink rounded-md p-sm">
                <span className="font-label text-label-sm uppercase text-on-surface-variant block">
                  Timeline
                </span>
                <span className="font-body text-body-md font-semibold text-ink">
                  {project.year || '2026'}
                </span>
              </div>
            </div>
          </section>

          {/* 02 THE BRIEF */}
          <section id="brief" className="scroll-mt-28 flex flex-col gap-lg">
            <ScrollReveal variant="heading" className="flex items-center gap-md">
              <span className="px-sm py-xs bg-secondary text-on-secondary border-2 border-ink rounded font-label text-label-sm">
                02
              </span>
              <h2 className="font-display text-display-md-mobile md:text-display-md uppercase text-on-surface">
                The Brief
              </h2>
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
              <div className="bg-surface-card border-2 border-ink rounded-card p-lg card-lift">
                <span className="font-label text-label-sm uppercase text-primary block mb-xs">
                  Design Objective
                </span>
                <p className="font-body text-body-md text-on-surface text-pretty">
                  {project.brief.objective}
                </p>
              </div>
              <div className="bg-blob-sand border-2 border-ink rounded-card p-lg card-lift">
                <span className="font-label text-label-sm uppercase text-primary block mb-xs">
                  Communication Problem
                </span>
                <p className="font-body text-body-md text-on-surface text-pretty">
                  {project.brief.problem}
                </p>
              </div>
              <div className="bg-blob-peach border-2 border-ink rounded-card p-lg card-lift">
                <span className="font-label text-label-sm uppercase text-primary block mb-xs">
                  Target Audience
                </span>
                <p className="font-body text-body-md text-on-surface text-pretty">
                  {project.brief.audience}
                </p>
              </div>
              <div className="bg-surface-card border-2 border-ink rounded-card p-lg card-lift">
                <span className="font-label text-label-sm uppercase text-primary block mb-xs">
                  Intended Outcome
                </span>
                <p className="font-body text-body-md text-on-surface text-pretty">
                  {project.brief.goal}
                </p>
              </div>
            </div>
          </section>

          {/* 03 CREATIVE STRATEGY */}
          <section id="strategy" className="scroll-mt-28 flex flex-col gap-lg">
            <ScrollReveal variant="heading" className="flex items-center justify-between gap-md">
              <div className="flex items-center gap-md">
                <span className="px-sm py-xs bg-secondary text-on-secondary border-2 border-ink rounded font-label text-label-sm">
                  03
                </span>
                <h2 className="font-display text-display-md-mobile md:text-display-md uppercase text-on-surface">
                  Creative Strategy
                </h2>
              </div>
              {copiedHex && (
                <span className="font-caption italic text-caption text-primary">
                  Copied {copiedHex}
                </span>
              )}
            </ScrollReveal>

            <div className="bg-surface-card paper-dots border-2 border-ink rounded-card p-lg md:p-xl grid grid-cols-1 md:grid-cols-2 gap-lg">
              <div>
                <span className="font-label text-label-sm uppercase text-primary block mb-xs">
                  Visual Direction
                </span>
                <p className="font-body text-body-md text-on-surface text-pretty">
                  {project.strategy.visualDirection}
                </p>
              </div>
              <div>
                <span className="font-label text-label-sm uppercase text-primary block mb-xs">
                  Moodboard &amp; References
                </span>
                <p className="font-body text-body-md text-on-surface text-pretty">
                  {project.strategy.moodboard}
                </p>
              </div>
              <div>
                <span className="font-label text-label-sm uppercase text-primary block mb-xs">
                  Colour Rationale
                </span>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  {project.strategy.colourRationale}
                </p>
              </div>
              <div>
                <span className="font-label text-label-sm uppercase text-primary block mb-xs">
                  Typography &amp; Hierarchy
                </span>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  {project.strategy.typographyRationale} {project.strategy.composition}
                </p>
              </div>
            </div>

            {/* Colour Palette Swatches */}
            <StaggerContainer
              stagger={STAGGER_TIMING.tight}
              className="grid grid-cols-2 md:grid-cols-4 gap-md"
            >
              {project.palette.map((swatch) => (
                <StaggerItem key={swatch.hex + swatch.name} variant="card">
                  <button
                    type="button"
                    onClick={() => handleCopyHex(swatch.hex)}
                    title={`Click to copy ${swatch.hex}`}
                    className="w-full text-left border-2 border-ink rounded-md overflow-hidden bg-surface-card card-lift cursor-pointer"
                  >
                    <div
                      className="h-20 border-b-2 border-ink"
                      style={{ backgroundColor: swatch.hex }}
                    />
                    <div className="p-sm">
                      <span className="font-label text-label-sm uppercase block text-ink">
                        {swatch.name}
                      </span>
                      <span className="font-caption italic text-caption text-on-surface-variant">
                        {copiedHex === swatch.hex ? 'Copied!' : swatch.hex}
                      </span>
                    </div>
                  </button>
                </StaggerItem>
              ))}
            </StaggerContainer>

            {/* Typography Details */}
            <StaggerContainer
              stagger={STAGGER_TIMING.base}
              className="grid grid-cols-1 md:grid-cols-2 gap-lg"
            >
              <StaggerItem variant="card">
                <div className="bg-surface-card border-2 border-ink rounded-card p-lg h-full card-lift">
                  <span className="font-label text-label-sm uppercase text-primary block mb-sm">
                    {project.typographyPrimary.label}
                  </span>
                  <p className="font-display text-display-md-mobile md:text-display-lg text-on-surface uppercase leading-none">
                    {project.typographyPrimary.sample}
                  </p>
                </div>
              </StaggerItem>
              <StaggerItem variant="card">
                <div className="bg-surface-card border-2 border-ink rounded-card p-lg h-full card-lift">
                  <span className="font-label text-label-sm uppercase text-primary block mb-sm">
                    {project.typographyAccent.label}
                  </span>
                  <p className="font-accent italic text-display-md-mobile text-on-surface">
                    {project.typographyAccent.sample}
                  </p>
                </div>
              </StaggerItem>
            </StaggerContainer>
          </section>

          {/* 04 DESIGN EXECUTION (MAIN ARTWORK + GALLERY) */}
          <section id="execution" className="scroll-mt-28 flex flex-col gap-xl">
            <ScrollReveal variant="heading" className="flex items-center justify-between gap-md">
              <div className="flex items-center gap-md">
                <span className="px-sm py-xs bg-secondary text-on-secondary border-2 border-ink rounded font-label text-label-sm">
                  04
                </span>
                <h2 className="font-display text-display-md-mobile md:text-display-md uppercase text-on-surface">
                  Design Execution
                </h2>
              </div>
              <span className="font-caption italic text-caption text-on-surface-variant tabular-nums">
                {additionalGallery.length} {additionalGallery.length === 1 ? 'piece' : 'pieces'}
              </span>
            </ScrollReveal>

            {project.galleryImages[0] && (
              <ScaleReveal kind="artwork">
                <div
                  onClick={() =>
                    setLightboxImage({
                      src: project.galleryImages[0].src,
                      alt: project.galleryImages[0].alt,
                    })
                  }
                  className="bg-surface-card border-2 border-ink rounded-card p-md md:p-lg cursor-zoom-in group card-lift"
                >
                  <div className="bg-surface rounded-md border-2 border-ink overflow-hidden flex items-center justify-center p-md">
                    <ResilientImage
                      src={project.galleryImages[0].src}
                      alt={project.galleryImages[0].alt}
                      className="w-full max-h-[540px] object-contain transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="mt-md flex flex-wrap items-baseline justify-between gap-sm">
                    <h3 className="font-headline text-headline-sm text-ink">
                      {project.galleryImages[0].title}
                    </h3>
                    {project.galleryImages[0].caption && (
                      <span className="font-caption italic text-caption text-on-surface-variant">
                        {project.galleryImages[0].caption}
                      </span>
                    )}
                  </div>
                </div>
              </ScaleReveal>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-lg">
              {additionalGallery.map((item, idx) => (
                <ScaleReveal key={item.src} kind="artwork" delay={(idx % 4) * 0.07}>
                  <figure
                    role="button"
                    tabIndex={0}
                    aria-label={`Open ${item.title} in lightbox`}
                    onClick={() =>
                      setLightboxImage({
                        src: item.src,
                        alt: item.alt,
                      })
                    }
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setLightboxImage({ src: item.src, alt: item.alt });
                      }
                    }}
                    className="bg-surface-card border-2 border-ink rounded-card p-sm sm:p-md cursor-zoom-in group h-full flex flex-col justify-between card-lift"
                  >
                    <div
                      className={`overflow-hidden rounded-md border-2 border-ink bg-surface flex items-center justify-center p-xs sm:p-sm ${
                        item.aspect === 'portrait' ? 'aspect-[4/5]' : 'aspect-square'
                      }`}
                    >
                      <ResilientImage
                        src={item.src}
                        alt={item.alt}
                        loading="lazy"
                        className="w-full h-full object-contain transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                      />
                    </div>
                    <figcaption className="mt-md flex flex-col gap-xs">
                      <span className="font-headline text-headline-sm text-ink">
                        {item.title}
                      </span>
                      {item.caption && (
                        <span className="font-caption italic text-caption text-on-surface-variant">
                          {item.caption}
                        </span>
                      )}
                    </figcaption>
                  </figure>
                </ScaleReveal>
              ))}
            </div>
          </section>

          {/* 05 REAL-WORLD APPLICATIONS */}
          <section id="applications" className="scroll-mt-28 flex flex-col gap-lg">
            <ScrollReveal variant="heading" className="flex items-center gap-md">
              <span className="px-sm py-xs bg-secondary text-on-secondary border-2 border-ink rounded font-label text-label-sm">
                05
              </span>
              <h2 className="font-display text-display-md-mobile md:text-display-md uppercase text-on-surface">
                Real-World Applications
              </h2>
            </ScrollReveal>

            <div className="bg-blob-sand border-2 border-ink rounded-card p-lg md:p-xl grid grid-cols-1 md:grid-cols-12 gap-lg items-center">
              <div className="md:col-span-5 flex justify-center">
                {/* Realistic Social Feed Frame Preview using actual project artwork */}
                <div className="w-full max-w-[280px] bg-surface-card border-2 border-ink rounded-2xl p-sm shadow-hard-sm">
                  <div className="flex items-center justify-between pb-xs mb-xs border-b border-ink/15">
                    <span className="font-label text-label-sm uppercase text-ink">
                      {project.shortTitle || project.title}
                    </span>
                    <span className="font-caption italic text-caption text-on-surface-variant">
                      {project.videoUrl ? '9:16 Reel' : project.aspectRatio === 'square' ? '1:1 Feed' : '4:5 Feed'}
                    </span>
                  </div>
                  <div className="rounded-md overflow-hidden border border-ink/20 bg-surface aspect-[4/5] flex items-center justify-center">
                    <ResilientImage
                      src={coverSrc || ''}
                      alt={`${project.title} social feed preview`}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="pt-xs flex items-center justify-between text-on-surface-variant font-caption italic text-caption">
                    <span>In-feed preview</span>
                    <span>{project.status}</span>
                  </div>
                </div>
              </div>

              <div className="md:col-span-7 flex flex-col gap-md">
                <span className="font-label text-label-sm uppercase text-primary">
                  Deployment Contexts
                </span>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  Designed to maintain hierarchy, contrast, and legibility across mobile social feeds and physical/digital event touchpoints:
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-sm">
                  {project.applications.map((app) => (
                    <li
                      key={app}
                      className="bg-surface-card border-2 border-ink rounded-md p-sm font-label text-label-sm uppercase text-ink flex items-center gap-xs"
                    >
                      <span className="text-primary" aria-hidden="true">
                        ✦
                      </span>
                      <span>{app}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* 06 PROJECT REFLECTION */}
          <section id="reflection" className="scroll-mt-28 flex flex-col gap-lg">
            <ScrollReveal variant="heading" className="flex items-center gap-md">
              <span className="px-sm py-xs bg-secondary text-on-secondary border-2 border-ink rounded font-label text-label-sm">
                06
              </span>
              <h2 className="font-display text-display-md-mobile md:text-display-md uppercase text-on-surface">
                Project Reflection
              </h2>
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-md">
              <div className="bg-surface-card border-2 border-ink rounded-card p-lg card-lift">
                <span className="font-label text-label-sm uppercase text-primary block mb-xs">
                  What I Learned
                </span>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  {project.reflection.learned}
                </p>
              </div>
              <div className="bg-surface-card border-2 border-ink rounded-card p-lg card-lift">
                <span className="font-label text-label-sm uppercase text-primary block mb-xs">
                  Challenge Addressed
                </span>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  {project.reflection.challenge}
                </p>
              </div>
              <div className="bg-blob-peach border-2 border-ink rounded-card p-lg card-lift">
                <span className="font-label text-label-sm uppercase text-primary block mb-xs">
                  Next Iteration
                </span>
                <p className="font-body text-body-md text-on-surface text-pretty">
                  {project.reflection.nextIteration}
                </p>
              </div>
            </div>
          </section>

          {/* NEXT PROJECT CARD */}
          <section className="flex flex-col gap-xl">
            <ScrollReveal variant="card" delay={0.08}>
              <button
                type="button"
                onClick={() => onSelectProject(nextProject.slug)}
                className="w-full group text-left bg-surface-card border-2 border-ink rounded-card p-lg md:p-xl shadow-hard flex items-center justify-between hover:bg-blob-sand btn-tactile cursor-pointer"
              >
                <div>
                  <span className="font-label text-label-sm uppercase text-primary block">
                    Next Project
                  </span>
                  <span className="font-display text-display-md-mobile md:text-display-md text-ink uppercase">
                    {nextProject.shortTitle || nextProject.title} →
                  </span>
                </div>
                <span className="material-symbols-outlined text-ink transition-transform duration-200 group-hover:translate-x-1.5">
                  arrow_forward
                </span>
              </button>
            </ScrollReveal>
          </section>
        </div>
      </div>

      {/* LIGHTBOX MODAL (SWIPE & KEYBOARD ENABLED) */}
      {lightboxImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Artwork Lightbox"
          onClick={() => setLightboxImage(null)}
          onTouchStart={(e) => {
            touchStartXRef.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            if (touchStartXRef.current === null) return;
            const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
            const diff = touchStartXRef.current - endX;
            if (Math.abs(diff) > 45) {
              stepLightbox(diff > 0 ? 1 : -1);
            }
            touchStartXRef.current = null;
          }}
          className="fixed inset-0 z-50 bg-ink/85 p-sm sm:p-md md:p-2xl flex items-center justify-center"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full bg-surface-card border-2 border-ink rounded-card p-sm sm:p-md shadow-hard-lg"
          >
            <button
              type="button"
              onClick={() => setLightboxImage(null)}
              aria-label="Close lightbox"
              className="absolute top-2 right-2 sm:-top-4 sm:-right-4 z-10 w-11 h-11 bg-primary text-on-primary border-2 border-ink rounded-full shadow-hard-sm inline-flex items-center justify-center cursor-pointer"
            >
              <span className="material-symbols-outlined">close</span>
            </button>
            <ResilientImage
              src={lightboxImage.src}
              alt={lightboxImage.alt}
              className="w-full max-h-[70vh] sm:max-h-[75vh] object-contain rounded-md bg-blob-sand"
            />
            <div className="mt-sm flex items-center justify-between gap-sm">
              {project.galleryImages.length > 1 && lightboxIndex !== -1 ? (
                <button
                  type="button"
                  onClick={() => stepLightbox(-1)}
                  aria-label="Previous artwork"
                  className="w-11 h-11 shrink-0 bg-surface border-2 border-ink rounded-full inline-flex items-center justify-center hover:bg-blob-peach cursor-pointer"
                >
                  <span className="material-symbols-outlined">chevron_left</span>
                </button>
              ) : (
                <span />
              )}
              <p className="font-caption italic text-caption text-on-surface-variant text-center">
                {lightboxImage.alt}
              </p>
              {project.galleryImages.length > 1 && lightboxIndex !== -1 ? (
                <button
                  type="button"
                  onClick={() => stepLightbox(1)}
                  aria-label="Next artwork"
                  className="w-11 h-11 shrink-0 bg-surface border-2 border-ink rounded-full inline-flex items-center justify-center hover:bg-blob-peach cursor-pointer"
                >
                  <span className="material-symbols-outlined">chevron_right</span>
                </button>
              ) : (
                <span />
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
